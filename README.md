# Loopin 웹 프론트엔드

AI 플래너와 함께 습관과 루틴을 만들고, 팀원과 함께 지켜 나가는 루틴 플랫폼 **Loopin**의 웹 프론트엔드입니다.
같은 코드베이스를 웹뷰 앱에 얹어 iOS와 Android로도 출시했습니다.

- 서비스: https://loopin.co.kr
- App Store: https://apps.apple.com/kr/app/id6775146643
- Google Play: https://play.google.com/store/apps/details?id=com.loopin.co.kr

## 주요 기능

- **AI 플래너 채팅**: SSE 스트리밍으로 AI 응답을 실시간으로 보여 주고, 추천 루틴을 고르면 바로 홈의 루프 목록에 반영
- **루프(루틴) 관리**: 루프 추가, 캘린더, 달성률 분석
- **팀 루프와 팀 채팅**: 팀원과 루프를 함께 관리하고 WebSocket으로 실시간 채팅
- **알림**: Firebase Cloud Messaging 푸시 알림
- **온보딩과 인증**: OAuth 로그인, 닉네임 설정, 온보딩

## 기술 스택

- Next.js (App Router), React 19, TypeScript
- Redux Toolkit, TanStack Query
- Tailwind CSS, Radix UI, shadcn/ui
- SSE, WebSocket, Firebase Cloud Messaging
- Vitest, MSW, Storybook

## 프로젝트 구조

```
src/
├── app/
│   ├── (unauth)/     # 로그인, 온보딩, 약관 등 로그인 전 화면
│   ├── (auth)/       # 홈, 플래너, 캘린더, 팀, 분석, 마이페이지
│   │   └── @header/  # 패럴렐 라우트로 분리한 화면별 헤더
│   └── (marketing)/  # 서비스 소개 페이지
├── components/       # 화면별 컴포넌트와 공통 UI
├── services/         # API 호출 모듈 (+ 단위 테스트)
├── hooks/            # 플래너 채팅, 팀 채팅 등 커스텀 훅
├── store/            # Redux 슬라이스
└── stories/          # Storybook
```

## 개발 환경

pnpm: 10.18.0
node: 22

환경 설정

```bash
pnpm dev
```

팀원에게 .env.local 요청

로컬 도메인 설정

```bash
# hosts 파일 수정
sudo vi /etc/hosts

# 추가할 내용
127.0.0.1   local.loopin.co.kr
```

HTTPS 인증서 발급 (`pnpm dev:https` 실행 시 필요)

```bash
# mkcert 설치 (최초 1회)
brew install mkcert
mkcert -install

# 프로젝트 루트에서 인증서 생성
mkdir -p certs
mkcert -key-file certs/local-loopin-key.pem -cert-file certs/local-loopin-cert.pem local.loopin.co.kr
```

```bash
pnpm dev
```

```bash
pnpm test        # 단위 테스트 (Vitest)
pnpm storybook   # 컴포넌트 문서
```
