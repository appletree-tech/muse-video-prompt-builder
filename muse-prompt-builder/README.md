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

## 구조
- `src/data/` 폼 상태 타입, 선택지 목록, 고정 문장, 프리셋 5개
- `src/engine/` 프롬프트 생성(간결/상세), 경고 규칙, 타임라인 편집 함수, LLM 지시문(다듬기/살 붙이기), 테스트·문서용 예시 입력(`fixtures.ts`)
- `src/ui/` 폼, 미리보기, 한/영 문구

근거 자료는 상위 폴더의 `PLAN.md`, `research/analysis.md`.
