# FuryAwesome 웹사이트

정적 파일(`dist/`)은 **GitHub Pages에만** 게시합니다. 기존 ChatGPT Sites 사이트(furyawesome.softandsweet5.chatgpt.site)에는 더 이상 게시하지 않으며,
저장소에서 Sites 게시 설정(`.openai/hosting.json`)도 제거했습니다. 이미 게시된 Sites 페이지는 그대로 남아 있지만 갱신되지 않습니다.

- GitHub Pages: https://smallstep-zzz.github.io/furyawesome/
- 카탈로그와 사용법은 FuryAwesome `main`의 공개 JSON을 읽으며, 연결 실패 시 포함된 스냅샷을 표시합니다.
- 포팅 요청은 GitHub Issue 작성창으로 연결합니다. GitHub 로그인 후 사용자가 최종 등록합니다.
- 모델 파일은 기존 Hugging Face 다운로드 링크를 사용합니다.
- Garage Grid는 No5 서명을 눌러 실행합니다. 같은 게임 소스에서 `arcade/config.js`의 공개 API 주소가 설정되어 있으면 GitHub Pages에서도 공용 점수판을 사용합니다. 설정 전에는 기존처럼 점수판을 숨깁니다. 기존 Sites의 같은 출처 API도 계속 지원합니다.

## 배포

저장소 Settings → Pages → Source를 **GitHub Actions**로 설정합니다.
`main` 갱신 또는 `Deploy GitHub Pages` 수동 실행으로 `dist/`를 게시합니다.
Pages는 정적 파일만 배포합니다. 배포 결과는 `gh run list --workflow "Deploy GitHub Pages"`로 확인하고, 페이지는 열 때 `main`의 공개 JSON을 읽으므로(`raw.githubusercontent.com`, 응답 최대 5분 캐시) 푸시 직후에는 몇 분 뒤 다시 확인합니다.

## 로컬 확인

```sh
node site/tests/static-site.mjs
python3 -m http.server 8080 --directory site/dist
```

http://localhost:8080/ 및 /arcade/에서 확인할 수 있습니다.
모든 내부 경로는 상대 경로이므로 GitHub Pages의 `/furyawesome/` 하위 경로에서도 동작합니다.

## Cloudflare 무료 점수판

Worker 진입점은 `worker/cloudflare.mjs`이며, 게임 엔진과 검증 API를 `worker/arcade.mjs`와 공유합니다.
`wrangler.jsonc`는 공개 Pages 출처와 이전 Sites 출처만 허용합니다(이전 Sites 출처는 Worker를 다시 배포할 때 제거할 수 있습니다). API는 로그인·쿠키·결제 정보를 사용하지 않습니다.
사이트 전체를 옮기지 않고 점수 API와 D1만 사용자 Cloudflare 계정에서 운영합니다.

`site/`에서 공식 Wrangler 4.168.0을 사용합니다. Workers **Free**를 유지하고 유료 업그레이드는 하지 않습니다.

```sh
npm exec --yes --package=wrangler@4.168.0 -- wrangler login --scopes account:read user:read workers_scripts:write d1:write
npm exec --yes --package=wrangler@4.168.0 -- wrangler d1 create furyawesome-arcade --location apac --binding DB --update-config
npm exec --yes --package=wrangler@4.168.0 -- wrangler d1 migrations apply furyawesome-arcade --remote
# 이전 점수 내보내기 파일이 있는 경우에만 실행합니다. 기존 행은 덮어쓰지 않습니다.
npm exec --yes --package=wrangler@4.168.0 -- wrangler d1 execute furyawesome-arcade --remote --file .cloudflare/scores.sql
npm exec --yes --package=wrangler@4.168.0 -- wrangler deploy
```

DB가 이미 생성되어 있다면 다시 만들지 않고 해당 DB의 `database_id`를 유지합니다.
배포 후 응답으로 받은 실제 `https://…workers.dev/api/arcade/`를 `dist/arcade/config.js`에 설정하고 Pages를 배포합니다.
비밀 토큰은 이 파일이나 Git에 저장하지 않습니다.

검증:

```sh
node site/tests/static-site.mjs --cloudflare
node site/scripts/build-arcade-worker.mjs
node site/tests/arcade-worker.mjs
```

무료 한도: Workers 하루 10만 요청·요청당 CPU 10ms, D1 하루 500만 행 읽기·10만 행 쓰기·총 5GB.
실제 무료 환경에서 긴 플레이 기록의 CPU 사용량은 배포 후 확인해야 합니다.

### 현재 배포

- Workers **Free (US$0)**를 계정 대시보드에서 확인했습니다.
- API: https://furyawesome-arcade.softandsweet.workers.dev/api/arcade/
- D1: `furyawesome-arcade`, APAC. 기존 공용 점수 7개를 복사했습니다.
- GitHub Pages는 이 독립 API를 사용하므로 ChatGPT 구독에 의존하지 않습니다.
- 이전 ChatGPT Sites 사이트와 그 DB는 더 이상 갱신하지 않습니다.
- 이후 API 코드를 바꾸면 `site/`에서 Wrangler로 재배포합니다. GitHub Pages 배포는 정적 파일만 갱신합니다.
