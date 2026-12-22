# 변경 기록

ANA의 주요 변경 사항입니다. 버전은 `.claude-plugin/plugin.json`의 Claude Code 플러그인 버전을 따릅니다.
[English](CHANGELOG.md) · **한국어**

이미 쓰고 있는 ANA에 이 변경을 반영하려면 [`ana-update`](skills/ana-update/SKILL.md) 스킬을 쓰세요. 그 ANA를 이 저장소와 기능 단위로 비교하고, 고른 것만 이식합니다.

## [0.29.4] — 2026-12-22

### 고침

- **대화 속 번호 목록이 선택지로 나오지 않습니다.** 터미널 확인창(예: *Switch model?*)에 답한 뒤, 에이전트의 직전 답변에 있던 번호 목록이 선택 카드에 다시 뜨는 일이 있었습니다. 예를 들어 Opus 5.6 을 골랐는데 Opus 5.5 에 관한 문장이 보였습니다. 모델은 제대로 바뀌었고 카드 글자만 잘못됐습니다. 이제 확인창이 실제로 열려 있을 때만 선택지를 보여 주고, 창 위쪽 글은 섞지 않습니다. (`channel-core.js` 변경 — `ana-update` 로 반영)

## [0.29.3] — 2026-12-22

### 추가

- **선택 카드가 진행 상황을 보여 줍니다.** 터미널 선택 카드에서 선택지를 누르면 그 버튼이 진행 막대로 바뀌고 다른 버튼은 잠깁니다. 아래 단계별 로그에는 ANA 가 보낸 키와, 다음 질문으로 넘어갔는지·창이 닫혔는지·아직 그대로인지가 나옵니다. 눌렸는지 몰라 다시 누를 일이 없습니다. (`channel-core.js` 변경 포함 — `ana-update` 로 반영)

### 변경

- **Opus 가 Opus 5.6 입니다.** 채팅에서 모델 이름을 누르고 **Opus 5.6** 을 고르면 그 세션이 바뀝니다. `opus` 가 어느 버전인지는 Claude Code 가 정하므로, Opus 5.6 을 모르는 버전으로 떠 있는 세션에서는 여전히 Opus 5.5 로 바뀝니다. Claude Code 를 업데이트하고 세션을 재시작한 뒤 Opus 5.6 을 고르세요. `--continue`·`--resume` 으로 이어 온 세션은 예전 모델을 그대로 쓸 수 있으니 재시작한 뒤 한 번 골라 주세요.

### 고침

- **모델 이름이 `/model` 직후 바로 바뀝니다.** 모델을 바꿔도 다음 답변 전까지 옛 이름이 보였습니다. 이제 `/model` 결과를 바로 읽으며, 채팅에서 바꾸든 터미널에서 바꾸든 같습니다.

## [0.29.2] — 2026-12-12

### 고침

- **GPT-6.3 Astra 에서 Codex 모델·노력 설정이 제대로 됩니다.** Codex 0.17x 에서 채팅의 모델 선택에 **GPT-6.3 Astra** 가 나오고 바꿀 수 있으며, 새 노력 수준 **Persistent**(오래 걸리는 작업용)도 고를 수 있습니다. `/model` 메뉴가 표시 이름(`GPT-6.3-Astra`, `GPT-6.1 Terra`)을 쓰고 Max·Ultra 를 *More reasoning…* 아래로 옮겼는데, ANA 가 둘 다 따라가고 긴 모델 목록도 스크롤합니다. GPT-6.3 Astra 를 쓰려면 Codex 를 0.177 이상으로 올리세요.
- **첫 답변 전에도 모델 칩이 맞습니다.** Codex 세션은 같은 폴더의 지난 대화 대신 Codex 상태줄(`GPT-6.3-Astra high · …`)에서 모델과 노력을 읽습니다.
- **Codex 모델 목록을 설치된 `codex` 에게 직접 묻습니다**(`codex debug models`). 한 컴퓨터의 여러 Codex 버전이 `~/.codex/models_cache.json` 을 번갈아 덮어써서, 옛 버전이 쓰면 GPT-6.3 Astra 가 목록에서 빠졌습니다. (`channel-core.js` 도 상태줄의 `persistent` 를 알아봅니다 — `ana-update` 로 반영)

## [0.29.1] — 2026-12-11

### 수정

- Codex CLI 0.177.0에서 채팅의 전체 권한 전환이 적용됐는데도 오류가 뜨던 문제를 수정했습니다. 확인창이 대화 위에 겹쳐도 버튼을 인식하고, 변경 요청 후 권한 메뉴를 다시 열어 실제 적용값을 확인합니다.

## [0.29.0] — 2026-12-01

### 추가

- **채팅에서 새 에이전트 세션을 시작합니다.** 채팅 위 세션 선택(새 ANA에서는 비어 있음)을 열고 **+ New session** 을 누르세요. 이름을 정하고 **Claude Code** 나 **Codex** 를 고른 뒤 *Create and sign in* 을 누르면, 이 폴더에서 tmux 세션 `<ana>-<이름>` 이 뜨고 채팅이 그 세션으로 바뀌며 로그인이 채팅에서 이어집니다. Claude 는 첫 실행 화면이 채팅 카드로 오고, Codex 는 링크와 일회용 코드가 나오며 아무 기기에서 로그인하면 그 세션에서 시작됩니다. 세션 선택 옆 동그란 계정 버튼은 없앴습니다. `docs/multi-account.ko.md` 참고.
- **Codex 세션도 계정을 따로 씁니다.** Claude 세션이 `CLAUDE_CONFIG_DIR` 을 쓰듯, Codex 세션마다 자기 `CODEX_HOME`(`~/.codex-<ana>-<이름>`, `config.toml` 은 가져오고 로그인은 가져오지 않음)을 쓸 수 있습니다. ANA 는 세션마다 그 폴더에서 대화와 계정을 읽습니다. 로그인은 Codex 의 기기 코드(`codex login --device-auth`)를 쓰고, 로그인 프로세스는 서버와 함께 멈춥니다.

### 바뀜

