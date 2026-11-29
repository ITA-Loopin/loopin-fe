// 네이티브 앱(WebView)에 스토어 평가 팝업을 요청한다.
// 실제 노출 여부·빈도는 iOS(연 3회)·Google Play가 결정하므로, 여기서는 "물어볼 만한 때"만 거른다.
//  - 앱에서 처음 본 날로부터 MIN_DAYS_SINCE_FIRST_SEEN일 이상 지났을 것
//  - 마지막 요청 후 MIN_DAYS_BETWEEN_REQUESTS일 이상 지났을 것

const FIRST_SEEN_KEY = "loopin.review.firstSeenAt";
const LAST_REQUESTED_KEY = "loopin.review.lastRequestedAt";
const MIN_DAYS_SINCE_FIRST_SEEN = 3;
const MIN_DAYS_BETWEEN_REQUESTS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

type NativeBridgeWindow = Window & {
  ReactNativeWebView?: { postMessage: (message: string) => void };
};

function getBridge() {
  if (typeof window === "undefined") return null;
  return (window as NativeBridgeWindow).ReactNativeWebView ?? null;
}

function readTime(key: string): number | null {
  try {
    const value = Number(window.localStorage.getItem(key));
    return Number.isFinite(value) && value > 0 ? value : null;
  } catch {
    return null;
  }
}

function writeTime(key: string, time: number) {
  try {
    window.localStorage.setItem(key, String(time));
  } catch {
    // 저장 실패(사파리 프라이빗 등)는 무시 — 다음에 다시 판단
  }
}

// 앱에서 홈을 본 적이 있음을 기록 (최초 1회만 저장)
export function markAppSeen(now: number = Date.now()) {
  if (!getBridge()) return;
  if (readTime(FIRST_SEEN_KEY) === null) writeTime(FIRST_SEEN_KEY, now);
}

// 조건을 만족하면 네이티브에 평가 요청을 보내고 true 반환
export function maybeRequestAppReview(now: number = Date.now()): boolean {
  const bridge = getBridge();
  if (!bridge) return false;

  const firstSeen = readTime(FIRST_SEEN_KEY);
  if (firstSeen === null || now - firstSeen < MIN_DAYS_SINCE_FIRST_SEEN * DAY_MS) {
    return false;
  }

  const lastRequested = readTime(LAST_REQUESTED_KEY);
  if (lastRequested !== null && now - lastRequested < MIN_DAYS_BETWEEN_REQUESTS * DAY_MS) {
    return false;
  }

  bridge.postMessage(JSON.stringify({ type: "REQUEST_REVIEW" }));
  writeTime(LAST_REQUESTED_KEY, now);
  return true;
}
