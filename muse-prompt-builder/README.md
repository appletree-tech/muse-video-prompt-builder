# Muse Video 2 Prompt Builder

숏폼 영상용 Meta Muse Video 2 프롬프트를 폼으로 만드는 정적 웹앱. 서버, 저장, API 호출 없음.

```bash
npm install
npm run dev      # 개발 서버
npm test         # 단위 테스트와 화면 테스트 (vitest, 화면 테스트는 jsdom)
npm run build    # dist/ 정적 빌드
npm run lint
npm run gen:docs # docs/samples.md, docs/validation-kit.md 다시 만들기
```

Node 24 기준(`.node-version`). 엔진 출력이 바뀌면 `npm run gen:docs`로 문서를 다시 만들어 함께 커밋한다. CI(`.github/workflows/ci.yml`)가 lint, 테스트, 빌드와 문서 동기화를 확인한다.

## 배포
`npm run build` 후 `dist/` 폴더를 정적 호스트(Cloudflare Pages, Vercel, GitHub Pages 등)에 그대로 올린다. 자산 경로가 상대 경로라 하위 경로(예: `/저장소이름/`)에서도 동작하고, 서버 설정은 필요 없다. 빌드한 `index.html`에는 Content-Security-Policy `<meta>`가 들어 있어 외부 요청(`connect-src 'none'`)과 외부 스크립트·스타일·이미지가 브라우저에서 막힌다. 개발 서버에는 넣지 않는다. 외부 연결이 필요한 기능을 넣으려면 `vite.config.ts`의 정책을 함께 고쳐야 한다. `<meta>`로는 `frame-ancestors`를 걸 수 없으니 다른 사이트의 iframe 삽입을 막으려면 호스트의 응답 헤더로 설정한다.

## 공유 링크
"공유 링크 복사"는 폼 전체를 압축해 주소의 `#s=1.…` 조각에 담는다(`src/engine/share.ts`). 조각은 브라우저가 서버로 보내지 않고 앱도 저장하지 않는다. 링크를 열면 `sanitizeState`가 알려진 필드와 선택지 id만 받아 들이고, 읽은 뒤 주소창에서 조각을 지운다. 형식이 바뀌면 앞의 버전 번호(`1`)를 올린다. `FormState`에 필드를 더하면 `share.test.ts`의 `everyField`가 컴파일되지 않으니 그 필드를 `sanitizeState`에도 넣는다.

## 구조
- `src/data/` 폼 상태 타입, 선택지 목록, 고정 문장, 프리셋 5개
- `src/engine/` 프롬프트 생성(간결/상세), 경고 규칙, 타임라인 편집 함수, LLM 지시문(다듬기/살 붙이기), 테스트·문서용 예시 입력(`fixtures.ts`)
- `src/ui/` 폼, 미리보기, 한/영 문구

근거 자료는 상위 폴더의 `PLAN.md`, `research/analysis.md`.