- **대시보드가 AIFactory/Assiworks 디자인 시스템을 따릅니다** ([aifactory-team/design-system](https://github.com/aifactory-team/design-system)). 키컬러는 보라 대신 **군청색**(`#1E3A8A`)입니다. zinc 회색, 6–20px 모서리(글자 버튼은 8px), 600/700 굵기, 14px 본문, Pretendard(CDN, 오프라인이면 시스템 글꼴). 세션 선택, 새 세션 폼, 로그인 카드, 확인 창 카드도 같은 모양입니다. 기본 강조색은 군청색이고, 계절색은 설정 › Accent color 의 **Seasons** 로 남았습니다(예전에 *Auto* 를 고른 사람은 그대로).

### 고침

- **Claude Code 2.1.3xx 에서 Claude 로그인이 다시 채팅에 보입니다.** 이 버전의 로그인 화면은 짧은 링크와 "Paste code here if prompted" 칸을 씁니다. (`channel-core.js` — `ana-update` 로 반영)
- 세션 선택의 몇 규칙이 정의되지 않은 `--accent` 색을 써서, 수동 *Connect* 버튼에 배경이 없고 hover 테두리가 동작하지 않았습니다.

## [0.28.1] — 2026-11-29

### 고침

- **최신 Codex 에 다시 채팅이 들어갑니다.** Codex 0.17x 는 입력줄을 `›` 대신 `»` 로 그리고, 상태줄의 추론 수준이 `default` 로 나올 수 있습니다. 런타임이 둘 다 몰라서 Codex 로 보내는 채팅을 모두 "입력줄이 준비되지 않았다" 며 거절했습니다. 입력줄 위에 남아 있는 지난 확인 창 글자를 열린 창으로 읽는 문제도 있었습니다. 이제 `»` 를 `›` 와 똑같이 보고(입력줄·메뉴·확인 창), `default`·`auto` 도 추론 수준으로 알아보며, 화면 맨 아래에 Codex 입력줄이 있으면 확인 창이 열려 있지 않은 것으로 봅니다. (`channel-core.js` — `ana-update` 로 반영)

## [0.28.0] — 2026-11-25

### 추가

- **세션마다 Claude 계정.** 채팅 맨 위 세션 선택 오른쪽의 동그란 버튼이 그 세션의 Claude Code 계정을 보여 줍니다(이메일 첫 글자 · 주황 = 기본이 아닌 계정 · 점선 = 로그인 전). 누르면 이 컴퓨터의 계정 목록이 나오고, 고르면 그 세션의 Claude가 그 계정(로그인·사용량 한도·대화 기록이 따로)으로 다시 뜹니다. *Sign in with another account*에 짧은 이름을 주면 `~/.claude-<이름>`을 만들고(`settings.json`은 가져오고 로그인은 가져오지 않음) 채팅에 Claude 로그인 화면이 뜹니다. ANA는 이제 세션마다 설정 폴더(프로세스 → tmux 세션 → `~/.claude`)를 찾아 대화·한도·로그인을 읽습니다. ANA Pro 기능이었는데 공개판으로 옮겼습니다. `docs/multi-account.ko.md` 참고.
- **읽고, 내보내고, 검사하는 업무 온톨로지.** `work-ontology.js`에 종류마다 칸(형식·고를 값·여러 값·누가 보나), 하나만/여러 개인 관계와 표준 상위 개념(PROV-O·Dublin Core·DCAT·EARL), 규칙(SHACL), 버전, 설명 글을 적을 수 있습니다. Knowledge › Ontology가 설명 글(번호를 누르면 그 항목이 뜨고, 없어진 참조는 줄이 그어짐), Classes와 칸, 관계도와 표, Rules(지킴·어김·확인 못 함 — `work-rules.js`가 있으면)를 보이고, *Download .ttl*·*View in OntoAir*로 OWL 2 + SHACL을 내보냅니다. 큰 지식은 gzip으로 보내고 진행 막대와 로그를 보입니다. 새 스킬 `skills/ontology`. Pro 목록에서도 뺐습니다.
- **주소에 화면이 담깁니다.** `#/prd`, `#/work`, `#/knowledge/graph`, `#/requests/wait` …로 들어오면 그 탭과 하위 탭이 바로 열리고, 탭을 바꾸면 주소도 따라 바뀌어 북마크·공유할 수 있습니다.
- **에이전트가 온톨로지를 가볍게 채웁니다.** 첫 Work 화면을 만들 때 이미 아는 것(설명·칸·버전·짧은 설명 글)만 온톨로지를 묻지 않고 적고, 일이 바뀌면 같이 고칩니다.

### 바뀜

- **관계 코드는 lowerCamelCase**(`DUE_ON`이 아니라 `dueOn`, OWL 관례)입니다. 옛 코드도 읽고, 연결은 다음 저장 때 새 형식으로 옮겨 적습니다 — 사라지는 것은 없습니다.

### 고침

- **동영상이 있는 화면도 캡처가 멈추지 않습니다.** 아이폰에서 재생 전에는 열리지 않는 동영상을 기다리느라 "Reading N nodes"에서 40초 멈추고 펜 자국만 보냈습니다. 이제 동영상은 지금 장면(없으면 포스터)으로 그립니다.
- **모델 표시가 Fable 5.2로 나옵니다**(5.1로 나왔음).

## [0.27.13] — 2026-11-25

### 고침

- **Codex 답에 표가 있어도 입력줄을 알아봅니다.** Codex 의 마지막 답에 표가 있으면 그 가로줄을 Claude Code 입력 상자 테두리로 읽어 그 사이에서 `❯` 를 찾았고, 없으니 여전히 "Agent input line is not ready" 로 거절했습니다. 이제 Codex 입력줄부터 확인합니다. (`channel-core.js` — `ana-update` 로 반영)

## [0.27.12] — 2026-11-25

### 고침

- **Codex 0.17x 에 다시 채팅이 들어갑니다.** 새 Codex 는 상태줄 아래에 안내 줄(`← for agents · ? for shortcuts`)을 하나 더 그리고, 추론 수준에 `max`·`ultra` 가 생겼습니다. 런타임은 맨 아래 줄을 상태줄로 읽었기 때문에 Codex 입력줄을 한 번도 '준비됨'으로 보지 못했고, 채팅을 보낼 때마다 "Agent input line is not ready" 로 거절했습니다. 이제 안내 줄은 건너뛰고 새 추론 수준도 알아봅니다. (`channel-core.js` — `ana-update` 로 반영)

## [0.27.11] — 2026-11-21

### 고침

- **모델 표시가 처음부터 버전까지 나옵니다.** `/clear` 직후처럼 새 세션에서 첫 응답이 오기 전에는 입력창 아래 모델 표시가 "Opus"로만 나왔습니다. 아직 모델을 읽을 응답이 없어 설정(`"model": "opus"`)을 대신 썼는데, 거기에는 버전이 없었기 때문입니다. 이제 짧은 이름을 모델 선택 시트와 같은 버전(Opus 5.5, Fable 5.1, Sonnet 5, Haiku 4.5)으로 바꿔 보여 줍니다. (`agent-log.js`)

## [0.27.10] — 2026-11-21

### 고침

- **미리보기가 붙은 질문이 채팅에 깔끔하게 나옵니다.** Claude가 보기마다 미리보기(그림·표·코드 diff)를 붙여 물으면, 터미널은 같은 줄의 왼쪽에 보기를, 오른쪽에 지금 고른 보기의 미리보기 상자를 그립니다. 채팅은 그 줄을 통째로 읽어서 미리보기 코드가 질문과 보기 설명에 섞였고, 마지막 보기는 글 입력 칸으로 바뀌었습니다. 이제 미리보기 상자를 열 위치(한글 폭 반영)로 떼어 그 보기 아래 코드 블록으로 따로 보여 줍니다. 다른 보기에는 **Preview** 링크가 붙어, 누르면 터미널 커서를 그 보기로 옮겨 미리보기를 바꿉니다. 테두리 블록으로 여러 줄에 걸친 질문은 한 줄로 잇고, 번호 없는 *Chat about this* 행도 알아봅니다. 이런 질문에선 숫자 키가 커서만 옮기므로, 보기를 고르면 그 보기로 옮긴 뒤 Enter를 누릅니다. (`channel-core.js` — `ana-update`로 가져가세요.)

## [0.27.9] — 2026-11-20

### 문서

- **Codespaces: 잠자기 시간 늘리기.** [docs/codespaces.ko.md](docs/codespaces.ko.md)에 활동 없이 30분이 지나면 ANA 연결이 끊기는 이유와, 잠자기 시간을 최대 4시간까지 늘리는 방법을 적었습니다 — 계정의 *Default idle timeout* 설정(바꾼 뒤 만드는 Codespace부터) 또는 `gh codespace create --idle-timeout 3h`.

## [0.27.8] — 2026-11-20

### 고침

- **여러 사람이 함께 쓰는 ANA에서도 슬래시 명령이 됩니다.** 로그인을 켜면 런타임이 모든 메시지 앞에 보낸 사람(`[이름·이메일] …`)을 붙여서, `/clear`가 `[jhlee·…] /clear`로 들어가 명령이 아니라 일반 글이 됐고 에이전트는 실행할 수 없다고 답했습니다. 이제 `/`로 시작하는 메시지는 그대로 터미널에 갑니다. 보낸 사람은 사용 기록에 그대로 남습니다. (`channel-core.js` — `ana-update`로 가져가세요.)

## [0.27.7] — 2026-11-19

### 추가

- **채팅에서 바로 파일을 내려받습니다.** 에이전트가 zip·PDF·스프레드시트 같은 파일을 마크다운 링크 `[무엇인지](/절대/경로)`나 `[이름](/uploads/<파일>)`로 건네면, 이제 글자 대신 내려받기 버튼으로 보입니다. 누르면 원래 이름(한글 포함)으로 저장됩니다. ANA 폴더, 그 폴더의 Claude 스크래치패드, 업로드 폴더 안의 파일만 주고 다른 곳은 거절합니다. `CLAUDE.md`에 에이전트가 파일을 이렇게 건네도록 적었습니다.

## [0.27.6] — 2026-11-19

### 고침

- **"Loading…"이 입력을 막지 않습니다.** 입력하는 도중에 대화가 한 번에 4MB 넘게 자라면(큰 도구 출력, 스크린샷) 서버가 뒤에서 다시 읽었고, 채팅이 로딩 상태로 바뀌면서 입력창·보내기·첨부가 잠겨 쓰던 글이 묶였습니다. 이제 입력창을 잠그는 건 세션을 바꿀 때뿐입니다. 기록을 읽는 동안에는 카드만 보이고(이미 보던 대화면 *Catching up on new messages*) 계속 쓰고 보낼 수 있습니다 — 메시지는 기록과 상관없이 터미널로 갑니다. 서버도 이미 열린 기록이 자란 것은 32MB까지 바로 읽어서, 따라잡기 카드가 나올 일이 드뭅니다.

## [0.27.5] — 2026-11-19

### 고침

- **채팅이 새로고침할 때까지 "Loading…"에 머물지 않습니다.** 대화 기록을 읽다가 오류가 한 번 나면(깨진 응답, 화면이 그리지 못한 메시지) 기록 읽기가 그대로 멈춰 로딩 상태가 풀리지 않았고, 새로고침해야 다시 시작됐습니다. 이제 읽기는 항상 다음 차례를 잡고, 12~15초 조용하면 스스로 다시 시작하며, 무엇이 잘못됐는지 남깁니다.
- **불러오는 동안 상세 로그가 보입니다.** 로딩 카드가 채팅 위쪽에 늘 보이고, 단계마다 한 줄씩 남깁니다 — 서버가 기록을 읽는 양(*2.9 MB / 7.6 MB*), 응답과 걸린 시간, 시간 초과, 세션 변경, 오류. 8초가 지나면 *Details*가 저절로 펼쳐지고, 20초가 지나면 *Try again* · *Reload page* · *Hide* 버튼이 나옵니다. 같은 줄이 브라우저 콘솔에 `[chat-load]`로 남습니다.

## [0.27.4] — 2026-11-17

### 고침

- **Codex에 보내는 메시지가 바로 나갑니다**(런타임 `channel-core.js`). 준비 검사가 Claude Code의 상자형 입력줄만 알아서, Codex 세션은 한 번도 준비됐다고 보지 않았고 메시지마다 5초 게이트를 꽉 기다린 뒤 입력됐습니다. 이제 Codex 작성줄 — `<모델> <effort> · <폴더>` 상태줄 바로 위의 `›` 줄 — 을 알아보고, Codex 메뉴·모델 선택기·명령 팝업과 구별합니다. 재 보니 메시지당 약 5초 → 0.24초. Codex도 `health.ready`가 참입니다. (테스트 R11)
- **그려서 보내는 캡처가 어디까지 왔는지 말하고, 조용히 멈추지 않습니다.** 3초 넘게 머무는 단계는 칩에 경과 시간이 붙고(*Rendering · 12s*), 40초를 넘기면 *Screen capture stuck at "…" for 40 s — sent the marks only*로 끊으며, 단계별 시간은 브라우저 콘솔에 남습니다(`[capture] Rendering 61 ms`). 칩에 *Capturing…*만 뜨는 ANA는 0.25.0 이전 코드라 ana-update로 context-chips를 가져오면 됩니다.

## [0.27.3] — 2026-11-17

### 고침

- **채팅의 Codex 세션.** 세션이 Codex면 `/` 메뉴에 Codex 명령(`/model`, `/status`, `/usage`, `/permissions`, `/new`, `/resume`, `/compact`, `/review`…)이 보이고, 명령 결과에 Codex의 입력줄·상태줄이 섞이지 않으며, Codex 메뉴 때문에 기다리던 메시지가 메뉴가 닫히면 다시 보내집니다 — Codex는 입력줄 둘레에 상자가 없어 서버가 *ready*를 세우지 못해 기다림이 끝나지 않았습니다. 실제 Codex 세션으로 메시지와 답, `/status` 결과 상자, `/model` 다이얼로그 카드, 메뉴 중 보내기, 작업 중 표시를 확인했습니다.

## [0.27.2] — 2026-11-17

### 고침

- **터미널이 무언가를 기다리는 동안 보내도 "Agent input line is not ready"로 실패하지 않습니다.** 에이전트가 질문(AskUserQuestion)을 띄워 둔 동안 글을 보내면 질문의 *Chat about this*를 먼저 고른 뒤 에이전트에게 전달합니다(*Type something*만 있는 질문이면 그 답으로 넣습니다). 메뉴(`/model`, 시작 중)가 떠 있으면 말풍선에 *Terminal is busy with a dialog — will send when it is free*가 붙고, 터미널 카드가 화면과 키를 보여 주며, 입력줄이 열리는 순간 알아서 보냅니다(최대 3분). 전에는 바로 실패하고 *Resend*만 있었습니다.

## [0.27.1] — 2026-11-17

### 고침

- **그려서 보낸 캡처에 iframe이 스크롤한 그 자리로 나옵니다.** 캡처 라이브러리가 iframe 자리에 그 문서 전체를 붙여 넣어서, Work 화면에 iframe(내장 뷰어, 폼)이 있으면 펜 표시 아래에 iframe의 맨 위가 찍혔습니다. 이제 보이는 같은 출처 iframe마다 제 스크롤 위치로 따로 찍어 그 자리에 얹습니다(테두리 유지). 다른 출처 iframe은 빈 상자로 남습니다. 안쪽 스크롤 상자(`overflow: auto`)는 0.25.0부터 맞게 나왔습니다.

## [0.27.0] — 2026-11-17

### 추가

- **Claude Code의 슬래시 명령이 채팅에서 됩니다.** `/`를 치면 명령 목록이 뜹니다(`/btw`, `/help`, `/status`, `/model`, `/effort`, `/cost`, `/usage`, `/compact`, `/clear`, `/login`…). ↑↓와 Tab으로 고르거나 아무 명령이나 쳐서 메시지처럼 보내면 Claude Code가 실행합니다. 결과는 채팅으로 돌아옵니다 — 답 화면(`/btw`, `/help`)은 *Close* 버튼이 달린 터미널 상자로, 한 줄 결과(`/effort high` → *Set effort level to high*)는 글로, 선택 메뉴(`/login`, `/model`)는 평소의 다이얼로그 카드로. 명령은 기록에 에코가 없어 *Unconfirmed*로 바뀌던 말풍선이 전달되는 즉시 확정되고, 답 화면이 떠 있는 채로 보통 메시지를 보내면 먼저 닫고 보냅니다 — 전에는 그 메시지가 *Sending…*에서 멈췄습니다.

## [0.26.2] — 2026-11-17

### 바뀜

- **빈 칸이 다른 칸에 무엇이 있는지 말합니다.** Requests·Evolve·Update에서 *Waiting* / *In progress* / *Done* 칸이 비어 있으면 다른 칸의 개수를 함께 보입니다 — *Nothing waiting — 1 in progress, 2 done. Press [Ask the agent] for proposals*. 바로 옆 칸에서 만들고 있는데 *No proposals*라고 하던 것을 고쳤습니다.

## [0.26.1] — 2026-11-17

### 바뀜

- **에이전트에게 무엇을 물었는지 채팅에 바로 보입니다.** *Ask the agent*(Requests·Evolve·PRD·Knowledge), *Build the first screen from the PRD*, 제안의 *Do it*, 요청 답하기, 업데이트 *Bring in*은 버튼이 *Asking…*으로 바뀔 뿐 지시는 에이전트 터미널로만 갔습니다. 이제 하나하나가 채팅에 카드로 바로 나타납니다 — 태그, 무엇을 물었는지 한 줄, 전문을 보는 *Show instruction*, 그 탭으로 가는 *Open* — 그리고 직접 친 메시지처럼 *Sending… → Delivered ✓* 배지가 붙습니다. 에이전트 기록에 같은 지시가 돌아오면 카드는 그 기록으로 바뀝니다. `[Work]` 지시도 카드로 보입니다.

## [0.26.0] — 2026-11-17

### 바뀜 — 베이스의 메모·할일·일정을 쓰던 ANA에는 호환이 깨집니다

- **베이스는 아무 업무 종류도 선언하지 않습니다.** `work-ontology.js`는 비어 있고, `work-graph.json`은 `{version, links: []}`로 시작하며, Knowledge › Ontology와 Graph도 비어서 시작합니다 — Work 화면이 없는 ANA의 그래프는 비어 있는 게 맞습니다. 전에는 베이스가 Note·Task·Event·Day(`SPAWNED`, `SCHEDULED_AS`, `REFERS_TO`, `DUE_ON`, `ON`)를 선언하고, 어느 화면에도 안 나오는 메모·할일·일정을 보관해서 Work는 *비었다*는데 Knowledge는 노드 10개를 세는 일이 있었습니다.
- **없앤 경로:** `POST /api/note`, `/api/todo`, `/api/todo-remove`, `/api/done`, `/api/event`, `/api/examples`. 새 할일·일정을 출처와 잇던 `from` 지름길도 없어졌습니다 — `POST /api/link`를 쓰세요.
- **데이터 변경은 선언된 어느 종류에나 적용됩니다.** `diff = {add:[{list:'quotes', …필드}], update:[{id, …}], remove:[id | {id}]}` — `list`는 `work-graph.json`에서 그 종류의 배열 이름(`work-ontology.js`에 선언)이고, `update`·`remove`는 id로 모든 배열에서 찾습니다. 필드는 아무 키(`[A-Za-z_][\w-]*`)에 불리언·유한수·문자열(≤ 20,000자)이나 그 배열(≤ 100개)이며, 중첩 객체는 버립니다. 선언 안 된 종류를 적은 diff는 *unknown list "quotes" — declare its kind in work-ontology.js*로 거절합니다. `/api/agent`·`/api/apply`는 400, 승인 때는 카드에 이유와 *Try again*이 보입니다.
- **`/api/stats` → `graph.gaps`가 일반화됐습니다.** 고정된 `notesUnused` / `tasksNoDue` / `tasksUnscheduled` 대신, 선언된 관계마다 출발 종류의 항목 중 그 관계가 없는 것(`{ DUE_ON: [{id, title}…], … }`). `all.work` / `mine.work`는 `todos` / `events` / `notes` 대신 선언된 배열마다 개수를 셉니다.
- **시험은 자기 종류를 선언할 수 있습니다.** `ANA_WORK_ONTOLOGY=<파일>`로 서버에 다른 온톨로지 모듈을 지정합니다(테스트는 Note·Task·Event를 선언한 파일을 씁니다).
- **이식 메모(ana-update):** 메모·할일·일정을 아직 쓰는 ANA는 자기 `work-ontology.js` 선언과 경로를 그대로 둡니다 — 이 부분은 이식하지 마세요. 에이전트가 보내는 `diff.add`에는 이제 `list`가 있어야 합니다.

## [0.25.1] — 2026-11-17

### 고침

- **휴대폰에서 Chip 모드를 켜도 상단 바가 두 줄로 깨지지 않습니다.** 탭 이름이 길면(Knowledge) 아바타가 다음 줄로 떨어졌습니다. 이제 탭 이름이 …으로 줄어들고, 430px 아래에서는 Chip 스위치가 손잡이만 보이면서 ✎·⟳이 한 줄에 들어갑니다.
- **휴대폰에서 Knowledge › Graph의 글자를 읽을 수 있습니다.** 760px 기준으로 그린 그림을 축소해 글자가 5px였습니다. 이제 칸의 폭에 맞춰 그리고, 폭이 바뀌면(회전·창 크기·Graph 절을 열 때) 다시 그립니다.
- **휴대폰에서 채팅 버튼이 그리기 툴바 뒤에 겹치지 않습니다.** 그리는 동안은 숨깁니다.
- **로고 옆 배지가 메뉴 화살표 뒤로 가고 툴팁이 붙었습니다**(*Waiting for you — Requests 2 · Evolve 1*). 탭 이름 옆에 있으면 그 탭의 수로 읽혔습니다.
- **Esc가 한 번에 한 겹만 닫습니다.** 채팅에서 세션 팝업을 연 채 Esc를 누르면 팝업과 채팅이 같이 닫혔습니다. 이제 팝업만 닫힙니다.
- **휴대폰 탭 대상을 키웠습니다.** 빈 Work 화면의 *Open the PRD* 링크, Graph의 링크 목록 ✕.
- **휴대폰에서 PRD의 버전 줄이 잘리지 않습니다.** 버튼 위에 한 줄을 따로 차지합니다.
- **System › Kept alive by**가 부모 pid가 1이면 무조건 *launchd*라고 했습니다(터미널을 닫은 `nohup` 서버도). 이제 `launchctl list`에 서버 pid가 있는지 확인합니다.
- **"Changes applied"를 말로 씁니다** — *1 added, 2 changed* — `(+1 ~2 -0, v6)` 대신.
- **혼자 쓰는 모드에서는 프로필 메뉴에 *Log out*을 보이지 않습니다.** 비활성 상태로 보여 주던 것을 숨겼습니다.

## [0.25.0] — 2026-11-15

### 바뀜

- **화면 캡처(✎ Add to chat)가 빨라지고 단계가 보입니다.** 긴 화면은 휴대폰에서 캡처에 수십 초가 걸렸습니다. 라이브러리가 보이지 않는 위아래 수천 개까지 페이지의 모든 요소를 복제하고, 그 결과를 넣은 그림 수만큼 다시 그렸기 때문입니다. 이제 캡처 전에 계획을 세웁니다. 보이는 것만 복제하고(위쪽 요소는 높이만 남긴 빈 상자로 자리를 지키고, 아래쪽은 뺍니다), 모양에 쓰이는 스타일 속성만 복사하고, 그림 불러오기는 8초에서 끊고, 다시 그리기는 세 번까지만 합니다. 요소 15,000개짜리 목록이 약 50초에서 약 1초로 줄었습니다. 첨부 칩에 단계와 진행률이 차례로 보입니다. *Loading tool → Reading N nodes → Fetching images c/n → Rendering → Marking → Compressing → Uploading*.

### 고침

- **스크롤한 목록을 캡처하면 표시한 곳이 아니라 목록 맨 위가 찍혔습니다.** 라이브러리의 스크롤 위치 복원이 기본으로 꺼져 있었습니다. 이제 켜서 그림이 펜 표시와 맞습니다.

## [0.24.3] — 2026-11-15

### 바뀜

- **아침 배경이 더는 살구색이 아닙니다.** 라이트 모드에서 배경은 시간대에 따라 조금씩 달라지는데, 아침 색(`#FFF8F1`)이 중립 배경이 아니라 살구색으로 보였습니다. 이제 아침은 아주 옅은 따뜻한 회색(`#F5F4F1`), 저녁은 아주 옅은 차가운 회색(`#F3F3F6`)이고, 낮은 그대로입니다.

## [0.24.2] — 2026-11-14

### 고침

- **채팅이 "Loading…"에 멈춰 있지 않습니다.** 이미 보고 있던 대화가 한 번에 4MB 넘게 자라면(긴 도구 출력, 한참 뒤 깨어난 휴대폰) 서버가 뒤에서 다시 읽는 동안 화면이 로딩 상태로 바뀌었는데, 새 세션일 때만 그 상태를 풀어서 그대로 남아 있었습니다. 이제 기록이 돌아오면 새 세션이든 아니든 로딩 카드를 닫습니다. 전에는 새로고침해야 풀렸습니다.

## [0.24.1] — 2026-11-12

### 바뀜

- **휴대폰의 하단 메뉴를 없앴습니다.** 휴대폰도 데스크톱과 같은 ANA 로고 메뉴를 쓰고, 하위 탭은 위쪽 바의 둘째 줄에 나옵니다. 채팅 버튼은 오른쪽 아래 모서리로 돌아갔습니다.

## [0.24.0] — 2026-11-12

### 추가

- **ANA 로고 메뉴에 System과 재시작.** 이 ANA의 이름, 버전, 가동 시간, 포트, Node, 컴퓨터, 서버를 지키는 쪽, 에이전트 세션을 보입니다.
  - *Restart the server*는 먼저 묻고 서버를 다시 띄웁니다. launchd나 systemd 아래에서는 서버가 끝나고 그쪽이 다시 띄웁니다. 지키는 쪽이 없으면 1초 뒤에 시작하는 분리된 프로세스를 남깁니다(`.ana/server.log`). 페이지는 새 서버를 기다렸다가 다시 읽습니다.
  - *Restart the agent*는 먼저 묻고 에이전트의 tmux 팬을 처음 명령 그대로 다시 실행합니다(`tmux respawn-pane -k`). `--continue`로 띄운 에이전트는 대화가 이어집니다.
  - `GET /api/system`, `POST /api/system/restart {what: 'server'|'agent'}`. 두 재시작 모두 감사 기록에 남습니다.

### 이식

- `dashboard-api.js`의 `supervisor` / `restartServer`와 `/api/system` 라우트 둘, `dashboard.html`의 System 메뉴 항목, `#systemView`, `refreshSystem`, `TABS`/`REFRESH_TAB` 변경을 가져오세요.

## [0.23.1] — 2026-11-12

### 바뀜

- **하위 탭(2단계 메뉴)을 위쪽 바로 올렸습니다.** ANA 로고 메뉴 옆에 Current · History, Ontology · Graph · Documents, Waiting · In progress · Done, Work 화면의 하위 탭이 나옵니다. 휴대폰에서는 위쪽 바 아래 둘째 줄입니다. 각 탭 안의 줄은 감추고, `<nav class="subtabs" data-sub="…">`는 선언 자리로 그대로 둡니다.

## [0.23.0] — 2026-11-12

### 바뀜

- **탭을 ANA 로고 아래 메뉴로 옮겼습니다.** 로고를 누르면 PRD · Work · Knowledge · Requests · Evolve · Update가 드롭다운으로 열립니다. 하나를 고르거나 바깥을 누르거나 Esc를 누르면 닫히고, ↑/↓로 움직일 수 있습니다. 로고 옆에는 지금 탭 이름과, 기다리는 것 전체(Requests + Evolve + Update)를 합친 배지 하나가 보입니다. 위쪽 바에는 로고, Chip, 프로필만 남습니다. 휴대폰의 하단 메뉴는 그대로입니다.

### 이식

- `dashboard.html`의 `#brandBtn` / `#tabMenu` 마크업, `.topnav-brand`·`.tabstrip` 스타일, `openTabMenu` / `revealTab`, `setBadge`를 가져오세요.

## [0.22.0] — 2026-11-06

### 바뀜

- **NodeRel을 다시 쓰고, 그래프는 워크와 지식으로 나누지 않은 하나입니다.** `graph-index.js`가 `work-graph.json`, `knowledge.json`, 문서에서 그래프 하나를 만들어 다시 NodeRel에 색인합니다(`@tykimos/noderel`, `.ana/graph-index.sqlite`, 원천이 바뀌면 다시 만듦). 노드와 연결에 층이 없습니다. `/api/graph/trace`, `neighbors`, `schema`, `/api/stats`가 모든 것에 대해 NodeRel로 동작합니다.
- **Knowledge › Ontology는 종류 한 목록, 관계 한 목록입니다.** 각각 개수와 선언된 곳(`work-graph.json → notes`, `knowledge.json`, 날짜에서 계산)을 보입니다. `knowledge.json`에서 온 종류와 관계만 ✕가 있습니다.
- **Knowledge › Graph는 그래프 하나를 그립니다.** 모든 항목·개체·문서를 한 힘 배치로, 종류마다 색을 달리해 놓고, 연결은 한 모양입니다. *All · Work · Knowledge* 필터와 두 열 배치는 없앴습니다. *Links*에는 사람과 에이전트가 만든 연결(사실과 업무 연결)이 나오고 ✕로 어느 쪽이든 지웁니다.
- `GET /api/knowledge`는 `work` 대신 `graph`(종류, 관계, 노드, 연결)를 돌려줍니다. `GET /api/graph/schema`는 노드 종류 한 목록과 어휘 하나를, 연결 종류마다 `editWith`와 NodeRel이 관찰한 모양과 함께 줍니다.

### 이식

- `graph-index.js`, `dashboard.html`의 Knowledge 마크업과 `renderKnowledge` / `kGraphSvg`, `dashboard-api.js`의 `/api/knowledge` GET과 `createGraph({…, dataFileOf})`를 가져오고, `package.json`에 `@tykimos/noderel`을 다시 넣으세요. `work-ontology.js`는 0.21.0과 같습니다.

## [0.21.0] — 2026-11-06

### 바뀜

- **Knowledge에서 내 일과 그 일이 무엇에 관한 것인지를 한 곳에서 봅니다.** *Ontology*에는 위에 *Work kinds*와 *Work links*(앱이 저장하는 것, `work-ontology.js`에서, 개수와 함께), 아래에 *Knowledge kinds*와 *Knowledge relations*가 나옵니다. *Graph*는 업무 항목(네모)과 개체(동그라미)를 한 그림에 그립니다. 업무 항목 사이의 연결, 개체 사이의 사실, 그리고 개체가 언급된 업무 항목·문서를 잇는 점선이 함께 보입니다. 업무 항목은 왼쪽, 개체는 오른쪽에 놓이고, *All · Work · Knowledge*로 한 층만 볼 수 있습니다.
- **NodeRel 없이 워크와 지식이 한 그래프입니다.** `graph-index.js`가 읽을 때마다 `work-graph.json`, `knowledge.json`, 문서에서 메모리로 그래프를 만듭니다. SQLite 색인도 의존성도 없습니다(`@tykimos/noderel` 제거, 예전 `graph-index.sqlite`는 시작할 때 지움). `/api/graph/trace`, `neighbors`, `schema`가 두 층을 가로지릅니다. 개체는 `kg:<id>`이고, `MENTIONED_IN`이 개체를 `items`의 업무 항목·문서와 잇고, 사실의 끝이 업무 항목일 수도 있습니다.
- **새 업무 종류도 그래프에 들어옵니다.** 에이전트가 견적·리드 같은 새 업무를 만들면 그 항목을 `work-graph.json`에 종류마다 배열 하나로 두고 `work-ontology.js`에 종류를 선언합니다(`list`, `title`, 그리고 다른 항목을 가리키는 필드를 위한 `derived` 관계 — 예: `Quote.lead` → `QUOTE_FOR`). CLAUDE.md, AGENTS.md, *Build the first screen* 지시문에 적었습니다. `work-ontology.js`를 고치면 서버를 다시 띄우지 않아도 반영됩니다. `list`가 없는 예전 선언도 그대로 읽습니다.
- `GET /api/knowledge`가 `work`도 돌려줍니다: 업무 종류·연결·항목과 그 연결.

### 옮기기

- `graph-index.js`와 `work-ontology.js`를 바꾸고(자기 종류는 남기고 각각 `list`, `title`을 더함), `dashboard.html`의 `renderKnowledge` / `kGraphSvg` / `#kFilter`와 Knowledge 마크업을 가져오고, `package.json`에서 `@tykimos/noderel`을 뺍니다. ANA Pro는 NodeRel을 그대로 씁니다.

## [0.20.2] — 2026-11-05

### Changed

- **비어 있는 Work 탭이 PRD에 따라 다음 할 일을 알려 줍니다.** PRD가 없으면 Work는 PRD에서 만들어진다고 말하고 버튼은 *Go to the PRD* 하나입니다 — 같은 시작 버튼을 두 곳에 두지 않습니다. PRD가 있으면 *Build the first screen from the PRD*, *Sketch a screen*, *Open the PRD*를 보여 주고, Work에서 *Talk to ANA*는 뺐습니다.
- **README 스크린샷을 라이트·다크로 새로 찍었습니다.** 읽는 사람의 테마에 맞는 것을 보여 줍니다.

## [0.20.1] — 2026-11-05

### Fixed

- **에이전트가 만든 그림이 채팅에 보입니다.** 에이전트가 자기 폴더나 스크래치패드의 파일(스크린샷, 보안문자 등)을 `![…](/절대/경로.png)`로 쓰면, 글자 대신 그림이 보입니다. `GET /api/agentfile?target=…&path=…`는 그 팬의 작업 폴더나 Claude 스크래치패드 안에 실제로 있는 png/jpg/gif/webp만 줍니다(밖으로 나가는 심볼릭 링크는 거절). `CLAUDE.md` / `AGENTS.md`에 그림을 보여 주는 방법을 적었습니다.
- **PRD › History 카드.** 이전 판마다 제대로 된 카드입니다: 무엇이 바뀌었는지가 제목, 그 아래 판 · 시각 · 누가, 그리고 버튼 모양의 *Restore*.
- **끝난 목록의 모양을 맞췄습니다.** Requests·Evolve·Update가 같은 상태 꼬리표(✓ Done, ✗ Failed, Not now / Ignored / Skipped)를 쓰고, 카드의 버튼이 모두 버튼으로 보입니다(Reopen·Restore·Try again이 맨 글자였습니다). 휴대폰에서는 번호·시각이 제목 아래로 내려가 긴 제목이 폭을 다 쓰고, Update의 종류 꼬리표에 색이 들어갔습니다.

## [0.20.0] — 2026-11-04

### Added

- **스케치: 그 자리에서 쓰고 옮기기.** 그림판 아무 곳이나 두 번 누르면 그 자리에 글을 씁니다(Enter = 넣기, Shift+Enter = 줄 바꿈, Esc = 그만두기). 쓴 글을 두 번 누르면 고칩니다. 글과 상자를 고를 수 있습니다 — 글은 어디든, 상자는 테두리를 잡습니다(상자 안에는 계속 그릴 수 있게). 끌면 옮겨지고, 모서리 손잡이(글은 마우스 휠도)로 크기를 바꾸고, 색 버튼으로 색을 바꾸고, Delete로 지웁니다. 옮기기·크기·고치기도 Undo로 되돌립니다. Text 도구도 브라우저 입력창 대신 같은 자리 입력칸을 쓰고, Box 도구로 그냥 누르기만 하면 빈 상자가 생기던 것을 없앴습니다.

## [0.19.1] — 2026-11-04

### Fixed

- **모델 칩이 처음부터 선택된 모델을 보여 줍니다.** Claude Code가 첫 응답을 하기 전에는 기록에 모델이 없어서, 입력창 아래 칩에 프로세스 이름인 Claude Code 버전(2.1.261)이 보였습니다. 이제 쓰일 모델을 보여 줍니다: 시작 옵션 `--model`, 그다음 `.claude/settings.local.json`, `.claude/settings.json`, `~/.claude/settings.json`. 첫 응답 뒤에는 전처럼 기록을 따릅니다.

## [0.19.0] — 2026-11-02

### Added

- **Knowledge › Documents.** 일에 쓰는 파일 — 명세서, 가격표, 매뉴얼, 메모 — 을 올리는 세 번째 하위 탭입니다(버튼이나 끌어다 놓기, 파일당 25MB까지). `.ana/documents`에 보관합니다. Knowledge의 *Ask the agent*가 이 파일들을 읽고, 사실과 사물이 근거 문서를 가리킵니다(누르면 파일이 열리는 *Doc* 칩). 그림·PDF·글은 브라우저에서 열리고, 나머지(HTML, SVG…)는 늘 내려받기로 받습니다. API: `GET /api/documents`, `POST /api/documents {name, type, data, note?}` 또는 `{action:'remove', id}`, `GET /api/documents/<id>/file`.

## [0.18.3] — 2026-11-01

### Fixed

- **새 Claude Code(2.1.3xx)를 다시 알아봅니다.** tmux가 프로세스 이름을 `claude`가 아니라 버전 번호(`2.1.316`)로 보이게 되어, ANA가 그 세션을 Claude Code로 보지 못했습니다. 그래서 채팅이 터미널 화면을 그대로 긁어 보였고, 모델 알약·모델 시트·권한 모드·사용량 링이 사라졌습니다. 이제 `claude`, `claude.exe`, 버전 번호(다른 에이전트로 시작한 팬이 아니면)를 모두 Claude Code로 보고, 에이전트 이름도 *Claude Code*로 나옵니다.

## [0.18.2] — 2026-11-01

### Changed

- **PRD가 무엇인지 쉬운 말로.** 시작 카드가 설명합니다 — 만들 프로덕트를 한 장에 적은 설명서(무엇을 위한 것인지, 누가 쓰는지, 무엇을 하는지), ANA는 이걸 보고 화면을 만듭니다 — 예시(*스튜디오 영업 관리*)와 함께. Talk to ANA의 첫 메시지도 "어떤 프로덕트를 만들고 싶으세요?"라고 묻기 전에 한두 문장으로 같은 설명과 예시를 줍니다.

## [0.18.1] — 2026-11-01

### Changed

- **Talk to ANA가 PRD 대화를 엽니다.** 시작 카드에 *Step 1 · Shape the PRD together*(PRD를 함께 정하는 단계)라고 적었습니다. 누르면 바로 에이전트에게 `[PRD]` 지시가 가서 ANA가 먼저 말을 겁니다 — "어떤 프로덕트를 만들고 싶으세요?"(브라우저가 한국어면 한국어로). 그다음 짧은 질문을 하나씩 하며 이끌고, 망설이면 선택지를 줍니다. 요약을 보여 주고, 첫 판에 동의하기 전에는 아무것도 만들지 않습니다. PRD가 이미 있으면 지금 내용을 한 줄로 말하고 무엇을 바꿀지 묻습니다.

## [0.18.0] — 2026-11-01

### Changed

- **양식이 아니라 대화로 시작합니다.** 새 ANA에는 **PRD가 없습니다.** PRD 탭에서 *What should this ANA do?*, 시작 예시 세 개, *Talk to ANA*가 보이고, 넓은 화면에서는 채팅이 열려 입력창이 *Tell ANA what this ANA should do*라고 안내합니다. 에이전트는 모자란 것만 묻고, 같은 대화에서 PRD(`prd-template.md`의 절 구성)를 쓰고 첫 Work 화면을 만듭니다(`CLAUDE.md` / `AGENTS.md`). 0.17.0의 견본 PRD는 없앴습니다.
- Work 탭은 ANA와 이야기하라고 안내합니다. *Build from the PRD as it is*는 지름길로 남깁니다.

### Added

- **화면 그리기(Sketch a screen).** PRD·Work 탭의 빈 그림판 — 펜, 상자, 글자, 지우개, 세 가지 색, 되돌리기. *Send to ANA*를 누르면 그림이 PNG로 채팅에 붙고, 에이전트가 그걸 보고 만들며 PRD의 *Sketches*에 남깁니다. PRD 안에서 `/uploads/`의 그림이 보입니다.

## [0.17.0] — 2026-11-01

### Changed

- **새 ANA는 비어 있고, PRD에서 시작합니다.** **PRD** 탭에서 열리고 고칠 견본이 들어 있습니다. 직접 고치거나, 이 ANA가 무엇을 할지 채팅으로 에이전트에게 말하면 PRD를 고칩니다(`CLAUDE.md` / `AGENTS.md`가 에이전트에게 그렇게 하라고 합니다). PRD의 *Ask the agent*는 아직 견본이면 짧은 질문부터 합니다.
- **Work는 비어 있습니다** — Tasks · Calendar · Notes도 예제 데이터도 없습니다. *Build Work from the PRD*를 누르면 에이전트가 PRD의 *Work* 절로 Work 화면을 만들고, PRD의 *What is here now*를 고칩니다.
- Requests, Evolve, Knowledge는 일과 함께 PRD도 읽습니다.

### Removed

- Tasks · Calendar · Notes 화면과 첫 실행 예제(`seed.js`). 데이터 API(`/api/state`, diff, 연결)는 에이전트가 만드는 화면을 위해 남겨 둡니다.

## [0.16.0] — 2026-11-01

### Added

- **Knowledge 탭(Ontology · Graph).** 내 일이 무엇에 관한 것인지 담습니다: 사물의 종류와 그 관계(*Ontology*), 실제 사물과 그 사이의 사실 — 각각 나온 메모·할일·일정이 붙습니다(*Graph*). 처음엔 비어 있습니다. *Ask the agent*를 누르면 에이전트가 일을 읽고 둘 다 채웁니다. 온톨로지에 아직 없는 종류나 관계를 쓴 것도 버리지 않고 *new*로 표시합니다. 틀린 것은 ✕로 지웁니다(사물을 지우면 그 사실도). API: `GET /api/knowledge`, `POST /api/knowledge {classes?, relations?, entities?, facts?}` 또는 `{action:'remove', kind, id}`.

### Changed

- **탭 순서: PRD · Work · Knowledge · Requests · Evolve · Update.** 앱은 여전히 Work에서 열립니다. 휴대폰 아래 메뉴도 같은 여섯입니다.

## [0.15.0] — 2026-10-31

**두 에디션 — 이 저장소는 간소한 Agent-Native Agent입니다.** 전체판은 **ANA Pro**(상용, [COMMERCIAL.ko.md](COMMERCIAL.ko.md) 참고)로 이어집니다. 이 저장소에는 한 사람이 코딩 에이전트와 일을 굴리는 데 필요한 것이 남습니다. 워크스페이스 하나에 탭 다섯: **Work** · **Requests** · **Evolve** · **PRD** · **Update**.

### Removed (ANA Pro로 옮김)

- 지식 층: 분석, 지식그래프, 규칙이 있는 온톨로지 편집, OntoAir·OWL 내보내기, 워크 항목의 하위 종류.
- Graph 화면(워크 그래프·지식그래프).
- System 범위: 관리자·실무자 역할, 관리자 받은함, Roadmap과 요구사항, Health(신뢰성·안전·보안·테스트·사용).
- 여러 워크스페이스(ANA 하나에 하나), Files 탭, tmux 세션별 Claude 계정, 오프라인판.
- Evolve 인사이트, *Ask the admin*과 *Request a feature*.

이전 버전의 데이터는 그대로 둡니다. 빠진 기능만 쓰던 파일도 건드리지 않습니다.

### Added

- **PRD 탭(Current · History):** 이 ANA가 무엇을 하는 앱인지 — 목적, 사용자, 기능, 화면, 데이터, 에이전트가 하는 일. *Ask the agent*를 누르면 에이전트가 코드와 데이터를 읽고 PRD를 쓰거나 고치고, *Edit*로 직접 고칠 수 있습니다. 저장할 때마다 새 판이 되고(에이전트 또는 사람, 메모와 함께), 옛 판을 보거나 되돌릴 수 있습니다. Evolve와 Update는 앱이 하는 일이 바뀌면 PRD도 고치라고 에이전트에게 알립니다. API: `GET /api/prd`, `POST /api/prd {md, note, source}` 또는 `{action:'restore', v}`.

### Changed

- **탭 다섯.** **Work**는 업무 종류마다 하위 탭이 있습니다(base: Tasks · Calendar · Notes). **Requests**(데이터 변경, 승인, 결정, 접근, 나만 할 수 있는 일, 모자란 정보), **Evolve**, **Update**는 각각 *Waiting · In progress · Done*으로 나뉩니다. 휴대폰에서는 같은 다섯이 아래 메뉴입니다.
- **Evolve는 목록 하나.** 지금 일을 어떻게 할지와 ANA가 어떻게 바뀌면 좋을지를 함께 다루고, 세 거리(tidy · improve · reimagine)로 본 것·사람에게 달라지는 것·바깥 사례를 붙입니다.
- **Update는 따로 탭이 있습니다.** *Check for updates*가 최신 agent-native-agent와 기능 단위로 비교하고, *Bring it in*을 누르면 에이전트가 옮겨 옵니다.
- **받은함의 모든 카드가 쉬운 말로 말합니다.** 항목마다 일의 말로 같은 질문에 답합니다. **What's going on**(무슨 일인지, `why`), **What is asked**(무엇을 해 달라는지, `ask`), **What it changes**(무엇이 달라지는지, `effect`), **If not**(안 하면, `ifNot`). 모든 [Approvals]·[Requests]·[Evolve] 지시문과 `POST /api/agent`가 같은 칸을 요구합니다.
- **데이터 변경을 문장으로 보여 줍니다.** *Change "Book the venue": mark as done*, *Add task "Call Acme", due 2026-10-30*처럼 날것의 데이터가 보이지 않습니다.

### Fixed

- 프로필 사진 바꾸기가 다시 됩니다(올리기 도우미가 빠져 있었습니다).

## [0.14.0] — 2026-10-28

### Added

- **tmux 세션마다 다른 Claude 계정.** `tmux new -e CLAUDE_CONFIG_DIR=~/.claude-alice …`로 세션을 시작하고 거기서 로그인하면, ANA가 그 세션은 그 계정을 따라갑니다.
  - 채팅은 그 계정 폴더의 대화를 보여 줍니다.
  - 사용량 표시는 그 계정의 5시간·주간 한도입니다. 오늘 토큰, 로그인 만료, 로그인 파일 점검도 그 계정을 따릅니다.
  - ANA는 세션마다 폴더를 찾습니다. 순서는 프로세스 환경 변수 → tmux 세션 환경 변수 → `~/.claude`입니다. macOS에서는 Claude Code와 같은 이름 규칙으로 키체인에서 로그인을 읽습니다(`Claude Code-credentials-<sha256(폴더) 앞 8자>`).
  - 안내: [docs/multi-account.ko.md](docs/multi-account.ko.md). 이 때문에 넣었던 로컬 패치(`claudeConfigDirOf`)는 이제 필요 없습니다.

## [0.13.0] — 2026-10-27

### Changed

- **진화 제안이 일의 말로 말합니다.** 먼저 **인사이트**를 씁니다. 실제로 무슨 일이 일어나고 있는지를 이름, 할일, 날짜로 말합니다("워크숍 날이 지났는데 준비가 그대로 열려 있다", "Acme가 아직 수정 견적을 기다린다"). 인사이트마다 관련 항목과 정해야 할 것이 붙습니다. 그다음 그 인사이트에서 나온 **제안**이 옵니다. 지금 할 일과, 사람이 얻는 것으로 이름 붙인 기능입니다.
  - 온톨로지·그래프·API 같은 말은 접혀 있는 *How it would work*에만 씁니다.
  - 인사이트 카드가 제안 위에 놓입니다. 제안 카드는 *From insight · Seen · Changes · Seen elsewhere · How it would work* 순서입니다.
  - API: `POST /api/evolve`에 `insights[]`, 제안에 `outcome`·`how`·`insight`가 생겼습니다. 인사이트는 `POST /api/insight-act`로 치웁니다.
- **분석 카드가 알게 된 것을 문장으로 먼저 말합니다**("Acme client of Our team"). 개수는 그 뒤입니다.
- **새 온톨로지 말은 분석마다 정리 요청 하나로 묶입니다**("Tidy up the ontology: 5 new words from analysis #3", `ontology.add-many`). 말마다 관리자 요청이 하나씩 생기지 않습니다.

## [0.12.0] — 2026-10-27

### Changed

- **도메인 = 업무 + 지식.** 정의 문구를 바꿨습니다.
  - **워크 층:** *업무 프로세스가 돌아가는 데 필요한 것*. 업무가 다루는 항목과 그 흐름이고, 설계된 것이라 정확해야 합니다(관문).
  - **지식 층:** *업무를 하면서 쌓이는 것*. 생겨나는 것이라 열려 있어야 합니다(렌즈).
  - 문서 첫머리가 이 관점으로 시작하고, 온톨로지 화면, 분석 지시문, README도 같은 말을 씁니다.

- **진화 제안이 갇히지 않습니다.** 두 진화 지시문 모두 업무*와* 지식을 읽고, 그 도메인에서 다른 곳은 어떻게 일하는지 웹에서 찾아본 뒤, 세 가지 거리로 제안합니다. 거리마다 적어도 하나씩입니다.
  - **정리**(tidy): 지금 어긋난 것을 바로잡기
  - **개선**(improve): 업무 프로세스를 더 낫게
  - **재구상**(reimagine): 쌓인 지식이 시사하는 새로운 일하는 방식
  - 워크스페이스 진화의 "있는 기능만" 제한을 풀었고, 큰 아이디어는 시스템 제안이 됩니다.
  - 제안에 `horizon`, `because`(여기서 본 근거), `sources`(밖의 사례, http(s) 링크만, 지어내지 않음)가 붙습니다. 카드에 거리 표시, *Because*, *Seen elsewhere*로 보이고, 시작할 때 에이전트에게 함께 넘어가며, 시스템으로 올릴 때도 유지됩니다.

## [0.11.0] — 2026-10-27

### Changed

- **이름을 개념에 맞췄습니다.** 파일, 코드, 문서가 모델과 같은 말을 씁니다.

| 개념 | 전 | 지금 |
|---|---|---|
| 워크 온톨로지 | `work-schema.js` | `work-ontology.js` |
| 지식 온톨로지 | `.ana/ontology.json` | `.ana/knowledge-ontology.json` |
| 워크 그래프 | `state.json` | `work-graph.json` |
| 지식그래프 | `kg.json` | `knowledge-graph.json` |
| NodeRel 색인 | `graph.js`, `graph.sqlite` | `graph-index.js`, `graph-index.sqlite` |
| Graph 메뉴 | `relationsView` + `linksView` | `graphView`(`work` · `knowledge`) |
| Work graph drawing | `renderRelations`, `drawRelGraph` | `renderWorkGraph`, `drawWorkGraph` |
| 문서, 스킬 | `docs/relations.md`, `skills/relations` | `docs/work-and-knowledge.md`, `skills/work-and-knowledge` |
| 기능 id | `relations`, `relations-analysis`, `system-ontology` | `work-graph`, `knowledge-analysis`, `ontology` |

- **메뉴가 모델을 따릅니다: 범위 = 메뉴, 층 = 탭.**
  - **워크스페이스 › Graph**에 *Work · Knowledge* 탭이 있습니다. 워크 그래프(예전 Work › Links)와, *Analyze*가 있는 지식그래프(예전 Knowledge 메뉴)입니다.
  - **Work**는 다시 Tasks · Calendar · Notes입니다.
  - **System › Ontology**에 *Work · Knowledge* 탭이 있고, 탭마다 *Classes · Relations · Rules* 전환이 있습니다. *+ Add*는 Knowledge 탭에만 있습니다.
  - Graph 각 탭의 *Ontology*는 그 층의 온톨로지를 엽니다(관리자: System › Ontology, 실무자: 읽기 전용). 워크 클래스 아래의 지식 클래스는 *kind of Task*로 보입니다.
- **기존 데이터는 저절로 옮겨집니다.**
  - 서버가 시작할 때 모든 워크스페이스의 옛 이름 파일을 새 이름으로 바꾸고, 사본을 `<옛 이름>.pre-0.11`로 남깁니다.
  - 옛 `graph.sqlite`는 캐시라 지우고 다시 만듭니다.
  - 직접 지정한 `DATA_FILE`·`ONTOLOGY_FILE`은 그대로 씁니다.
  - 기억해 둔 탭 `relations`, `knowledge`, `links`는 Graph로 열립니다.
- **API 경로는 그대로입니다**(`/api/state`, `/api/kg`, `/api/graph`, `/api/ontology`). 에이전트와 다른 ANA가 쓰는 약속이기 때문입니다.
- **ana-update가 옛 이름을 압니다.** `features.json`의 앵커와 복사 모듈에 대안을 적을 수 있고(`graph-index.js || graph.js`), 기능은 옛 id를 `formerly`에 남깁니다. 그래서 옛 이름을 쓰는 ANA도 기능이 없다고 나오지 않습니다.

## [0.10.0] — 2026-10-27

**워크와 지식.** ANA를 두 층으로 설명하고, 저장하고, 보여 줍니다. 층마다 온톨로지(종류)와 그래프(실제 것)가 짝입니다. [docs/relations.ko.md](docs/work-and-knowledge.ko.md)를 보세요.

| | 워크 층 | 지식 층 |
|---|---|---|
| 실제 것 | 워크 항목(메모·할일·일정)과 그 사이의 연결 | 워크에서 알아낸 개체와 사실 |
| 온톨로지(System) — 클래스, 관계, 규칙 | **워크 온톨로지**: `work-schema.js`, 코드에서 | **지식 온톨로지**: `.ana/ontology.json`, 관리자 |
| 그래프(워크스페이스마다) | **워크 그래프**: `state.json` | **지식그래프**: `kg.json` |
| 앱에서 | **Work**: Tasks · Calendar · Notes · **Links** | **Knowledge**: 한 페이지 |

### Changed

- **"built-in" 핵심이 없어집니다.** 앱이 저장하는 것은 **워크 온톨로지**이고, ANA마다 `work-schema.js`(새 파일)에 선언합니다. 모든 ANA 공통인 것은 없습니다. 할일이 없는 ANA에는 Task가 없습니다.
  - `graph.js`와 *Links by kind* 표가 이 선언을 읽습니다. 앱이 실제로 만드는 노드·연결 종류가 선언과 정확히 같은지 테스트로 확인합니다.
  - System › Ontology에서 워크 온톨로지는 **Work** 표시(읽기 전용)가 붙고, 두 층을 설명합니다. 연결은 잇는 클래스를 모두 보여 줍니다(Note · Task · Event).
  - API: `core` 대신 `source: "work" | "knowledge"`
- **화면이 층을 따릅니다.**
  - 워크 그래프(예전 Knowledge › Links)는 **Work › Links**로 옮겼습니다.
  - **Knowledge**는 한 페이지입니다. 지식그래프가 있고, 툴바에 *Analyze*가 있고, 최근 분석이 있습니다(진행 중이거나 승인을 기다리면 그래프 위, 아니면 아래). *Analysis*와 *Ontology* 하위 탭은 없앴습니다.
  - 온톨로지 페이지는 System › Ontology 하나입니다. *Knowledge › Ontology*를 누르면 관리자는 그리로 가고, 실무자는 같은 내용을 읽기 전용 팝업으로 봅니다.
- **워크 연결도 렌즈입니다.** `BLOCKS`(대문자_밑줄) 같은 새 연결 종류도 저장하고 *(new)* / *아직 워크 온톨로지에 없음*으로 보입니다. 그림, 항목 칩, *Links by kind* 모두에 보입니다. 아는 종류는 From → To를 지킵니다(앱 기능이 읽음). DUE_ON, ON은 손으로 못 만듭니다.
- **Inbox: *Work requests* → *Action requests*(실행 요청).** "Work"는 워크 층만 뜻하게 했습니다.
- **끊긴 참조를 숨기지 않습니다.** 종류가 사라졌는데(기능을 빼거나 개념을 지움) 다른 것이 아직 가리키면, `GET /api/ontology`가 `issues`를 돌려줍니다. System › Ontology가 목록을 보여 주고, 그 클래스를 *parent … missing* 표시와 함께 트리에 남깁니다.
- 제거: 0.8.0 이전의 워크스페이스별 분석 온톨로지를 합치는 코드, `pending`으로 붙잡아 두던 사실

### Added

- **규칙: 온톨로지의 세 번째 부분**(System › Ontology › *Rules*). 이제 온톨로지는 **클래스 + 관계 + 규칙**입니다.
  - **연쇄 규칙:** *만약* 관계 1~3개로 이어진 길이 있으면 *그러면* 관계 하나. 예: x attends y, y part_of z ⇒ x involved_in z. 단계를 거꾸로 걸을 수 있고(`^attends`: 같은 워크숍 참석자 ⇒ meets), 한 단계면 하위 관계가 됩니다.
  - **제한 규칙:** From(또는 To) 하나에 그 관계는 최대 N개. 넘는 사실은 남기고 *규칙 위반*으로 표시합니다.
  - 역관계·대칭·전이(관계에 표시)와 연쇄를 한 엔진에서 고정점까지 돌려, 규칙이 서로의 결과 위에서 이어집니다. 추론된 사실에는 `rule`, `ruleLabel`, `because`가 붙습니다. 워크 온톨로지의 계산 규칙(DUE_ON ← Task.due, ON ← Event.date)은 읽기 전용으로 보입니다.
  - OWL로 내보냅니다: `rdfs:subPropertyOf`, `owl:propertyChainAxiom`, `owl:Restriction` + `owl:maxCardinality`. 규칙이 쓰는 관계는 지울 수 없고, 지워진 것을 가리키는 규칙은 `issues`에 나옵니다.
  - API: `POST /api/ontology {kind: "rule"}`. [Analyze] 지시문에 규칙이 사실을 스스로 끌어낸다고 적었습니다.
- **워크 항목의 하위 클래스.** 지식 클래스가 워크 클래스의 하위 클래스(Ticket ⊂ Task, Meeting ⊂ Event)이면 워크 항목에 붙일 수 있습니다(`POST /api/subtype`).
  - 제목 옆 알약은 그런 하위 클래스가 있을 때만 보입니다.
  - 앱은 그대로 할일로 다루고, 지식 쪽은 Ticket으로 읽습니다.
- **승격 근거:** `GET /api/ontology/evidence`
  - 쓰이는 새 연결 종류, 항목에 붙은 하위 클래스, 개체가 주로 한 종류의 항목에서 나오는 지식 클래스를 보여 줍니다.
  - 시스템 [Evolve] 지시문이 이를 가리켜, 쓰임과 지식이 기능으로 올라갈 수 있습니다. 워크 온톨로지를 바꾸는 기능은 같은 변경에서 `work-schema.js`도 고칩니다.
- **System › Inbox의 모든 탭에 *Ask the agent*.** Evolve뿐 아니라 Approvals와 Action requests에도 생겼습니다. 에이전트는 점검, 업데이트, 온톨로지, 사용 기록, 워크스페이스, 열린 관리자 항목을 읽고, 관리자에게 필요한 것을 등록합니다(`/api/admin/requests`).
- **팝업 위에 그리기.** Chip을 켜면 팝업이 떠 있어도 펜을 쓸 수 있습니다. 캡처는 팝업이고, 칩에는 팝업 이름과 표시 아래의 입력창·버튼이 적힙니다. Chip을 켜도 열린 팝업이 닫히지 않습니다.
- **온톨로지 행에 그리기:** `Relation "SCHEDULED_AS (Task → Event)"` 같은 칩이 됩니다. 그린 표시도 대상마다 정한 칩 글을 씁니다.

### Fixed

- **로그인이 풀린 뒤 "Not connected"로 굳던 것.** 로그인 게이트웨이 뒤에서 로그인이 만료되면 API가 `401 {"error":"Sign-in required"}`를 돌려줍니다. 페이지가 이것을 에이전트 상태로 읽어서, 직접 새로고침할 때까지 *Not connected*로 굳어 있었습니다.
  - 이제 **Signed out — tap to sign in**으로 보입니다.
  - 쓰던 글이나 올리는 파일이 없으면 한 번 스스로 새로고침해 다시 인증합니다(1분에 한 번까지).
  - 서버에 닿지 못할 때는 5초가 아니라 2초마다 다시 확인합니다.
- **분석 카드를 워크·지식 말로.**
  - 요약은 "read 2 notes · 5 tasks → found 17 entities · 26 facts · 2 new classes · 1 new relation"처럼 보입니다.
  - 주 버튼은 *Add to the knowledge graph*이고, 보기는 *Entities & facts · Classes & relations*입니다.
  - 내보내기는 카드에서 빼고 지식그래프 도구 줄 한 곳에만 둡니다.
  - 분석 팝업 이름은 *Analyze your work*입니다.
- 팝업의 여러 줄 입력창과 *Send* 버튼에 스타일이 없었습니다.
- 휴대폰 툴바에서 버튼이 화면 밖으로 밀리지 않습니다(짧은 이름, 줄임표, 작은 Open/Done 알약).
- 부모가 사라진 클래스가 온톨로지 트리와 분석 결과 트리에서 사라지던 것을 고쳤습니다. 이제 맨 위에 표시와 함께 남습니다.
- 남아 있던 "Collaborate" 문구, Tests 명령의 가로 밀림, /favicon.ico 404를 고쳤습니다.

## [0.9.0] — 2026-10-25

온톨로지가 **관문이 아니라 렌즈**가 됩니다. 에이전트를 안내하고 ANA가 검사·추론하게 하지만, 에이전트가 찾거나 제안할 수 있는 것을 막지 않습니다. 지식그래프의 **규칙 추론**이 더해지고, 진화 제안은 늘 Inbox에 있습니다.

### Added

- **지식그래프의 규칙 추론.** 관계 종류에 *역관계*, *대칭*, *전이*를 표시할 수 있습니다(System › Ontology › Relations). 지식그래프를 읽을 때 그 규칙이 뜻하는 사실을 끌어냅니다(pat *works_for* acme에서 acme *employs* pat, 이어진 사슬에서 o1 *part_of* o3). 개체의 상위 클래스도 함께 붙입니다. 추론한 사실은 저장하지 않습니다.
  - `inferred`로 오고, `rule`과 근거가 된 사실(`because`)이 붙습니다.
  - 점선으로 보입니다(*Inferred* 토글).
  - NodeRel에도 `inferred` 표시와 함께 들어갑니다.
  - `owl:inverseOf` / `owl:SymmetricProperty` / `owl:TransitiveProperty`로 내보냅니다.

### Changed

- **온톨로지는 관문이 아니라 렌즈입니다.** 에이전트를 안내할 뿐, 말할 수 있는 것을 막지 않습니다.
  - 분석에서 틀에 안 맞는 것(모르는 클래스나 관계, From → To가 어긋난 사실)을 버리지 않습니다. 남기고 *아직 온톨로지에 없음*(주황)으로 표시합니다. 버리는 것은 없는 개체를 가리키는 사실뿐입니다.
  - 지식그래프에 더할 때 관리자를 기다리게 하지 않습니다. 맞는지는 지식그래프를 읽을 때 계산하므로, 관리자가 개념을 더하면 바로 '맞음'이 됩니다.
  - 분석이 선언 없이 쓴 개념도 관리자에게 갑니다. 관리자 요청은 막는 승인이 아니라 정리입니다.
  - [Analyze]와 [Evolve] 지시문에 적었습니다: 맞으면 온톨로지를 쓰고, 안 맞으면 실제로 찾은 것을 말하고, 온톨로지 자체를 바꾸자고 제안해도 된다.

- **진화 제안은 늘 Inbox에.** 시스템 제안을 Roadmap에서 **System › Inbox › Evolve**로 옮겼습니다. Workspace › Inbox › Evolve와 같은 자리이고, 카드와 버튼도 같습니다(관리자는 *Start*, 실무자는 *Request approval*). Roadmap은 진행만 봅니다: *Requirements · Updates*(요구사항에서 나온 제안은 그 줄에 계속 보임).


## [0.8.0] — 2026-10-24

새 구조입니다.
- **범위 둘**: 실무자의 Workspace와 관리자의 System. 범위마다 받은함이 하나씩 있습니다.
- **역할**: 관리자와 실무자
- **System 온톨로지와 워크스페이스별 지식그래프**
- **Health › Tests**

### 추가

- **범위 둘, 받은함 하나씩.** 세 영역(Workspace / Collaborate / System)을 둘로 줄였고, 화면 맨 위에 지금 어느 범위인지 늘 보입니다.
  - **Workspace**(실무자): **Work**(할일·일정·메모) · **Knowledge** · **Files** · **Inbox**
  - **System**(관리자만, 위쪽이 어두운 띠): **Inbox** · **Roadmap** · **Ontology** · **Health**
  - **휴대폰:** 범위마다 하단 메뉴가 다릅니다(Work · Knowledge · Files · Inbox · System / Inbox · Roadmap · Ontology · Health · Workspace). 위쪽 탭 줄은 할일·일정·메모에서만 보입니다.
  - **데스크톱:** 로고 옆 전환 버튼으로 범위를 바꿉니다.
  - **한 화면에는 한 가지만.** 여러 가지가 있는 화면은 하위 탭으로 나누고, 하위 탭마다 나를 기다리는 수를 보여 줍니다.
    - Workspace Inbox: *Approvals · Work requests · Evolve · Sent*
    - System Inbox: *Approvals · Work requests*
    - Knowledge: *Links · Knowledge graph · Analysis · Ontology*
    - Roadmap: *Requirements · Evolve · Updates*
    - Ontology: *Classes · Relations*
    - Health: *Trustworthiness · Safety · Security · Tests · Usage*
  - **목록:** *Open / Done*으로 거르고, 각 카드는 자기 상태를 그대로 보여 줍니다.
  - **줄어든 탭:** 16개에서 범위마다 많아야 6개입니다.
  - **휴대폰 메뉴:** 두 줄로 접히지 않습니다. 하위 탭과 도구 줄은 옆으로 밀리고, 좁은 화면에서는 System 머리글의 부제가 숨겨집니다.
- **관리자와 실무자.** `ANA_ADMINS=이메일,…`로 관리자를 정합니다. 다음 경우에는 모두 관리자이므로 혼자 쓰는 설치는 예전과 같습니다.
  - 목록이 비어 있을 때
  - 신원 헤더가 없는 단일 사용자 설치
  - 이 컴퓨터에서 신원 없이 들어온 호출
  - **관리자 전용(서버에서 확인):**
    - 시스템 제안의 시작·취소·재시도
    - Update 반영
    - Bypass / Full Access로 바꾸기
    - 워크스페이스 삭제
    - 프로젝트 파일
    - 온톨로지 변경
    - 테스트 실행

    실무자가 누르면 **System › Inbox의 승인요청**이 되고, 관리자가 승인하면 그 동작이 실행됩니다.
  - **System › Inbox**에 승인요청과 작업요청이 모입니다. 보내는 쪽은 다음과 같습니다.
    - 실무자(*Ask the admin*)
    - 에이전트(`POST /api/admin/requests`)
    - 시스템 점검(risk면 작업요청을 열고, 고쳐지면 닫음)
  - 실무자는 자기 요청을 Inbox › *Sent*에서 봅니다. 프로필 메뉴에 내 역할이 보입니다.
- **진화 제안은 두 곳에 있습니다.**
  - Workspace › Inbox › *Evolve*: 이미 있는 기능으로 이 워크스페이스를 더 잘 쓰는 방법입니다. 실무자가 시작하고, 에이전트에게는 그 워크스페이스 데이터만 바꾸라고 지시합니다.
  - System › Roadmap › *Evolve*: 시스템 자체를 바꾸는 제안입니다. 관리자만 시작합니다.
  - 새 기능이 필요한 워크스페이스 제안은 *Propose to the system*으로 올립니다.
- **Roadmap.** 요구사항, 시스템 제안, 업스트림 업데이트를 한 줄씩 단계(*Request → Proposal → Building → Checked*)와 다음 할 일(*Check*, *Propose*, *Start*, *Check again*, *Bring in*)로 보여 줍니다. 실무자는 *Request a feature*로 요구사항을 보냅니다.
- **요구사항 → 제안 → 다시 확인.** *반영 안 됨*이나 *일부 반영*인 요구사항을 한 번에 시스템 제안으로 만듭니다(다음 단계와 이유가 함께 들어감). 그 제안이 완료되면 요구사항이 다시 확인해 달라고 표시됩니다.
- **온톨로지는 System에, 지식그래프는 워크스페이스마다.** 자세한 내용은 [docs/relations.ko.md](docs/work-and-knowledge.ko.md)에 있습니다.
  - **System › Ontology:** 모든 워크스페이스가 공유하는 온톨로지 하나입니다.
    - 핵심(Note · Task · Event · Day와 앱 관계)은 처음부터 있고 잠겨 있습니다.
    - 나머지는 관리자가 더하고, 고치고, 지웁니다.
    - 지식그래프가 아직 쓰는 개념은 지울 수 없습니다.
  - **워크스페이스별 지식그래프**(`kg.json`)
    - Knowledge › *Knowledge graph*에서 봅니다.
    - OntoAir로 열거나 Turtle로 내려받습니다(공용 온톨로지가 TBox, 워크스페이스 사실이 ABox).
  - **분석**은 공용 온톨로지를 읽습니다. 결과에 새 클래스나 관계가 있으면 관리자 승인요청이 됩니다.
  - **결과는 실무자가 승인해야 들어갑니다.** Inbox › Approvals 또는 Knowledge › Analysis에서 *Add to the knowledge graph* / *Discard*를 고릅니다.
  - **승인 대기 개념을 쓰는 사실**은 관리자가 그 개념을 승인하면 모든 워크스페이스에 저절로 들어갑니다. 틀린 개체나 사실은 실무자가 지울 수 있습니다.
  - **NodeRel 색인:** 지식그래프는 NodeRel에 들어갑니다(`kg:<id>`, 관계 타입의 사실, 근거 항목으로 `MENTIONED_IN`). 그래서 `/api/graph/trace · neighbors · schema`로 따라갈 수 있습니다.
- **Health › Tests.** 관리자가 이 ANA의 테스트(`package.json` scripts.test)를 돌립니다.
  - 결과 화면: 묶음별 통과·실패, 실패한 테스트, 출력, 지난 실행
  - 실패하면 Health 배지에 셉니다.
- **예제 배너.** 첫 실행 예제가 남아 있는 동안 Workspace에 *These are examples — Clear them / Keep*이 뜹니다. 예제는 설치당 한 번만 넣습니다(`.seeded`). 그래서 지워도 다시 생기지 않습니다.
- **ANA가 대신 보낸 지시문은 채팅에서 카드로 보입니다.** 내 말풍선 대신 *Asked the agent to analyze 10 items · #1* 같은 카드가 뜨고, **Open**(그 탭으로 이동)과 *Show instruction*이 있습니다. 사용 기록에도 `chat.send` 대신 `analysis.request`, `evolve.request` 등으로 남습니다.

### 변경

- **Files**
  - 워크스페이스마다 폴더가 따로 있습니다(기본 워크스페이스는 `.ana/files`, 또는 `ANA_FILES_ROOT`).
  - *From chat*은 채팅 첨부를 읽기 전용으로 보여 줍니다.
  - *Project files*는 관리자만 보며, `.ana/`·`.git/`에는 쓸 수 없습니다.
- **Health**는 통계와 세 점검 영역을 한곳에 모았습니다. 영역마다 위험한 것부터 보이고, 괜찮은 점검은 접어 둡니다.
- **사용 기록**에 앱에서 한 일을 남깁니다.
  - 탭과 하위 탭 방문
  - 승인, 제안·요청 처리, 요구사항 수정
  - 업로드(폴더 또는 종류와 크기만, 이름은 남기지 않음)
  - OntoAir 열기, `.ttl` 내려받기, 테스트 실행

  `chat.send`에는 앞 60자와 길이만 남깁니다.
- README 휴대폰 이미지를 새 구조로 바꿨습니다.

### 업그레이드 안내

- 기존 진화 제안은 **시스템** 제안이 됩니다. 기존 요청은 자기 워크스페이스에 그대로 남습니다.
- 온톨로지를 처음 읽을 때 각 워크스페이스의 예전 분석 온톨로지를 `ontology.json`으로 합칩니다. 핵심과 겹치는 개념은 건너뜁니다. 예전 분석 결과는 실무자가 승인(Inbox › Approvals)하기 전까지 지식그래프에 **들어가지 않습니다**.
- 실무자 역할을 주려면 `ANA_IDENTITY_HEADER`(게이트웨이가 보내는 신원 헤더)와 `ANA_ADMINS`를 설정합니다. 그전까지는 모두 관리자입니다.
- **새 API:** `/api/admin/inbox · requests · act`, `/api/ontology`, `/api/kg`, `/api/kg/ttl`, `/api/analysis/apply · discard`, `/api/tests`, `/api/tests/run`, `POST /api/activity`
- **바뀐 API:** `/api/evolve`는 `scope`를 받고, `/api/evolve-act`에는 `escalate`가 생겼습니다.
- **없어진 것:** `/api/analysis/ontology/reset`과 `useBase`

## [0.7.0] — 2026-10-24

### 추가

- **Windows x64 오프라인판 (LLM·인터넷·tmux 없이).** `node scripts/package-offline.mjs`로 `dist/ANA-offline-win-x64-<버전>.zip`을 만듭니다. 안에는 체크섬을 확인한 포터블 Node 24 LTS, ANA 베이스, `node_modules`, `start.bat`이 들어 있습니다. 압축을 풀고 `start.bat`을 더블클릭하면 브라우저에 `http://127.0.0.1:8809/`가 열립니다. 데이터는 `data\`, 올린 파일은 `files\`에 저장됩니다. [docs/offline.ko.md](docs/offline.ko.md)를 보세요.
  - `ANA_OFFLINE=1`을 주면 어떤 ANA든 이렇게 돌릴 수 있습니다. 화면에서는 채팅, Chip과 그리기, Analyze, Open in OntoAir, Requirements › Analyze, 그리고 Evolve · Approvals · Requests · Trustworthiness · Safety · Update 탭이 숨겨집니다. tmux 폴링은 멈추고, 에이전트나 인터넷이 필요한 라우트는 503으로 거절합니다.
  - `ANA_OPEN=1`을 주면 서버가 뜬 뒤 기본 브라우저를 엽니다.
- **세션을 바꿀 때 무엇을 기다리는지 보여 줍니다.** 채팅 콤보에서 세션을 고르면 대화 자리에 진행 카드가 뜹니다. 단계마다 걸린 시간이 붙습니다.
  1. *Connect to the session*: 세션 연결
  2. *Find the conversation log*: 대화 기록 찾기(Claude Code / Codex와 대화 제목)
  3. *Read the log*: 기록 읽기(읽은 MB와 진행 막대)
  4. *Show the latest messages*: 최근 메시지 표시(N개 중 최근 40개)

  셸 세션은 구조화된 기록이 없다고 알리고 터미널 화면 미러를 보여 줍니다. 실행 중이 아닌 세션은 그렇다고 알립니다. 긴 대화가 있는 세션에서 페이지를 처음 열 때도 같은 카드가 뜹니다.
  - 불러오는 동안에는 채팅 컨트롤도 로딩 중임을 드러냅니다.
    - 입력창은 *Loading <세션>…*으로 잠깁니다.
    - 모델 자리에는 스피너와 *Loading…*이 뜹니다.
    - 나머지 버튼은 흐려지고 눌리지 않습니다.
    - 세션 점이 돌고, 입력창 위로 진행 막대가 흐릅니다.
    - 대화가 표시될 때까지 보내기를 막습니다.
- **휴대폰에서 제안 글 받기.** 채팅 입력창의 회색 제안 글(터미널에 입력만 하고 보내지 않은 글)에 누를 수 있는 **Tab** 버튼이 붙습니다. 터치 화면에서는 더 큰 알약 모양이고, 누르면 그 글이 입력되며 키보드는 그대로 열려 있습니다. 데스크톱에서는 Tab 키도 그대로 됩니다.
- **업로드 진행률.** 첨부하는 동안 칩에 *Uploading 42%*와 채워지는 막대가 보입니다. 그림은 같은 칩에서 *Capturing… → Compressing… → Uploading %* 순서로 진행됩니다.

- **ANA가 대신 보낸 지시문은 내 말풍선이 아니라 카드로 보입니다** (진화 제안 #1).
  - 화면이 대신 보내는 긴 지시문은 한 줄 카드로 바뀝니다. 카드에는 태그, 무엇을 시켰는지, 그 탭으로 가는 **Open**, 원문을 펼치는 *Show instruction*이 있습니다.
  - 대상은 `[Analyze]`, `[Evolve]`, `[Requirements]`, `[Update]`, `[Requests]`, `[Approvals]`, `[Request #n]`입니다.
  - 예: *Asked the agent to analyze 10 items · #1*, *Asked the agent to do proposal #1 · …*, *Answered request #7 · B*
  - 에이전트 기록에서 보일 때와 화면 미러에서 보일 때 모두 적용됩니다.
  - 사용 기록에도 `chat.send` 대신 `analysis.request`, `evolve.request`, `requirements.request`, `update.request`, `requests.request`, `approvals.request`, `request.answer`로 남습니다.

- **요구사항 → 진화 제안 → 다시 확인** (진화 제안 #3).
  - *반영 안 됨*이나 *일부 반영*으로 판정된 요구사항에 **Propose this**가 생깁니다. 누르면 분석의 다음 단계와 이유를 담은 진화 제안 "Requirement #N: …"이 만들어집니다.
  - 요구사항 카드에는 그 제안의 상태와 *Open in Evolve*가 보이고, 제안 카드에는 *From requirement #N*이 붙습니다.
  - 제안이 완료되면 요구사항에 *Proposal #N is done — check again*이 뜨고, 버튼이 **Check again**으로 바뀝니다.
  - 요구사항마다 열린 제안은 하나만 둡니다.
- **"These are examples — Clear them"** (진화 제안 #5).
  - 첫 실행 예제 메모·할일·일정이 남아 있는 동안 Workspace에 배너가 뜹니다.
  - **Clear them**은 예제와 그 관계를 지우고, **Keep**은 배너만 숨깁니다.
  - 예제는 설치당 한 번만 넣습니다(`.seeded` 표시). 그래서 지우거나 상태 파일을 지워도 다시 생기지 않습니다.
  - `ANA_SEED=0`이면 처음부터 넣지 않는 것은 그대로입니다.
- **Files에 전용 폴더** (진화 제안 #6).
  - System › Files는 이제 **Files**(`.ana/files`, 또는 `ANA_FILES_ROOT`)에서 열립니다.
  - **From chat**은 채팅 첨부 파일을 읽기 전용으로 보여 줍니다.
  - 프로젝트 전체는 *Show project files*를 켜야 **Project files**로 보입니다. `.ana/`와 `.git/` 안에는 올릴 수 없습니다(`?root=files|chat|project`).
- **사용 기록이 채팅만이 아니라 앱에서 한 일을 남깁니다** (진화 제안 #7). 새로 남기는 것은 다음과 같습니다.
  - 탭 열기(`tab.view`, 탭마다 1분에 한 번)
  - 승인·거절(`approval.approve|reject`)과 제안 처리(`evolve.do|done|fail|ignore|reopen`)
  - 요청 처리(`#id`로)와 요구사항 수정
  - Files 업로드(`files.upload`, 폴더와 크기)와 채팅 첨부(`upload.attach`, 종류와 크기만, 이름은 남기지 않음)
  - OntoAir 열기와 `.ttl` 내려받기

  `chat.send`에는 앞 60자와 길이만 남깁니다. 화면 안에서 생기는 일은 `POST /api/activity`로 받는데, 정해 둔 종류만 받습니다.

### 변경

- **그림을 그려 올리는 스크린샷이 훨씬 작아졌습니다.** 원래 해상도 PNG 대신, 긴 변 1600px 이하(최대 2배율)로 찍어 JPEG로 저장합니다. 품질은 0.82이고, 그래도 900KB를 넘으면 0.7로 낮춥니다. 같은 화면에서 iPhone은 497KB에서 62KB로, Retina Mac은 285KB에서 61KB로 줄었습니다. 펜 자국과 글자는 그대로 읽힙니다.

- **긴 대화는 백그라운드에서 읽습니다.** 큰 에이전트 기록(4MB 초과)을 처음 읽을 때 4MB씩 나눠 읽어 서버를 멈추지 않습니다. 다 읽을 때까지 `/api/agentlog`는 `loading {done, total}`을 돌려줍니다. 줄은 바이트 단위로 잘라서, 청크 경계에 걸린 한글 같은 여러 바이트 글자도 깨지지 않습니다. 99MB 기록을 약 0.6초에 읽습니다.
- **전환이 빨라졌습니다.**
  - 전환 직후 다음 상태 확인을 기다리지 않고 바로 기록을 받습니다.
  - 진행 중이던 이전 요청 때문에 2초를 더 기다리던 문제를 없앴습니다.
  - 콤보를 열면 다른 에이전트 세션의 기록을 미리 읽어 둡니다(`/api/agentlog?prefetch=1`). 그래서 고르는 즉시 보입니다.
  - 기록이 뜨기 전에 터미널 미러 이력이 잠깐 보였다 바뀌던 깜빡임도 없앴습니다.

### 수정

- 채팅의 "No agent connected / Start a conversation" 안내가 메시지 위에 남을 수 있던 문제. 주석이 그 안내를 숨기는 줄까지 삼키고 있었습니다.

## [0.6.0] — 2026-10-15

### 추가

- **협업 › Requirements.** 이 ANA에 바라는 것을 적어 둡니다. *Analyze*를 누르면 에이전트가 요구사항마다 실제 시스템을 확인해 **반영 / 일부 반영 / 미반영**을 판정합니다. 어떻게 반영됐는지, 또는 왜 안 됐는지(아직 안 만듦, 충돌, 정보 부족, 범위 밖, 막힘)를 근거·다음 단계와 함께 작성합니다.
  - 분석하는 동안 진행률 막대가 보입니다.
  - 상태별로 걸러 볼 수 있습니다. 요구사항을 고치면 그 분석은 다시 봐야 함으로 표시됩니다.
- **관계 › Open in OntoAir.** 끝난 분석을 [OntoAir](https://poc.aifactory.space/ontoair/)에서 3D 온톨로지·지식그래프로 엽니다. *Download .ttl*은 같은 OWL/Turtle 파일을 내려받습니다. 그래프 내용을 링크 안(`#` 뒤의 `data:` URL — 브라우저가 서버로 보내지 않는 부분)에 담아 넘기므로, ANA가 로그인 게이트웨이 뒤에 있어도 공개 링크나 OntoAir 수정 없이 열립니다. 아주 큰 그래프(링크 약 1.5MB 초과)만 24시간 토큰 링크로, 그것도 막히면 파일을 내려받아 OntoAir의 📄 File로 엽니다.
- **[docs/relations.ko.md](docs/work-and-knowledge.ko.md)** 관계의 두 층(고정된 앱 링크와 분석으로 발견한 층), 분석 과정, 온톨로지, 지식그래프, 검사, NodeRel 색인, 내보내기를 정리했습니다.

### 변경

- **분석 결과는 온톨로지 틀을 지켜야 합니다.** 개체의 클래스와 사실의 관계가 온톨로지에 있어야 하고, 사실은 관계의 From → To를 지켜야 합니다(하위 클래스 포함). 맞지 않는 사실은 버리고, 클래스를 모르는 개체는 클래스만 비웁니다. 둘 다 *N items didn't fit the ontology*에 보이고 에이전트에게 `issues`로 돌아갑니다.
- **온톨로지를 이어 씁니다.** 워크스페이스마다 지금까지 만든 클래스와 관계 종류를 쌓아 두고, 다음 분석이 거기서 시작합니다. 같은 개념이 회차마다 다른 이름으로 생기지 않습니다. 앞 회차에서 가져온 클래스는 *(earlier)*로 표시됩니다. *Start fresh*로 비웁니다.
- **지식그래프가 관계 그래프에 들어갑니다.** 최신 분석을 메모·할일·일정과 같은 NodeRel에 넣습니다. 개체는 `kg:<id>`, 사실은 관계 종류로, 근거 항목과는 `MENTIONED_IN`으로 잇습니다. 에이전트는 `/api/graph/trace`로 메모에서 그 안의 사람·조직까지 따라갈 수 있고, `/api/graph/schema`가 지식그래프 어휘를 설명합니다. Links 흐름 그림은 그대로입니다.

### 수정

- **에이전트에게 보내는 지시문이 브라우저 주소를 쓰던 문제.** 로그인 게이트웨이(예: `base.anahub.io`)를 거치면 에이전트의 `curl`이 401을 받아 분석·요구사항·진화 제안·요청·업데이트 결과를 보고하지 못했습니다. 이제 화면이 서버의 로컬 주소(`/api/agent-base` → `127.0.0.1:<포트>`)를 받아 모든 지시문에 넣습니다.
- **"Agent input line is not ready … waiting on a dialog"로 전송이 실패하던 문제.** 에이전트 입력줄에 `0.5.1 기준으로…`, `3.14 …`처럼 숫자와 점으로 시작하는 글이 남아 있으면 생겼습니다(world-ana 보고). 판정이 이를 메뉴 항목(`❯ 1. Yes`)으로 오인했습니다. 이제 점 뒤에 공백(또는 줄 끝)이 있어야 메뉴로 봅니다. `channel-core.js`의 네 곳을 모두 고쳤습니다. 진짜 메뉴는 여전히 막고, 채팅 전송은 남은 글을 지운 뒤 메시지를 보냅니다. 회귀 테스트는 D9에 있습니다.
  - **번호 목록 모양 입력**(`1. 먼저 테스트를 돌리고…`)은 입력 상자 아래 행으로 메뉴와 구별합니다. 평소 입력 상자 밑에는 모드 상태줄(`⏵⏵ auto mode on (shift+tab to cycle)`, `⏸ plan mode on`, `? for shortcuts`)이 있습니다. 메뉴가 뜨면 상자가 메뉴로 바뀌고 상태줄 대신 조작 안내(`Enter to select · Esc to cancel`)가 붙습니다. 실제 Claude Code 화면으로 확인했습니다. 입력해 둔 번호 목록은 준비 상태로, `/model` 선택 메뉴는 여전히 메뉴로 판정됩니다.
- **에이전트 내부 알림이 내 말풍선으로 보이던 문제.** Claude Code의 `<task-notification>`(백그라운드 작업 끝남)을 *Background task completed: …* 같은 한 줄 시스템 표시로 보여 줍니다. 기록 보기와 화면 미러 모두에 적용됩니다.

## [0.5.1] — 2026-10-14

### 변경

- **긴 대화도 빨리 열립니다.** 세션을 바꾸면 최근 메시지 40개만 먼저 불러옵니다. 위로 스크롤하면 이전 메시지를 40개씩 이어서 불러오고, 보던 메시지는 제자리에 있습니다. 맨 위에는 *Loading earlier messages…*가 보이고, 다 불러오면 *Beginning of the conversation*이 나옵니다. 아직 안 불러온 이전 메시지가 갱신돼도 맨 아래에 끼어들지 않습니다(`/api/agentlog?before=&limit=`).

## [0.5.0] — 2026-10-14

### 추가

- **GitHub Codespaces로 시작.** 아무것도 설치하지 않고 브라우저에서 ANA를 실행합니다. 코드스페이스를 열고 Ports에서 **ANA / 8809**를 연 뒤, ANA 채팅에서 Claude 설정을 마치면 됩니다([안내](docs/codespaces.md)). 코드스페이스를 다시 켜면 대화가 이어집니다.
- **채팅에서 Claude Code 첫 설정.** 처음 실행할 때의 화면을 카드로 보여 줍니다: 테마 선택(번호 없는 일곱 가지, 화살표로 선택), 로그인 방식, OAuth 링크, 비밀번호 형식의 코드 입력칸. 로그인 코드는 열려 있는 입력 프롬프트에만 보내고 저장하지 않습니다.
- **System › Files.** 이 ANA 폴더를 탐색하고(`ANA_FILES_ROOT`로 바꿀 수 있음), 지금 폴더에 업로드(파일당 25MB, 같은 이름은 덮어쓰지 않음)하고 내려받습니다. 심볼릭 링크와 폴더 밖 경로는 거부합니다. 목록은 탐색기처럼 한 줄에 이름·크기·수정 시각·다운로드를 보여 줍니다(폰에서는 수정 시각을 숨김).
- **협업 목록을 상태별로.** Evolve, Approvals, Requests 탭마다 **대기 · 처리 중 · 완료 · 실패 · 취소** 필터와 개수가 생겼습니다. 고른 상태는 탭마다 기억합니다. 휴대폰에서는 다섯 칸 격자로 보입니다.
  - **실패:** 처리 중인 제안과 요청에 *Failed* 버튼이 생겼고, 에이전트도 이유와 함께 실패를 알릴 수 있습니다(`action: fail`). 적용하지 못한 데이터 변경은 대기로 슬쩍 돌아가지 않고 오류와 함께 **실패**로 남으며, *다시 시도*할 수 있습니다.
  - 끝났거나 취소한 항목도 더 이상 숨기지 않고, 최근 것부터 시각과 함께 보여 줍니다.
  - **Evolve:** 처리 중인 카드에 *완료*·*취소* 버튼이 생겼습니다. 완료한 것은 *다시 열기*, 취소한 것은 *복원*할 수 있습니다(`/api/evolve-act` → `reopen`).
  - **Approvals:** 데이터 변경도 적용·거절된 것까지 보입니다(`GET /api/proposals`).

- **입력창의 권한 방패 아이콘.** 모델 알약 옆의 방패로 에이전트의 권한 모드를 한눈에 봅니다. 확인 없이 실행하는 모드(Bypass, Full Access)면 빨간 "!" 방패가 됩니다. 누르면 권한만 고르는 시트가 열립니다.

- **System › Update.** *Check for updates*를 누르면 GitHub의 최신 agent-native-agent와 이 ANA를 기능 단위로 비교해, 들여올 만한 것(없거나 일부만 있는 기능, 더 새 모듈, 더 새 공유 런타임)을 목록으로 보여 줍니다.
  - *Update*를 누르면 해당 스킬·빠진 부분·업스트림 위치와 함께 에이전트에게 맡깁니다. 에이전트가 이식한 뒤 완료나 실패를 보고합니다.
  - *Cancel*한 항목은 다음 체크부터 나오지 않습니다.
  - 항목은 같은 다섯 목록(대기 · 처리 중 · 완료 · 실패 · 취소)으로 나뉩니다.
  - `ANA_UPDATE_TARGET` / `ANA_UPSTREAM_URL`로 비교 대상을 바꿀 수 있습니다.
- 휴대폰에서 System 탭바가 고른 탭으로 스크롤되고, 옆에 탭이 더 있으면 가장자리가 흐려집니다.

- **관계 분석.** Relations 탭의 *Analyze*를 누르면 메모·할일·일정(과 집중할 것)을 고를 수 있습니다. 에이전트가 **온톨로지**(개념과 관계의 종류)와 **지식그래프**(실제 개체와 사실, 각각 근거 항목 표시)를 만듭니다.
  - 분석하는 동안 진행률 막대에 에이전트의 단계가 보입니다.
  - 결과는 *Ontology*와 *Knowledge graph* 두 화면으로 나뉘고, 개체를 누르면 사실과 근거가 보입니다.

### 변경

- **System › Reliability 탭 이름을 Trustworthiness로 바꿨습니다.** 점검 내용은 같고, 탭과 문서의 이름만 바뀝니다.

### 수정

- **Codex 다이얼로그 선택지**를 채팅에서 올바르게 읽고 고릅니다.
- **신뢰 질문:** 안전 안내 문구를 번호 없는 신뢰 선택지로 잘못 읽지 않습니다.
- **Files 탭이 생기기 전에 켠 서버에서는 업로드가 실패하던 문제**(화면은 새 버전, API는 옛 버전). 서버를 재시작하면 됩니다.
- **폰에서 채팅 버튼이 목록 마지막 줄의 Download 버튼을 가리던 문제.** 화면 아래 여백을 버튼 높이만큼 늘렸습니다.
- **한 폴더에서 Claude 세션 여럿이 돌 때 채팅 기록이 고른 tmux 세션을 따라간다.** 지금까지는 그 폴더에서 가장 최근에 바뀐 대화 파일을 읽어, 모든 세션(예: `<이름>-ana-claude-1`·`-2`, 사람별 세션)이 같은 대화를 보였다. 이제 그 팬에서 도는 Claude 프로세스의 대화(`~/.claude/sessions/<pid>.json`)를 먼저, 다음은 팬의 `@ana_session_id` 표시, 둘 다 없을 때만 최근 파일을 읽는다. 아직 한 마디도 안 한 새 세션은 남의 대화 대신 빈 채팅을 보인다(`agent-log.js`).

- **Codex 채팅에 답변·모델명·사용량이 안 나오던 문제.** 세션을 켠 지 일주일이 넘으면 생겼습니다. Codex는 세션을 시작한 날짜 폴더의 기록 파일에 계속 이어 쓰는데, 찾을 때는 최근 7일 폴더만 봤습니다. 이제 같은 폴더의 기록 중 가장 최근에 수정된 파일을 고릅니다.

- **입력창의 모델명이 잘리던 문제("Opus 5…").** 방패와 사용량 링이 추가된 뒤 PC 채팅 패널과 좁은 폰에서 생겼습니다. 이제 모델 알약은 줄어들지 않습니다. 둥근 버튼이 화면 폭이 아니라 입력창 폭에 맞춰 40 → 34 → 31px로 작아지므로, PC 패널과 폰에 같은 규칙이 적용됩니다.

- **다크 모드에서 선택된 상태 필터가 안 보이던 문제**(밝은 바탕에 흰 글씨). 선택 표시에 테마 반전색을 써서 라이트·다크 모두에서 읽힙니다.

## [0.4.2] — 2026-10-06

### 추가

- **권한 모드 선택.** 채팅의 모델 시트에서 Effort 아래에 **Permissions** 줄이 생겼습니다.
  - **Claude Code:** Manual · Accept edits · Plan · Auto · Bypass permissions. 현재 모드는 상태줄에서 읽고, 바꿀 때는 그 모드가 보일 때까지 Shift+Tab을 누릅니다. 이 세션에만 적용됩니다.
  - **Codex:** Ask for approval · Approve for me · Full Access. Codex 자체 `/permissions` 메뉴로 바꾸고, Codex는 이 선택을 기본값으로도 저장합니다.
  - 확인 없이 실행하는 모드(Bypass, Full Access)는 한 번 더 확인합니다. **System › Safety**는 시작 옵션 대신 지금 모드를 보고합니다.
  - 새 모듈 `permission-mode.js`, API `/api/agent-permission`.

## [0.4.1] — 2026-10-04

모든 ANA에 같은 이름 규칙을 씁니다. 폴더가 이름을 정하고, 이름이 tmux 세션을 정합니다.

### 변경

- **폴더 → ANA 이름.** 모든 ANA는 `~/ana/<xxx>-ana`(또는 `/ana/<xxx>-ana`)에 설치하고, 폴더명이 ANA의 이름입니다. `<xxx>`에는 하이픈이 들어가도 됩니다. 이 저장소의 샘플은 `base-ana`이며 `~/ana/base-ana`에 설치합니다. 폴더명이 `-ana`로 끝나지 않으면 `base-ana`로 보고, `ANA_NAME`으로 덮어쓸 수 있습니다.
- **기본 tmux 세션이 `<이름>-claude`입니다**(이전 `ana`). 예: `base-ana-claude`. `TMUX_SESSION`은 그대로 우선하므로 기존 배포는 세션이 바뀌지 않습니다.
- **채팅의 세션 목록에는 이 ANA의 세션만 보입니다:** `<xxx>-ana-<yyy>`, `yyy`는 에이전트 라벨(`claude`, `codex`, 하이픈이 들어간 아무 라벨). 지금 연결된 세션과 기본 세션은 항상 남습니다. `ANA_TMUX_ALL=1`이면 모든 tmux 세션을 보여 줍니다. `/api/config`와 `/api/health`가 `ana`를 알려 줍니다.
- **설치 스크립트.** `install.sh`와 `install-wsl.ps1`은 `~/ana/base-ana`로 clone합니다. `run.sh`와 `check-env.sh`는 폴더에서 세션 이름을 정하고, `run.sh`의 서버 세션은 `srv-<세션>`이라 채팅 목록에 뜨지 않습니다. `<세션>-server`로 떠 있는 기존 서버는 그대로 이어 씁니다.
- `channel-core.js`가 `anaNameOf`, `defaultSession`, `isAnaSession`을 내보냅니다.
- README, `install` 스킬, `ana` 스킬을 새 경로·세션 이름으로 고치고 짧은 "이름 규칙" 절을 넣었습니다.

### 수정

- **에이전트가 실제로 떠 있는데 채팅 상단이 "Not connected"로 굳고, 새로고침해야 풀리던 문제.**
  - **원인:** iPhone 화면이 꺼지거나 탭이 백그라운드로 가면 Safari가 연결을 반쯤 죽은 채로 남길 수 있습니다. 그러면 상태·세션 목록·실시간 스트림 요청이 실패도 응답도 없이 멈췄습니다. 요청에 시간 제한이 없어서 상단 표시와 세션 팝업(기본 안내 문구 "Start an agent in tmux…")이 그대로 굳었습니다.
  - **지금:** 모든 조회에 시간 제한이 있습니다. 화면으로 돌아오면 바로 다시 확인합니다(`visibilitychange`, `pageshow`, `online`). 실시간 스트림이 40초 넘게 조용하면 다시 연결합니다(서버는 15초마다 ping을 보냅니다).
  - 서버에 닿지 못하는 동안은 **Reconnecting…**, 서버가 에이전트가 없다고 할 때만 **Not connected**로 표시합니다.

## [0.4.0] — 2026-10-02

base가 코딩 에이전트와 함께 운영하는 1인 업무 보드가 되었습니다. 화면은 세 영역으로 나뉘고, 채팅은 Claude 앱과 같은 모습입니다. 이미 있는 ANA에도 이 기능들을 가져갈 수 있는 스킬이 함께 들어갑니다.

### 추가

- **세 영역.** 휴대폰은 하단 메뉴, PC는 로고 옆 전환 버튼입니다.
  - **Workspace:** Tasks · Calendar · Notes와 워크스페이스 콤보
  - **Collaborate:** Evolve · Approvals · Requests. 배지는 나를 기다리는 것의 수입니다.
  - **System:** Stats · Relations · Reliability · Safety · Security. 배지는 위험 점검의 수입니다.
- **NodeRel 관계.** 메모·할일·일정을 `SPAWNED`, `SCHEDULED_AS`, `REFERS_TO`로 잇고, `DUE_ON` / `ON` 날짜 관계는 자동으로 만들어집니다.
  - 항목마다 관계 칩이 붙고, 누르면 그 항목으로 이동합니다.
  - **System › Relations**에서 흐름 그래프와 흐름이 끊긴 곳을 보여 줍니다.
  - 새 API: `/api/graph`, `/api/graph/neighbors`, `/api/graph/trace`, `/api/graph/schema`, `/api/link`
  - 진실원천은 그대로 `state.json`이고, `graph.sqlite`는 다시 만들어지는 인덱스입니다.
- **협업.**
  - **진화 제안:** 기능, 데이터, 사용 로그를 근거로 앱이 어떻게 진화하면 좋을지 제안합니다.
  - **승인 요청:** 대기 중인 데이터 변경(diff)과 `approval`, `decision`, `access` 요청
  - **작업 요청:** `action`, `info` 요청
  - 탭마다 "에이전트에게 요청" 버튼이 있습니다. 요청 종류에 `approval`이 새로 생겼습니다.
- **AI 신뢰성 · 안전 · 보안 점검**(`GET /api/trust`). 실제 상태로 계산합니다.
  - **신뢰성:** 에이전트 동작 여부, 구조화된 기록 사용 여부, 도구 실패율, 중단, 요금제 사용량
  - **안전:** 권한 확인을 건너뛰는 실행 옵션, 실제로 실행한 위험 명령
  - **보안:** 바인드 주소, 로그인, CSRF, 토큰 처리, 인증 파일 권한, 메모에 붙여 넣은 비밀값. 비밀값은 값이 아니라 위치만 알립니다.
- **Claude 앱 같은 채팅.**
  - **기록 기반 표시:** 에이전트 자신의 기록(Claude Code 기록, Codex rollout)으로 그립니다(`agent-log.js`). 그래서 말풍선, 마크다운 응답, 접히는 `Ran 3 commands ›` 묶음, 이미지 썸네일이 정확하게 나옵니다.
  - **세션 콤보:** 전체 폭으로 펼쳐지고, 세션마다 대화가 따로 남습니다.
  - **모델 알약:** 실제 모델명을 보여 주고, 누르면 모델·추론 강도 시트가 열립니다. Claude는 `/model`·`/effort`를 보낸 뒤 화면에서 결과를 확인하고, Codex는 Codex 자체 메뉴로 바꿉니다(`codex-settings.js`).
  - **사용량 링:** 5시간·주간. Claude는 로컬 로그인으로 `api/oauth/usage`를 서버에서만 읽고, Codex는 `rate_limits`를 읽습니다.
  - **입력창:** 음성 받아쓰기, 파일 첨부. 떠 있는 입력창에 ↓ 버튼이 있고, iOS 키보드 바로 위에 붙습니다.
- **컨텍스트 칩.** 칩 모드에서 항목을 누르면 다음 메시지에 붙습니다. ✎로 화면에 그리면(빨강·마젠타·파랑) 표시한 캡처가 첨부되고, ⟳는 새 종류의 요소를 칩 대상으로 등록합니다.
- **기존 ANA용 스킬과 업데이트.**
  - 새 스킬: `ana-update`, `chat-window`, `context-chips`, `relations`, `app-shell`, `agent-requests`, `trust-checks`
  - `features.json`에 기능별 앵커가 있습니다. `ana-diff.mjs`가 이를 기준으로 있음/일부/없음, 오래된 모듈, 런타임 차이를 보고하고, 동기화한 커밋을 `.ana-sync.json`에 남깁니다.
  - 플러그인 마켓플레이스: `claude plugin install ana@agent-native-agent`
- `seed.js`: 첫 실행 때 예제 흐름 두 개가 들어갑니다(`ANA_SEED=0`이면 빈 보드로 시작).

### 변경

- Meetings와 Members 탭을 없앴습니다. base는 1인용이고, 로그인은 여전히 게이트웨이 헤더로 할 수 있습니다.
- **Node 24 이상**이 필요합니다(`node:sqlite`).
- README를 세 영역과 스킬 중심으로 다시 쓰고 스크린샷을 새로 넣었습니다(WebP, 합쳐서 약 130KB).

### 수정

- **가짜 질문 카드.** 응답에 "Select model"이나 "Esc to cancel"이 들어 있으면 Claude Code 질문 창으로 오인해 채팅 입력이 막혔습니다. 이제 입력 상자가 보이면 질문 창이 아닌 것으로 보고, 질문 창 표시는 화면 아래 20줄에서 줄 맨 앞에 있을 때만 인정합니다.
- **iOS 끝 당김.** 채팅 끝에서 더 당겨도 채팅창 전체가 밀려 내려가지 않습니다. 키보드가 떠 있을 때만 보이는 영역을 따라가고, 뒤 페이지 스크롤을 막습니다.
- GitHub SSH 키가 없어도 `npm install`이 됩니다(NodeRel을 HTTPS로 받음).
- **전송 상태.** 에이전트가 `[Pasted text]`로 받은 메시지에 "Unconfirmed / Resend"가 뜨던 문제를 고쳤습니다.
- **작은 UI 수정.**
  - 세션 목록에 "You"가 두 번 보이던 문제
  - "New version available" 버튼이 눌리지 않던 문제
  - 세션 팝업이 화면 밖으로 넘치던 문제
  - 처음 열 때 배지 수가 틀리던 문제

## [0.3.0] 이전

`d690eda`까지의 [커밋 기록](https://github.com/tykimos/agent-native-agent/commits/main)을 보세요. 워크스페이스, 칩 모드, install 스킬, 세션별 원장, 구조화된 AskUserQuestion 카드가 들어 있습니다.

[0.8.0]: https://github.com/tykimos/agent-native-agent/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/tykimos/agent-native-agent/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/tykimos/agent-native-agent/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/tykimos/agent-native-agent/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/tykimos/agent-native-agent/compare/v0.4.2...v0.5.0
[0.4.2]: https://github.com/tykimos/agent-native-agent/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/tykimos/agent-native-agent/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/tykimos/agent-native-agent/compare/d690eda...v0.4.0
[0.3.0]: https://github.com/tykimos/agent-native-agent/commits/d690eda
