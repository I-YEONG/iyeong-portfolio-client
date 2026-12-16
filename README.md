# IYEONG Portfolio Client

프로젝트와 경험을 소개하고 일부 프로젝트 화면을 살펴볼 수 있도록 구성한 개인 포트폴리오 프론트엔드입니다. [백엔드 저장소](https://github.com/I-YEONG/iyeong-portfolio-server)

## 주요 구성

- 포트폴리오 소개, 프로젝트 목록과 상세 페이지
- 프로젝트별 페이지와 데모 화면
- API 데이터 조회, 로딩 상태 및 반응형 화면
- GSAP과 Lenis를 활용한 스크롤 및 애니메이션

## 기술 스택

React 19, Vite, React Router, TanStack Query, Jotai, Axios, Emotion, Tailwind CSS, GSAP, Lenis

## 디렉터리

- `src/pages`: 포트폴리오 및 프로젝트별 페이지
- `src/features`: 프로젝트별 UI와 기능
- `src/components`: 공통 컴포넌트
- `src/api`: API 클라이언트와 데이터 요청
- `src/atoms`, `src/hooks`: 공유 상태와 훅
- `src/assets`, `src/styles`: 이미지와 스타일

## 로컬 실행

Yarn 4를 사용하는 프로젝트입니다.

```bash
corepack enable
yarn install
yarn dev
```

`src/api/index.js`는 `VITE_MODE=dev`일 때 `VITE_LOCAL_PORTFOLIO_API_URL`, 그 외에는 `VITE_PROD_API_URL`을 참조합니다. 필요한 값을 로컬 환경 파일에 설정하세요. 일부 프로젝트 데모에는 외부 서비스 설정이 필요할 수 있습니다.

```bash
yarn lint
yarn build
yarn preview
```

환경 변수에는 공개 가능한 값만 사용하고 비밀 키를 넣지 마세요.
## 포트폴리오 구성

프로젝트 목록에서 각 작업의 상세 페이지로 이동하고, 별도 경로에서 프로젝트별 화면을 살펴볼 수 있도록 구성했습니다. 소개와 프로젝트 정보를 보여주는 포트폴리오 화면과 개별 프로젝트의 데모 UI가 같은 클라이언트에 포함됩니다.

| 경로 | 내용 |
| --- | --- |
| /about | 소개 |
| /projects | 프로젝트 목록 |
| /projects/:id | 프로젝트 상세 |
| /project/:projectName/* | 프로젝트별 화면 |

데이터 요청에는 공통 Axios 인스턴스를 사용하며, 포트폴리오 서버와 연동합니다. 화면별로 추가 외부 서비스 설정이 필요할 수 있습니다.

## 프론트엔드 설계

### 서버 데이터와 UI 상태

앱 진입점에서 TanStack Query의 QueryClientProvider와 Jotai Provider를 구성합니다. 서버에서 가져오는 데이터를 다루는 흐름과 화면에서 공유하는 상태를 구분해 관리합니다. 공통 API 인스턴스는 환경에 따라 서버 주소를 선택하고 credentials를 포함합니다.

### 스크롤과 화면 전환

React Router로 포트폴리오 및 프로젝트별 화면을 연결합니다. Lenis와 GSAP ScrollTrigger를 연동하고 이미지 로드와 DOM 변경에 따라 스크롤 관련 크기를 갱신합니다. 사용하는 이벤트와 인스턴스는 컴포넌트 정리 단계에서 해제합니다.

### 코드 구성

pages에 라우트별 화면을 두고, features에 프로젝트별 기능을 구분합니다. 공통으로 쓰는 UI는 components, 스크롤·화면 크기 등 재사용 로직은 hooks, 이미지와 스타일은 assets와 styles에서 관리합니다.

## 환경 변수 예시

프로젝트 루트에 로컬 환경 파일을 만들고 서버 주소를 실행 환경에 맞게 지정합니다.

~~~dotenv
VITE_MODE=dev
VITE_LOCAL_PORTFOLIO_API_URL=http://localhost:8081
VITE_PROD_API_URL=https://example.com
~~~

위 주소는 설명을 위한 예시입니다. 서버의 실제 주소와 CORS 설정이 맞아야 요청이 성공합니다. 프론트엔드에 노출되는 환경 변수에는 비밀값을 넣지 마세요. 설치와 빌드는 README 작성 과정에서 실행 검증하지 않았습니다.
