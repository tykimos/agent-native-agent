# Changelog

All notable changes to ANA. Versions follow the Claude Code plugin version in `.claude-plugin/plugin.json`.
**English** · [한국어](CHANGELOG.ko.md)

To bring an existing ANA up to date with these changes, use the [`ana-update`](skills/ana-update/SKILL.md) skill. It compares that ANA with this repo feature by feature and ports only what you pick.

## [0.29.4] — 2026-12-22

### Fixed

- **A numbered list in the conversation no longer shows up as choices.** After you answered a terminal dialog (for example *Switch model?*), the dialog card could reappear with lines from the agent's last reply as options, such as a sentence about Opus 5.5 right after you picked Opus 5.6. The model itself was switched correctly. ANA now shows choices only while a dialog is really open, and never mixes in text from above it. (`channel-core.js` change — bring it in with `ana-update`.)

## [0.29.3] — 2026-12-22

### Added

- **Dialog choices show progress.** Press an option on a terminal dialog card and that button turns into a progress bar, the other buttons lock, and a step log below shows which keys ANA sent and whether the terminal moved on, closed the dialog, or has not changed yet. No more pressing twice. (Includes a `channel-core.js` change — bring it in with `ana-update`.)

### Changed

- **Opus is Opus 5.6.** Tap the model name in the chat and pick **Opus 5.6** to switch that session. Claude Code itself decides what `opus` means, so a Claude Code that was started before it learned Opus 5.6 still switches to Opus 5.5: update Claude Code, restart the session, then pick Opus 5.6. A session resumed with `--continue` or `--resume` can keep its old model, so pick it once after the restart.

### Fixed

- **The model name follows `/model` right away.** After a switch, the chat kept showing the old model until the next reply; it now reads the result of `/model` itself, whether you switched in the chat or in the terminal.

## [0.29.2] — 2026-12-12

### Fixed

- **Codex model and effort settings work with GPT-6.3 Astra.** On Codex 0.17x the chat's model picker lists **GPT-6.3 Astra** and switches to it, and offers the new **Persistent** effort level (for long-running work). The `/model` menu now shows display names (`GPT-6.3-Astra`, `GPT-6.1 Terra`) and puts Max and Ultra under *More reasoning…*; ANA follows both, and scrolls long model lists. Update Codex to 0.177 or later to get GPT-6.3 Astra.
- **The model chip is right before the first answer.** For Codex sessions it reads the model and effort from Codex's status line (`GPT-6.3-Astra high · …`), instead of an older conversation in the same folder.
- **The Codex model list comes from the installed `codex`** (`codex debug models`), not `~/.codex/models_cache.json`, which several Codex versions on one computer overwrite in turn — an older one could drop GPT-6.3 Astra from the list. (`channel-core.js` also recognizes `persistent` on the status line — bring it in with `ana-update`.)

## [0.29.1] — 2026-12-11

### Fixed

- Chat now verifies the current Codex permission mode after Codex reports a selection request. This prevents a false error after switching to Full Access on Codex CLI 0.177.0, including when the confirmation dialog overlaps chat text.

## [0.29.0] — 2026-12-01

### Added

- **Start a new agent session from the chat.** Open the session picker at the top of the chat (it is empty on a fresh ANA) and press **+ New session**: give it a name, pick **Claude Code** or **Codex**, and press *Create and sign in*. ANA starts tmux session `<ana>-<name>` in this folder, switches the chat to it, and the sign-in continues in the chat — Claude's first-run screens arrive as chat cards; Codex shows a link and a one-time code, and starts in that session once you sign in on any device. The round account button next to the picker is gone. See `docs/multi-account.md`.
- **Codex sessions get their own account too.** Each Codex session can run under its own `CODEX_HOME` (`~/.codex-<ana>-<name>`, your `config.toml` but not your login), the same way Claude sessions use `CLAUDE_CONFIG_DIR`. ANA reads each session's folder for its conversation and account. Sign-in uses Codex's device code (`codex login --device-auth`); the login process stops with the server.

### Changed

- **The dashboard follows the AIFactory/Assiworks design system** ([aifactory-team/design-system](https://github.com/aifactory-team/design-system)) with **navy** (`#1E3A8A`) as the key color instead of its purple: zinc grays, 6–20 px corners (8 px on text buttons), 600/700 weights, 14 px body text, Pretendard loaded from a CDN (system font offline). The session picker, the new-session form, the sign-in card and the dialog cards take the same shapes. Navy is the default accent; the seasonal palette is now the **Seasons** choice in Settings › Accent color (those who had picked *Auto* keep it).

### Fixed

- **Claude sign-in shows in the chat again** on Claude Code 2.1.3xx, whose login screen uses a short link and a "Paste code here if prompted" box. (`channel-core.js` — bring it in with `ana-update`.)
- Some session-picker rules used an undefined `--accent` color: the manual *Connect* button had no background and hover borders did nothing.

## [0.28.1] — 2026-11-29

### Fixed

- **Chat reaches the newest Codex again.** Codex 0.17x now draws its input line with `»` instead of `›`, and its status line can show the effort as `default`. The runtime did not recognize either, so every chat message to Codex was refused as "input line is not ready". Old dialog text still visible above the input line was also read as an open dialog. Now `»` counts like `›` everywhere (input line, menus, dialogs), `default`/`auto` count as effort levels, and a Codex input line at the bottom of the screen means no dialog is open. (`channel-core.js` — bring it in with `ana-update`.)

## [0.28.0] — 2026-11-25

### Added

- **A Claude account per session.** A round button right of the session picker at the top of the chat shows which Claude Code account that session runs on (the first letter of its email; orange = not the default account, dashed = not signed in). Press it to see the accounts on this computer and pick one — Claude in that session restarts under it, with its own sign-in, usage limits and history. *Sign in with another account* takes a short name, creates `~/.claude-<name>` (your `settings.json`, not your login) and the chat shows Claude's sign-in. ANA now reads each session's config folder (process → tmux session → `~/.claude`) for its conversation, limits and login. This was ANA Pro; it is public now. See `docs/multi-account.md`.
- **Work ontology you can read, export and check.** `work-ontology.js` can now declare each kind's fields (type, allowed values, many, who sees it), relations that allow one or many and their standard parents (PROV-O, Dublin Core, DCAT, EARL), rules (SHACL), a version, and a Description. Knowledge › Ontology shows the Description with numbered references that open the entry (a reference that no longer exists is struck through), Classes with their fields, a relation diagram and table, and Rules with kept / broken / could-not-check counts from an optional `work-rules.js`. *Download .ttl* and *View in OntoAir* export OWL 2 + SHACL. Large knowledge is sent gzipped, with a progress bar and a log. New skill: `skills/ontology`. Also moved out of the Pro list.
- **The address carries the screen.** `#/prd`, `#/work`, `#/knowledge/graph`, `#/requests/wait` … open that tab and sub-tab directly; the address follows as you switch, so it can be bookmarked or shared.
- **The agent fills in the ontology lightly.** When it builds the first Work screen it adds what it already knows (descriptions, fields, a version, a short Description) without asking about the ontology, and keeps it current when the work changes.

### Changed

- **Relation codes are lowerCamelCase** (`dueOn`, not `DUE_ON`), the OWL convention. Old codes are still read, and links are rewritten in the new form on the next save — nothing is dropped.

### Fixed

- **Screen capture no longer stalls on videos.** On iPhone the capture waited for videos that don't load before playback, sat at "Reading N nodes" for 40 s and sent only the pen marks. Videos are now drawn from their current frame (or poster).
- **The model chip names Fable 5.2** (it said 5.1).

## [0.27.13] — 2026-11-25

### Fixed

- **A table in Codex's answer no longer hides its input line.** When Codex's last answer drew a table, its horizontal rules looked like the borders of Claude Code's input box, so the runtime looked for a `❯` prompt between them, found none, and still refused chat with "Agent input line is not ready". The Codex input line is now checked first. (`channel-core.js` — bring it in with `ana-update`.)

## [0.27.12] — 2026-11-25

### Fixed

- **Chat reaches Codex 0.17x again.** Newer Codex draws one more line under its status line (`← for agents · ? for shortcuts`) and has new effort levels (`max`, `ultra`). The runtime read the bottom line as the status line, so it never saw Codex's input line as ready and every chat message was refused with "Agent input line is not ready". The hint line is now skipped and the new effort levels are recognized. (`channel-core.js` — bring it in with `ana-update`.)

## [0.27.11] — 2026-11-21

### Fixed

- **The model chip shows the version from the start.** Right after `/clear`, or in any new session before the first reply, the chip under the chat box showed just "Opus". There is no reply yet to read the model from, so it fell back to the setting (`"model": "opus"`), which has no version. Now the short names map to the same versions the model picker lists (Opus 5.5, Fable 5.1, Sonnet 5, Haiku 4.5). (`agent-log.js`)

## [0.27.10] — 2026-11-21

### Fixed

- **Questions with previews show cleanly in the chat.** When Claude asks a question whose options carry a preview (a diagram, a table, a code diff), the terminal draws the options on the left and the focused option's preview box on the right of the same lines. The chat read those lines whole, so the preview's code ran into the question and the option descriptions, and the last option turned into a text box. Now the preview box is cut off by column (Korean width-aware) and shown as its own code block under the option it belongs to; the other options get a **Preview** link that moves the terminal's cursor there to show theirs. A question drawn as a bordered block over several lines is joined into one, and the unnumbered *Chat about this* row is recognized. Number keys only move the cursor in this kind of question, so picking an option now moves to it and presses Enter. (`channel-core.js` — bring it in with `ana-update`.)

## [0.27.9] — 2026-11-20

### Docs

- **Codespaces: keep it awake longer.** [docs/codespaces.md](docs/codespaces.md) now explains why ANA disconnects after 30 idle minutes and how to raise the idle timeout up to 4 hours — the account's *Default idle timeout* setting (for codespaces created after the change) or `gh codespace create --idle-timeout 3h`.

## [0.27.8] — 2026-11-20

### Fixed

- **Slash commands work when several people share an ANA.** With sign-in on, the runtime puts the sender in front of every message (`[name·email] …`), so `/clear` reached the agent as `[jhlee·…] /clear` — no longer a command, just text, and the agent answered that it could not run it. Messages that start with `/` now go to the terminal as they are; the sender is still recorded in the usage log. (`channel-core.js` — bring it in with `ana-update`.)

## [0.27.7] — 2026-11-19

### Added

- **Download files right from the chat.** When the agent hands you a file — a zip, a PDF, a spreadsheet — as a markdown link `[what it is](/absolute/path)` or `[name](/uploads/<file>)`, it now shows as a download button instead of plain text. Clicking saves it under its own name (Korean names too). Only files inside the ANA's folder, its Claude scratchpad or the uploads folder are served; anything else is refused. `CLAUDE.md` tells the agent to offer files this way.

## [0.27.6] — 2026-11-19

### Fixed

- **Typing is never locked by "Loading…".** While you were typing, a conversation that grew by more than 4 MB at once (a big tool output, screenshots) made the server re-read it in the background, and the chat switched to the loading state — the input, the send button and the attach button were disabled, and what you had typed was stuck. Now only switching sessions locks the composer. Reading the log shows its card (*Catching up on new messages* when the conversation is already on screen) while you keep typing and sending; messages go to the terminal regardless. The server also reads growth of an already-open log at once up to 32 MB, so the catch-up rarely appears.

## [0.27.5] — 2026-11-19

### Fixed

- **The chat no longer stays on "Loading…" until you reload.** One error while reading the conversation log (a malformed answer, a message the page could not draw) ended the log reader for good, so the loading state never cleared; a reload started it again. The reader now always schedules its next read, restarts itself after 12–15 s of silence, and records what went wrong.
- **Loading shows a detailed log.** The loading card stays in view at the top of the chat and keeps a line for every step — the server reading the log (*2.9 MB / 7.6 MB*), each answer with its time, timeouts, session changes, errors. *Details* opens by itself after 8 s, and after 20 s the card offers *Try again*, *Reload page* and *Hide*. The same lines go to the browser console as `[chat-load]`.

## [0.27.4] — 2026-11-17

### Fixed

- **Codex sends go out at once** (runtime `channel-core.js`). The readiness check only knew Claude Code's boxed input line, so a Codex session never counted as ready and every message waited the full 5-second gate before it was typed in. The check now recognizes the Codex composer — the `›` line right above the `<model> <effort> · <folder>` status line — and tells it apart from Codex menus, the model picker and the command popup. Measured: 0.24 s instead of ~5 s per send; `health.ready` is true for Codex. (Test R11.)
- **A drawn capture says where it is and never hangs silently.** A stage that lasts 3 s or more shows its elapsed time in the chip (*Rendering · 12s*); a stage that lasts 40 s is cut off with *Screen capture stuck at "…" for 40 s — sent the marks only*, and each stage's time goes to the browser console (`[capture] Rendering 61 ms`). An ANA still on a capture that only said *Capturing…* is on code before 0.25.0 — bring in the context-chips feature with ana-update.

## [0.27.3] — 2026-11-17

### Fixed

- **Codex sessions in the chat.** The `/` menu now lists Codex's commands (`/model`, `/status`, `/usage`, `/permissions`, `/new`, `/resume`, `/compact`, `/review`…) when the session is Codex; command results no longer include Codex's prompt line and status line; and a message that waited on a Codex menu is resent when the menu closes — Codex draws no box around its input line, so the server never reported it *ready* and the wait never ended. Checked against a live Codex session: messages and replies, `/status` as a result box, `/model` as a dialog card, sending during that menu, and the busy indicator all work.

## [0.27.2] — 2026-11-17

### Fixed

- **Sending while the terminal is waiting on something no longer fails with "Agent input line is not ready".** When the agent has a question open (AskUserQuestion), a message you type now goes through the question's *Chat about this* first and then reaches the agent (a question with only *Type something* gets your text as the answer). When a menu is open (`/model`, startup), the bubble says *Terminal is busy with a dialog — will send when it is free*, the terminal card shows what is on screen with its keys, and the message is sent by itself the moment the input line is free (up to 3 minutes). Before, the send failed at once and only *Resend* was offered.

## [0.27.1] — 2026-11-17

### Fixed

- **A drawn screenshot shows a scrolled iframe where you scrolled it.** The capture library pastes the whole framed document in place of the frame, so a Work screen with an iframe (an embedded viewer, a form) came out at the frame's top, under your pen marks. Each visible same-origin iframe is now captured on its own at its scroll position and drawn into its place (border kept); cross-origin frames stay as a blank box. Inner scrolling boxes (`overflow: auto`) were already right since 0.25.0.

## [0.27.0] — 2026-11-17

### Added

- **Claude Code's slash commands work from the chat.** Type `/` and the commands come up (`/btw`, `/help`, `/status`, `/model`, `/effort`, `/cost`, `/usage`, `/compact`, `/clear`, `/login`…); pick one with ↑↓ and Tab, or type any command and send it like a message — Claude Code runs it. The result comes back into the chat: an answer screen (`/btw`, `/help`) as a terminal box with *Close*, a printed line (`/effort high` → *Set effort level to high*) as text, and a menu (`/login`, `/model`) as the usual dialog card. A command's bubble is confirmed on delivery (commands leave no transcript echo, so it no longer turns *Unconfirmed*), and sending a normal message while an answer screen is still open closes it first — before, that message hung on *Sending…*.

## [0.26.2] — 2026-11-17

### Changed

- **Empty sections say where the items are.** In Requests, Evolve and Update, an empty *Waiting* / *In progress* / *Done* section now says what the other sections hold — *Nothing waiting — 1 in progress, 2 done. Press [Ask the agent] for proposals* — instead of *No proposals* while one was being built next door.

## [0.26.1] — 2026-11-17

### Changed

- **What you asked the agent shows in the chat right away.** *Ask the agent* (Requests, Evolve, PRD, Knowledge), *Build the first screen from the PRD*, *Do it* on a proposal, answering a request and *Bring in* an update only turned the button into *Asking…* while the instruction went to the agent's terminal. Now each one appears in the chat at once as a card — tag, one line saying what was asked, *Show instruction* for the full text, *Open* for its tab — with the same *Sending… → Delivered ✓* badge as a typed message; when the agent's log echoes it, the card is replaced by the real entry. `[Work]` instructions get a card too.

## [0.26.0] — 2026-11-17

### Changed — breaking for ANAs that used the base's notes, tasks and events

- **The base declares no kind of work.** `work-ontology.js` ships empty, `work-graph.json` starts as `{version, links: []}`, and Knowledge › Ontology and Graph start empty — an ANA with no Work screen has nothing in its graph. Before, the base declared Note, Task, Event and Day (`SPAWNED`, `SCHEDULED_AS`, `REFERS_TO`, `DUE_ON`, `ON`) and kept notes, tasks and events that no screen showed, so Work said *empty* while Knowledge counted ten nodes.
- **Removed routes:** `POST /api/note`, `/api/todo`, `/api/todo-remove`, `/api/done`, `/api/event`, `/api/examples`. The `from` shortcut that linked a new task or event to its source is gone — use `POST /api/link`.
- **Data changes work on any declared kind.** `diff = {add:[{list:'quotes', …fields}], update:[{id, …}], remove:[id | {id}]}` — `list` names that kind's array in `work-graph.json` (declared in `work-ontology.js`); `update` and `remove` find the item by id across all arrays. Fields are any key (`[A-Za-z_][\w-]*`) with a boolean, a finite number, a string (≤ 20 000 chars) or an array of those (≤ 100); nested objects are dropped. A diff that names an undeclared kind is refused with *unknown list "quotes" — declare its kind in work-ontology.js*: `/api/agent` and `/api/apply` answer 400, and on approval the card shows the reason with *Try again*.
- **`/api/stats` → `graph.gaps` is generic:** for every declared relation, the items of its source kind that have none of it (`{ DUE_ON: [{id, title}…], … }`) instead of the fixed `notesUnused` / `tasksNoDue` / `tasksUnscheduled`; `all.work` / `mine.work` count items per declared array instead of `todos` / `events` / `notes`.
- **Tests can declare their own kinds:** `ANA_WORK_ONTOLOGY=<file>` points the server at another ontology module (the test suite uses one that declares Note, Task and Event).
- **Porting note (ana-update):** an ANA that still uses notes, tasks and events keeps its own `work-ontology.js` declarations and routes — do not port this part. Agents sending `diff.add` must now include `list`.

## [0.25.1] — 2026-11-17

### Fixed

- **Phone top bar no longer wraps when Chip mode is on.** With a long tab name (Knowledge) the avatar fell onto a second row; the tab name now shrinks with an ellipsis and, below 430 px, the Chip switch shows only its knob while ✎ and ⟳ are visible.
- **Knowledge › Graph is readable on a phone.** The picture was drawn 760 px wide and scaled down, so labels were 5 px tall. It is now drawn at the width of its box (and redrawn when the box changes — rotating, resizing, or opening the Graph section).
- **The chat button no longer sits behind the drawing toolbar on a phone.** It hides while you draw.
- **The badge next to the logo is now after the menu arrow, with a tooltip** (*Waiting for you — Requests 2 · Evolve 1*). Next to the tab name it read as that tab's count.
- **Esc closes one layer at a time.** With the session popover open in the chat, Esc closed the popover and the chat together; now only the popover.
- **Bigger tap targets on phones:** the *Open the PRD* link in the empty Work screen and the ✕ in the Graph's Links list.
- **The PRD's version line is not cut off on a phone** — it takes its own line above the buttons.
- **System › Kept alive by** said *launchd* for any process whose parent is pid 1 (a `nohup` server after its terminal closed, too). It now checks `launchctl list` for the server's pid.
- **"Changes applied" reads in words** — *1 added, 2 changed* — instead of `(+1 ~2 -0, v6)`.
- **The profile menu hides *Log out* in single-user mode** instead of showing it disabled.

## [0.25.0] — 2026-11-15

### Changed

- **Screen capture (✎ Add to chat) is fast, and shows its steps.** Capturing a long page took tens of seconds on a phone — the library cloned every element of the page, including thousands above and below the part you could see, and then re-drew the result once per embedded image. Now the capture is planned first: only what is visible is cloned (elements above keep their height as empty boxes so positions hold; elements below are dropped), only the style properties that affect appearance are copied, image loads time out at 8 s, and the re-draw loop is capped at three. A 15,000-element list went from ~50 s to ~1 s. The attachment chip now walks through the stages with a percentage: *Loading tool → Reading N nodes → Fetching images c/n → Rendering → Marking → Compressing → Uploading*.

### Fixed

- **A capture of a scrolled list showed the top of the list, not what you marked.** The library's scroll restore was off by default; it is on now, so the picture matches the pen marks.

## [0.24.3] — 2026-11-15

### Changed

- **The morning background is no longer apricot.** In light mode the page's background shifts slightly with the time of day; the morning tint (`#FFF8F1`) read as a peach colour rather than a neutral page. Morning is now a faint warm grey (`#F5F4F1`) and evening a faint cool grey (`#F3F3F6`); day stays as it was.

## [0.24.2] — 2026-11-14

### Fixed

- **The chat no longer gets stuck on "Loading…".** When a conversation you were already watching grew by more than 4 MB at once (a long tool output, or the phone waking after a while), the server re-read it in the background and the page showed the loading state — but never cleared it, because only a fresh session cleared it. Now the loading card closes whenever the log comes back, fresh or not. Before, only a reload fixed it.

## [0.24.1] — 2026-11-12

### Changed

- **No bottom menu on phones.** Phones use the same ANA logo menu as the desktop, with the sub-tabs as a second row of the top bar. The chat button sits back at the bottom right corner.

## [0.24.0] — 2026-11-12

### Added

- **System in the ANA logo menu, with restart.** It shows this ANA's name, version, how long it has been running, port, Node, the computer, what keeps the server alive, and the agent session.
  - *Restart the server* asks first, then starts the server again. Under launchd or systemd the server exits and the supervisor brings it back; without one, it leaves a detached copy that starts a second later (`.ana/server.log`). The page waits for the new server and reloads.
  - *Restart the agent* asks first, then runs the agent's tmux pane again with its original command (`tmux respawn-pane -k`); an agent started with `--continue` keeps its conversation.
  - `GET /api/system`, `POST /api/system/restart {what: 'server'|'agent'}`; both restarts are written to the audit log.

### Porting

- Take `supervisor` / `restartServer` and the two `/api/system` routes from `dashboard-api.js`, and the System menu entry, `#systemView`, `refreshSystem` and `TABS`/`REFRESH_TAB` changes from `dashboard.html`.

## [0.23.1] — 2026-11-12

### Changed

- **Sub-tabs moved up into the top bar,** next to the ANA logo menu: Current · History, Ontology · Graph · Documents, Waiting · In progress · Done, and a Work screen's sub-tabs. On phones they are a second row under the top bar. The rows inside each tab are hidden; `<nav class="subtabs" data-sub="…">` still declares them.

## [0.23.0] — 2026-11-12

### Changed

- **The tabs moved into a menu under the ANA logo.** Click the logo to open PRD · Work · Knowledge · Requests · Evolve · Update as a dropdown; choosing one, clicking outside or Esc closes it, and ↑/↓ move through it. Next to the logo you see the tab you are on and one badge with everything waiting (Requests + Evolve + Update). The top bar keeps only the logo, Chip and your profile. Phones keep the bottom menu as well.

### Porting

- Take the `#brandBtn` / `#tabMenu` markup, the `.topnav-brand` and `.tabstrip` styles, `openTabMenu` / `revealTab` and `setBadge` from `dashboard.html`.

## [0.22.0] — 2026-11-06

### Changed

- **NodeRel is back, and the graph is one graph — not work and knowledge.** `graph-index.js` builds one graph from `work-graph.json`, `knowledge.json` and the documents and indexes it with NodeRel again (`@tykimos/noderel`, `.ana/graph-index.sqlite`, rebuilt when a source changes). Nodes and links no longer carry a layer; `/api/graph/trace`, `neighbors`, `schema` and `/api/stats` run on NodeRel over everything.
- **Knowledge › Ontology is one list of kinds and one list of relations.** Each shows its count and where it is declared (`work-graph.json → notes`, `knowledge.json`, computed from dates). Only kinds and relations from `knowledge.json` have ✕.
- **Knowledge › Graph draws one graph.** Every item, thing and document in one force layout, coloured by kind, with one style of link. The *All · Work · Knowledge* filter and the two-column layout are gone. *Links* lists the links people and the agent made — facts and work links — and ✕ removes either.
- `GET /api/knowledge` returns `graph` (kinds, relations, nodes, edges) in place of `work`. `GET /api/graph/schema` gives one list of node kinds and one vocabulary, with `editWith` for each link type and the shape NodeRel observed.

### Porting

- Take `graph-index.js`, the Knowledge markup and `renderKnowledge` / `kGraphSvg` from `dashboard.html`, the `/api/knowledge` GET and `createGraph({…, dataFileOf})` in `dashboard-api.js`, and put `@tykimos/noderel` back in `package.json`. `work-ontology.js` is unchanged from 0.21.0.

## [0.21.0] — 2026-11-06

### Changed

- **Knowledge shows your work and what it is about in one view.** *Ontology* lists *Work kinds* and *Work links* (what the app stores, from `work-ontology.js`, with counts) above *Knowledge kinds* and *Knowledge relations*. *Graph* draws work items (squares) and things (circles) together: links between work items, facts between things, and dashed lines where a thing is mentioned in a work item or document. Work items sit on the left and things on the right, and an *All · Work · Knowledge* filter shows one layer at a time.
- **One graph for work and knowledge, without NodeRel.** `graph-index.js` now builds the graph in memory from `work-graph.json`, `knowledge.json` and the documents each time it is read. There is no SQLite index and no dependency (`@tykimos/noderel` is removed; the old `graph-index.sqlite` is deleted on start). `/api/graph/trace`, `neighbors` and `schema` now cross both layers: things are `kg:<id>`, `MENTIONED_IN` joins a thing to the work items and documents in its `items`, and a fact may end at a work item.
- **New kinds of work join the graph.** When the agent builds a new kind of work (quotes, leads…), it keeps the items in `work-graph.json` as one array per kind and declares the kind in `work-ontology.js` (`list`, `title`, and a `derived` relation for a field that points at another item, e.g. `Quote.lead` → `QUOTE_FOR`). CLAUDE.md, AGENTS.md and *Build the first screen* say so. Edits to `work-ontology.js` are picked up without a restart. Older declarations without `list` still work.
- `GET /api/knowledge` also returns `work`: the work kinds, links, items and their links.

### Porting

- Replace `graph-index.js` and `work-ontology.js` (keep your own kinds — add `list` and `title` to each), take `renderKnowledge` / `kGraphSvg` / `#kFilter` and the Knowledge markup from `dashboard.html`, and remove `@tykimos/noderel` from `package.json`. ANA Pro keeps NodeRel.

## [0.20.2] — 2026-11-05

### Changed

- **An empty Work tab says what to do next, depending on the PRD.** With no PRD yet it says Work is built from the PRD and has one button, *Go to the PRD* — the same start is no longer offered in two places. With a PRD it offers *Build the first screen from the PRD*, *Sketch a screen* and *Open the PRD*; *Talk to ANA* is gone from Work.
- **New README screenshots, light and dark.** The README picks the one that matches the reader's theme.

## [0.20.1] — 2026-11-05

### Fixed

- **Pictures the agent makes show in the chat.** When the agent writes `![…](/absolute/path.png)` for a file in its folder or its scratchpad (a screenshot, a captcha), the chat now shows the picture instead of the raw text. `GET /api/agentfile?target=…&path=…` serves only png/jpg/gif/webp files that really are inside the pane's working folder or its Claude scratchpad (symlinks out are refused). `CLAUDE.md` / `AGENTS.md` tell the agent how to show a picture.
- **PRD › History cards.** Each earlier version is a proper card: what changed as its title, version · time · who below, and a real *Restore* button.
- **Done lists look the same everywhere.** Requests, Evolve and Update now share one status tag (✓ Done, ✗ Failed, Not now / Ignored / Skipped) and give every card button a button look (Reopen, Restore, Try again were bare text). On a phone the number and time move under the title so long titles keep their width, and Update's kind tag has a color.

## [0.20.0] — 2026-11-04

### Added

- **Sketch: write and arrange in place.** Double-click anywhere on the sketch to write text right there (Enter adds it, Shift+Enter breaks the line, Esc cancels); double-click a text to change it. Texts and boxes can be picked — a text anywhere on it, a box by its edge so you can still draw inside — then dragged to move, resized from a corner handle (or the mouse wheel on text), recolored with the color buttons and removed with Delete. Undo steps back through moves, resizes and edits too. The Text tool uses the same in-place box instead of a browser prompt, and a plain click with the Box tool no longer leaves an empty box.

## [0.19.1] — 2026-11-04

### Fixed

- **The model chip shows the selected model from the start.** Before Claude Code's first reply there is no model in its log, so the chip under the chat box showed the process name — the Claude Code version (2.1.261). It now shows the model that will be used: the `--model` start option, then `.claude/settings.local.json`, `.claude/settings.json` and `~/.claude/settings.json`. After the first reply it follows the log as before.

## [0.19.0] — 2026-11-02

### Added

- **Knowledge › Documents.** A third sub-tab where people add the files the work runs on — specs, price lists, manuals, notes (button or drag and drop, up to 25 MB each). They are kept in `.ana/documents`. Knowledge's *Ask the agent* reads them, and facts and things can point back to a document (a *Doc* chip that opens the file). Images, PDF and text open in the browser; anything else (HTML, SVG…) always downloads. API: `GET /api/documents`, `POST /api/documents {name, type, data, note?}` or `{action:'remove', id}`, `GET /api/documents/<id>/file`.

## [0.18.3] — 2026-11-01

### Fixed

- **Newer Claude Code (2.1.3xx) is recognized again.** tmux now shows its process as a version number (`2.1.316`) instead of `claude`, so ANA stopped treating the session as Claude Code: the chat fell back to the raw screen, and the model pill, model sheet, permission mode and usage rings disappeared. ANA now accepts `claude`, `claude.exe` or a version number (unless the pane was started with another agent), and the agent label says *Claude Code*.

## [0.18.2] — 2026-11-01

### Changed

- **What a PRD is, in plain words.** The start card explains it — a one-page description of the product: what it is for, who uses it, what it does; ANA builds the screens from it — with an example (*Studio sales*). Talk to ANA's first message does the same in one or two sentences before asking "What product do you want to make?".

## [0.18.1] — 2026-11-01

### Changed

- **Talk to ANA starts the PRD conversation.** The start card says it is *Step 1 · Shape the PRD together*. Pressing it sends the agent a `[PRD]` instruction right away, so ANA speaks first — "What product do you want to make?" (in Korean when the browser is Korean) — and leads with one short question at a time, offering options when you are unsure. It shows a summary and builds nothing until you agree to a first version. With a PRD already there, it says what the PRD says now and asks what to change.

## [0.18.0] — 2026-11-01

### Changed

- **Start by talking, not with a form.** A new ANA has **no PRD**. It opens on the PRD tab with *What should this ANA do?*, three example starts and *Talk to ANA*; on a wide screen the chat opens and the input says *Tell ANA what this ANA should do*. The agent asks only what it still needs, then in the same turn writes the PRD (sections of `prd-template.md`) and builds the first Work screen (`CLAUDE.md` / `AGENTS.md`). The sample PRD of 0.17.0 is gone.
- The Work tab says to talk to ANA; *Build from the PRD as it is* stays as a shortcut.

### Added

- **Sketch a screen.** A blank pad on the PRD and Work tabs — pen, box, text, eraser, three colors, undo. *Send to ANA* attaches the drawing to the chat as a PNG; the agent builds from it and keeps it in the PRD under *Sketches*. Pictures from `/uploads/` now show inside the PRD.

## [0.17.0] — 2026-11-01

### Changed

- **A new ANA starts empty, from its PRD.** It opens on the **PRD** tab with a sample to change: edit it, or tell the agent in chat what this ANA is for and it updates the PRD (`CLAUDE.md` / `AGENTS.md` tell the agent to). *Ask the agent* on the PRD asks a few questions when the PRD is still the sample.
- **Work is empty** — no Tasks · Calendar · Notes and no example data. *Build Work from the PRD* has the agent build the Work screens from the PRD's *Work* section, then update the PRD's *What is here now*.
- Requests, Evolve and Knowledge read the PRD along with the work.

### Removed

- The Tasks · Calendar · Notes screens and the first-run examples (`seed.js`). The data API (`/api/state`, diffs, links) stays for the screens the agent builds.

## [0.16.0] — 2026-11-01

### Added

- **Knowledge tab (Ontology · Graph).** What your work is about: the kinds of things and how they relate (*Ontology*), and the actual things and the facts between them, each tied to the notes, tasks and events it came from (*Graph*). It starts empty. *Ask the agent* has it read your work and add to both; things whose kind or relation is not in the ontology yet are kept and marked *new*. Remove what is wrong with ✕ (removing a thing removes its facts). API: `GET /api/knowledge`, `POST /api/knowledge {classes?, relations?, entities?, facts?}` or `{action:'remove', kind, id}`.

### Changed

- **Tab order: PRD · Work · Knowledge · Requests · Evolve · Update.** The app still opens on Work. The phone's bottom menu has the same six.

## [0.15.0] — 2026-10-31

**Two editions — this one is the simple Agent-Native Agent.** The full version continues as **ANA Pro** (commercial; see [COMMERCIAL.md](COMMERCIAL.md)). This repository keeps what one person needs to run their work with a coding agent, in one workspace and five tabs: **Work** · **Requests** · **Evolve** · **PRD** · **Update**.

### Removed (now in ANA Pro)

- The knowledge layer: analysis, the knowledge graph, the ontology editor with rules, OntoAir / OWL export, sub-kinds on work items.
- The Graph view (work graph and knowledge graph).
- The System scope: admin and member roles, the admin inbox, Roadmap and requirements, Health (trustworthiness, safety, security, tests, usage).
- Several workspaces (the ANA uses one), the Files tab, a Claude account per tmux session, the offline edition.
- Evolve insights; *Ask the admin* and *Request a feature*.

Data from earlier versions stays where it is; files only the removed features use are left untouched.

### Added

- **PRD tab (Current · History):** what this ANA is and does — purpose, users, features, screens, data, what the agent does. *Ask the agent* has it write or update the PRD from the code and data; *Edit* lets you change it. Every save is a new version (by the agent or by you, with a note), and earlier versions can be viewed and restored. Evolve and Update tell the agent to update the PRD when what the app does changes. API: `GET /api/prd`, `POST /api/prd {md, note, source}` or `{action:'restore', v}`.

### Changed

- **Five tabs.** **Work** has a sub-tab per kind of work (base: Tasks · Calendar · Notes). **Requests** (data changes, approvals, decisions, access, things only you can do, missing information), **Evolve** and **Update** each split into *Waiting · In progress · Done*. On phones the same five are the bottom menu.
- **Evolve is one list.** Proposals cover both what to do with the work now and how ANA should change, at three horizons (tidy · improve · reimagine), with what was seen, what changes for people and outside examples.
- **Update is a tab of its own:** *Check for updates* compares this ANA with the latest agent-native-agent feature by feature; *Bring it in* has the agent port one.
- **Every Inbox card speaks plainly.** Each item answers the same questions in the words of the work: **What's going on** (`why`), **What is asked** (`ask`), **What it changes** (`effect`) and **If not** (`ifNot`). Agents are asked for these fields in every [Approvals], [Requests] and [Evolve] instruction and on `POST /api/agent`.
- **Data changes read like sentences:** *Change "Book the venue": mark as done*, *Add task "Call Acme", due 2026-10-30* — no raw data.

### Fixed

- Changing the profile photo works again (the upload helper had gone missing).

## [0.14.0] — 2026-10-28

### Added

- **A different Claude account per tmux session.** Start a session with `tmux new -e CLAUDE_CONFIG_DIR=~/.claude-alice …` and sign in there. ANA then follows that account for the session.
  - The chat shows the conversation from that account's folder.
  - The usage rings show that account's 5-hour and weekly limits. Today's tokens, login expiry and the login-file check follow it too.
  - ANA finds the folder per session: process environment → tmux session environment → `~/.claude`. On macOS it reads the login from the keychain with Claude Code's own naming (`Claude Code-credentials-<sha256(folder)[0:8]>`).
  - Guide: [docs/multi-account.md](docs/multi-account.md). A local `claudeConfigDirOf` patch made for this is no longer needed.

## [0.13.0] — 2026-10-27

### Changed

- **Evolve speaks the language of the work.** It starts with **insights** — what is actually happening, with names, tasks and dates ("the workshop day has passed but its prep is still open", "Acme is still waiting for the revised quote") — each with the items it is about and what needs deciding. Then come the **proposals that follow from them**: what to do now, and features named by what people get.
  - Ontology, graph and API words are kept for a folded *How it would work*.
  - Insight cards sit above the proposals. Proposal cards read *From insight · Seen · Changes · Seen elsewhere · How it would work*.
  - API: `insights[]` on `POST /api/evolve`, plus `outcome`, `how` and `insight` on proposals. `POST /api/insight-act` dismisses an insight.
- **The analysis card says what was learned** as sentences ("Acme client of Our team") before any counts.
- **New ontology words become one tidy-up request** per analysis ("Tidy up the ontology: 5 new words from analysis #3", `ontology.add-many`) instead of one admin request per word.

## [0.12.0] — 2026-10-27

### Changed

- **A domain is work + knowledge.** The Work layer is now described as *what the work process needs to run* (the items it handles and how they flow — designed, exact, a gate), and the Knowledge layer as *what accumulates from doing the work* (emerging, open, a lens). The docs open with this, and the ontology page, the analysis instruction and the README follow it.

- **Evolve is no longer boxed in.** Both Evolve instructions now read the work *and* the knowledge, search the web for how others in the domain work, and propose at three horizons: **tidy** (fix what is off), **improve** (a better process), **reimagine** (a new way of working the knowledge suggests) — at least one of each. The workspace one no longer says "only existing features"; bigger ideas become system proposals.
  - Proposals carry `horizon`, `because` (what was seen here) and `sources` (outside examples, http(s) links only, never invented). Cards show them as a horizon tag, *Because* and *Seen elsewhere*; starting a proposal passes them to the agent, and escalation keeps them.

## [0.11.0] — 2026-10-27

### Changed

- **Names match the concepts.** Files, code and docs use the same words as the model.

| Concept | Before | Now |
|---|---|---|
| Work ontology | `work-schema.js` | `work-ontology.js` |
| Knowledge ontology | `.ana/ontology.json` | `.ana/knowledge-ontology.json` |
| Work graph | `state.json` | `work-graph.json` |
| Knowledge graph | `kg.json` | `knowledge-graph.json` |
| NodeRel index | `graph.js`, `graph.sqlite` | `graph-index.js`, `graph-index.sqlite` |
| Graph menu | `relationsView` + `linksView` | `graphView` (`work` · `knowledge`) |
| Work graph drawing | `renderRelations`, `drawRelGraph` | `renderWorkGraph`, `drawWorkGraph` |
| Docs, skill | `docs/relations.md`, `skills/relations` | `docs/work-and-knowledge.md`, `skills/work-and-knowledge` |
| Feature ids | `relations`, `relations-analysis`, `system-ontology` | `work-graph`, `knowledge-analysis`, `ontology` |

- **Menus follow the model: scope = menu, layer = tab.**
  - **Workspace › Graph** has *Work · Knowledge*: the Work graph (formerly Work › Links) and the knowledge graph with *Analyze* (formerly the Knowledge menu).
  - **Work** is back to Tasks · Calendar · Notes.
  - **System › Ontology** has *Work · Knowledge*, each with a *Classes · Relations · Rules* switch. *+ Add* shows only on Knowledge.
  - *Ontology* on each Graph tab opens that layer's ontology (admin: System › Ontology; members: read-only). A Knowledge class under a Work class shows as *kind of Task*.
- **Existing data moves by itself.** On start, the server renames the old files in every workspace and keeps a copy of each as `<old name>.pre-0.11`. It removes the old `graph.sqlite` (a cache, rebuilt). A `DATA_FILE` or `ONTOLOGY_FILE` you set yourself is used as is. A remembered tab `relations`, `knowledge` or `links` opens Graph.
- **API paths stay** (`/api/state`, `/api/kg`, `/api/graph`, `/api/ontology`), because agents and other ANAs rely on them.
- **ana-update knows the old names.** In `features.json`, anchors and copied modules may list alternatives (`graph-index.js || graph.js`) and features keep their old id in `formerly`, so an ANA that still uses the old names is not reported as missing features.

## [0.10.0] — 2026-10-27

**Work and Knowledge.** ANA is now described, stored and shown as two layers. Each layer is an ontology (the kinds) and a graph (the actual things). See [docs/relations.md](docs/work-and-knowledge.md).

| | Work layer | Knowledge layer |
|---|---|---|
| The actual things | work items (notes, tasks, events) and the links between them | entities and facts found in the work |
| Ontology (System) — classes, relations, rules | **Work ontology**: `work-schema.js`, from the code | **Knowledge ontology**: `.ana/ontology.json`, kept by the admin |
| Graph (each workspace) | **Work graph**: `state.json` | **Knowledge graph**: `kg.json` |
| In the app | **Work**: Tasks · Calendar · Notes · **Links** | **Knowledge**: one page |

### Changed

- **No more "built-in" core.** What the app stores is the **Work ontology**, declared by each ANA in `work-schema.js` (new). Nothing in it is universal: an ANA without tasks has no Task.
  - `graph.js` reads its vocabulary from it, and so does the *Links by kind* table. A test checks that the node kinds and link kinds the app really produces are exactly the declared ones.
  - In System › Ontology, the Work ontology is tagged **Work** (read-only) and both layers are explained. Their links show all their classes (Note · Task · Event).
  - API: `source: "work" | "knowledge"` replaces `core`.
- **Screens follow the layers.**
  - The work graph (formerly Knowledge › Links) moved to **Work › Links**.
  - **Knowledge** is one page: the knowledge graph, *Analyze* in its toolbar, and the latest analysis (above the graph while it runs or waits for you, below it otherwise). The *Analysis* and *Ontology* sub-tabs are gone.
  - The ontology has one page, System › Ontology. *Knowledge › Ontology* takes the admin there and shows members the same content read-only in a popup.
- **Work links are a lens too.** A new kind of link such as `BLOCKS` (UPPER_SNAKE_CASE) is stored and shown as *(new)* / *not in the Work ontology yet*, in the chart, on item chips and in *Links by kind*. The known kinds keep their From → To, because the app's features read them. DUE_ON and ON can't be made by hand.
- **Inbox: *Work requests* → *Action requests*** (실행 요청), so "work" means only the Work layer.
- **Broken references are shown, not hidden.** When a kind disappears (a feature was removed, a concept deleted) but others still point at it, `GET /api/ontology` returns `issues`. System › Ontology lists them and keeps the class in the tree tagged *parent … missing*.
- Removed: merging per-workspace analysis ontologies from before 0.8.0, and facts held back as `pending`.

### Added

- **Rules — the third part of an ontology** (System › Ontology › *Rules*). An ontology is now **classes + relations + rules**.
  - **Chain rules:** *if* a path of 1 to 3 relations *then* a relation — x attends y, y part_of z ⇒ x involved_in z. A step can be walked in reverse (`^attends`: people at the same workshop ⇒ meets), and one step makes a sub-relation.
  - **Limit rules:** at most N of a relation per From or per To. Facts over the limit are kept and marked *breaks a rule*.
  - Inverse, symmetric and transitive (set on the relation) and chains run in one engine to a fixed point, so rules build on each other's results. Inferred facts carry `rule`, `ruleLabel` and `because`. The Work ontology's compute rules (DUE_ON ← Task.due, ON ← Event.date) are listed read-only.
  - Exported as OWL: `rdfs:subPropertyOf`, `owl:propertyChainAxiom`, `owl:Restriction` + `owl:maxCardinality`. A relation a rule uses can't be removed; a rule pointing at something removed shows in `issues`.
  - API: `POST /api/ontology {kind: "rule"}`. The [Analyze] instruction tells the agent rules derive facts on their own.
- **Sub-classes on work items.** When a Knowledge class is a kind of a Work class (Ticket ⊂ Task, Meeting ⊂ Event), a work item can carry it (`POST /api/subtype`). The pill next to the title appears only when such sub-classes exist. The app still treats the item as a task; the knowledge side reads it as a Ticket.
- **Promotion evidence:** `GET /api/ontology/evidence` lists new link kinds in use, sub-classes on items, and Knowledge classes whose entities mostly come from one kind of item. The system [Evolve] instruction points at it, so use and knowledge can become features. A feature that changes the Work ontology updates `work-schema.js` in the same change.
- **System › Inbox: *Ask the agent* on every tab.** Approvals and Action requests have it too, not only Evolve. The agent reads checks, updates, the ontology, usage, workspaces and open admin items, then registers what it needs from the admin (`/api/admin/requests`).
- **Draw on popups.** With Chip on, the pen also works while a popup is open. The capture is the popup, and the chip names the popup and the field or button under each mark. Turning Chip on no longer closes the open popup.
- **Drawing on ontology rows** gives chips such as `Relation "SCHEDULED_AS (Task → Event)"`. Drawn marks use each target's own chip text.

### Fixed

- **"Not connected" after the sign-in expired.** Behind a sign-in gateway, an expired sign-in makes API calls return `401 {"error":"Sign-in required"}`. The page read that as the agent status and stuck on *Not connected* until a manual refresh. Now it shows **Signed out — tap to sign in**. When nothing is being typed or uploaded, it reloads once by itself to sign in again (at most once a minute). While the server can't be reached it re-checks every 2 seconds instead of 5.
- **The analysis card speaks Work and Knowledge.** It reads "read 2 notes · 5 tasks → found 17 entities · 26 facts · 2 new classes · 1 new relation". *Add to the knowledge graph* is the main button, and the views are *Entities & facts · Classes & relations*. Export lives in one place, the knowledge graph's toolbar, not also in the card. The Analyze popup is *Analyze your work*.
- Popup text boxes and the *Send* button had no style.
- Phone toolbars no longer hide buttons off-screen: short labels, ellipsis, compact Open/Done pills.
- A class whose parent was missing disappeared from the ontology tree, and from an analysis result's tree. It now stays at the top level, marked.
- Leftover "Collaborate" wording; the Tests command no longer scrolls sideways; no /favicon.ico 404.

## [0.9.0] — 2026-10-25

The ontology becomes a **lens, not a gate**: it guides the agent and lets ANA check and reason, but never limits what the agent may find or propose. Plus **rule reasoning** on the knowledge graph, and Evolve always in the Inbox.

### Added

- **Rule reasoning on the knowledge graph.** A relation type can be marked *inverse of* another, *symmetric* or *transitive* (System › Ontology › Relations). Reading the knowledge graph derives the facts these rules imply (acme *employs* pat from pat *works_for* acme; o1 *part_of* o3 from a chain), plus each entity's super-classes. Derived facts are never stored: they come back as `inferred` with the `rule` and the facts they come `because` of, show as dashed lines (toggle *Inferred*), reach NodeRel marked `inferred`, and export as `owl:inverseOf` / `owl:SymmetricProperty` / `owl:TransitiveProperty`.

### Changed

- **The ontology is a lens, not a gate.** It guides the agent; it no longer limits what it may say.
  - An analysis keeps what doesn't fit — an unknown class or relation, a fact whose From → To doesn't match — and marks it *not in the ontology yet* (orange) instead of dropping it. Only facts pointing at missing entities are dropped.
  - Adding to the knowledge graph no longer holds anything back waiting for the admin. Whether something fits is computed when the graph is read, so when the admin adds a concept it fits at once.
  - Concepts an analysis uses without declaring them also go to the admin. The admin request is now tidying, not a gate.
  - The [Analyze] and [Evolve] instructions say so: use the ontology where it fits, say what you actually found where it doesn't, and propose changes to the ontology itself.

- **Evolve is always in the Inbox.** System proposals moved from Roadmap to **System › Inbox › Evolve**, the same place as Workspace › Inbox › Evolve, with the same cards and buttons (*Start* for the admin, *Request approval* for members). The Roadmap now only follows progress: *Requirements · Updates* (a requirement's proposal still shows on its line).


## [0.8.0] — 2026-10-24

A new structure: **two scopes** (Workspace for members, System for the admin), an inbox in each, **roles**, a **System ontology with a knowledge graph per workspace**, and **Health › Tests**.

### Added

- **Two scopes, one inbox each.** The three areas (Workspace / Collaborate / System) are now two, and the top of the screen always shows which one you are in.
  - **Workspace** (members): **Work** (Tasks · Calendar · Notes) · **Knowledge** · **Files** · **Inbox**.
  - **System** (admin only, dark header band): **Inbox** · **Roadmap** · **Ontology** · **Health**.
  - Phones get a bottom menu per scope (Work · Knowledge · Files · Inbox · System / Inbox · Roadmap · Ontology · Health · Workspace). The top tab row shows only for Tasks · Calendar · Notes. On desktop, a switch next to the logo changes scope.
  - **One kind of thing per page:** pages with several kinds have sub-tabs, each showing how many need you. Lists filter *Open / Done*, and each card still shows its own state.
    - Workspace Inbox: *Approvals · Work requests · Evolve · Sent*
    - System Inbox: *Approvals · Work requests*
    - Knowledge: *Links · Knowledge graph · Analysis · Ontology*
    - Roadmap: *Requirements · Evolve · Updates*
    - Ontology: *Classes · Relations*
    - Health: *Trustworthiness · Safety · Security · Tests · Usage*
  - Tabs went from 16 to at most 6 per scope. Menus never wrap on phones: sub-tabs and toolbars scroll sideways, and the System header drops its subtitle on narrow screens.
- **Admins and members.** `ANA_ADMINS=email,…` names the admins. If the list is empty, the install has no identity header (single user), or a call comes from this machine without identity, everyone is admin, so single-user installs behave as before.
  - **Admin-only, checked on the server:**
    - starting, cancelling or retrying a system proposal
    - bringing in an Update
    - switching the agent to Bypass / Full Access
    - deleting a workspace
    - project files
    - changing the ontology
    - running tests
  - A member's tap on one of these becomes an **approval request in System › Inbox**. When the admin approves it, the action runs.
  - **System › Inbox** collects approval and work requests from members (*Ask the admin*), the agent (`POST /api/admin/requests`) and the system checks: a check at risk opens a work request and closes it once fixed. Members follow theirs under Inbox › *Sent*. The profile menu shows your role.
- **Evolve in two places.** Workspace › Inbox › *Evolve* holds ways to run this workspace better with existing features: members start them, and the agent is told to change only that workspace's data. System › Roadmap › *Evolve* holds changes to the system itself, which only the admin starts. *Propose to the system* lifts a workspace proposal that needs a new feature.
- **Roadmap.** Requirements, system proposals and upstream updates sit on one line each with their stage (*Request → Proposal → Building → Checked*) and the next action: *Check*, *Propose*, *Start*, *Check again*, *Bring in*. Members send requirements with *Request a feature*.
- **Requirement → proposal → re-check.** A requirement judged *Not reflected* or *Partly* can become a system proposal in one tap (it carries the next step and reason). When that proposal is done, the requirement asks to be checked again.
- **Ontology in the System, knowledge graph in each workspace.** See [docs/relations.md](docs/work-and-knowledge.md).
  - **System › Ontology:** one ontology shared by every workspace. The core (Note · Task · Event · Day and the app's relations) is built in and locked; the admin adds, edits and removes the rest. A concept still used by a knowledge graph can't be removed.
  - **Knowledge graph per workspace** (`kg.json`), shown in Knowledge › *Knowledge graph*, and opened in OntoAir or downloaded as Turtle (shared ontology as TBox, the workspace's facts as ABox).
  - **Analyses** read the shared ontology. A new class or relation in a result becomes an admin approval request.
  - The result is added only when a member approves it (**Inbox › Approvals** or Knowledge › Analysis: *Add to the knowledge graph* / *Discard*). Facts that use a concept still waiting for approval are added to every workspace automatically once the admin approves it. Members can remove a wrong entity or fact.
  - The knowledge graph is indexed in NodeRel (`kg:<id>`, relation-typed facts, `MENTIONED_IN` to source items) for `/api/graph/trace · neighbors · schema`.
- **Health › Tests.** The admin runs this ANA's tests (`package.json` scripts.test). The page shows passed / failed per suite, the failing tests, the output and earlier runs. A failed run counts on the Health badge.
- **Examples banner.** While the first-run example notes, tasks and events are still there, Workspace shows *These are examples — Clear them / Keep*. Examples are seeded once per install (`.seeded`), so they never come back.
- **ANA's own instructions show as cards in chat**, not as your bubbles: *Asked the agent to analyze 10 items · #1*, with **Open** (goes to that tab) and *Show instruction*. The usage log records them as `analysis.request`, `evolve.request`, … instead of `chat.send`.

### Changed

- **Files** is one folder per workspace (`.ana/files` for the base workspace, or `ANA_FILES_ROOT`). *From chat* shows chat attachments read-only, and *Project files* is admin-only with no writes into `.ana/` or `.git/`.
- **Health** puts Stats and the three check areas in one place. In each area the riskiest checks come first and OK checks are folded.
- **The usage log** records what you do in the app: tab and sub-tab visits, approvals, proposal and request actions, requirement edits, uploads (folder or type and size, no names), OntoAir opens, `.ttl` downloads and test runs. `chat.send` keeps only the first 60 characters plus the length.
- The README phone image shows the new layout.

### Upgrade notes

- Existing evolve proposals become **system** proposals. Existing requests stay in their workspace.
- The first time the ontology is read, each workspace's earlier analysis ontology is merged into `ontology.json`. Concepts that clash with the core are skipped. Earlier analysis results are **not** added to any knowledge graph until a member approves them (Inbox › Approvals).
- To give someone a member role, set `ANA_IDENTITY_HEADER` (the identity header your gateway sends) and `ANA_ADMINS`. Until then everyone is admin.
- New API: `/api/admin/inbox · requests · act`, `/api/ontology`, `/api/kg`, `/api/kg/ttl`, `/api/analysis/apply · discard`, `/api/tests`, `/api/tests/run`, `POST /api/activity`. `/api/evolve` takes `scope`, and `/api/evolve-act` adds `escalate`. `/api/analysis/ontology/reset` and `useBase` are gone.

## [0.7.0] — 2026-10-24

### Added

- **Offline edition for Windows x64 (no LLM, no internet, no tmux).** `node scripts/package-offline.mjs` builds `dist/ANA-offline-win-x64-<version>.zip`: a portable Node 24 LTS (checksum-verified), the ANA base, its `node_modules`, and `start.bat`. Unzip it and double-click `start.bat`; the browser opens on `http://127.0.0.1:8809/`. Data stays in `data\`, uploads in `files\`. See [docs/offline.md](docs/offline.md).
  - `ANA_OFFLINE=1` runs any ANA this way. The page hides chat, Chip and drawing, Analyze, Open in OntoAir, Requirements › Analyze, and the Evolve · Approvals · Requests · Trustworthiness · Safety · Update tabs. tmux polling stops, and routes that need an agent or the internet answer 503.
  - `ANA_OPEN=1` opens the default browser once the server is up.
- **Switching sessions shows what it's waiting for.** Picking a session in the chat combo replaces the conversation with a progress card: *Connect to the session* → *Find the conversation log* (Claude Code / Codex and its title) → *Read the log* (MB read, with a bar) → *Show the latest messages* (latest 40 of N), each with its time. Shell sessions say there is no structured log and show the terminal mirror; a session that isn't running says so. Opening the page on a long conversation shows the same card.
  - While it loads, the chat controls say so too. The input is locked with *Loading <session>…*, the model pill shows a spinner and *Loading…*, the other buttons are dimmed and inactive, the session dot spins, and a bar runs along the top of the composer. Sending is blocked until the conversation is shown.
- **Fill the suggestion on phones.** The grey suggestion in the chat input (text typed in the terminal but not sent) now has a tappable **Tab** button. On touch screens it's a larger pill; tapping it fills in the text and keeps the keyboard open. The Tab key still works on desktop.
- **Upload progress.** Attachments show *Uploading 42%* with a fill bar in the chip. A drawing goes *Capturing… → Compressing… → Uploading %* in the same chip.

- **ANA's own instructions show as cards, not your bubbles** (Evolve proposal #1). The long messages the page sends for you are drawn as a one-line card with a tag, what was asked, **Open** (goes to that tab) and *Show instruction* (the full text). This covers `[Analyze]`, `[Evolve]`, `[Requirements]`, `[Update]`, `[Requests]`, `[Approvals]` and `[Request #n]`. Examples: *Asked the agent to analyze 10 items · #1*, *Asked the agent to do proposal #1 · …*, *Answered request #7 · B*. It works both from the agent's log and in the screen mirror. The usage log records them as `analysis.request`, `evolve.request`, `requirements.request`, `update.request`, `requests.request`, `approvals.request` and `request.answer` instead of `chat.send`.

- **Requirement → proposal → re-check** (Evolve proposal #3). A requirement judged *Not reflected* or *Partly* has **Propose this**. It adds an Evolve proposal "Requirement #N: …" that carries the analysis's next step and reason. The requirement card then shows that proposal's status with *Open in Evolve*, and the proposal shows *From requirement #N*. When the proposal is marked done, the requirement says *Proposal #N is done — check again* and its button becomes **Check again**. Only one proposal stays open per requirement.
- **"These are examples — Clear them"** (Evolve proposal #5). While the first-run example notes, tasks and events are still there, Workspace shows a banner. **Clear them** removes them and their links; **Keep** hides the banner. Examples are seeded only once per install (a `.seeded` marker), so clearing them or deleting the state file never brings them back. `ANA_SEED=0` still skips them entirely.
- **Files has its own folder** (Evolve proposal #6). System › Files now opens on **Files** (`.ana/files`, or `ANA_FILES_ROOT`). **From chat** shows chat attachments read-only. The whole project appears as **Project files** only after ticking *Show project files*, and uploads into `.ana/` or `.git/` are refused (`?root=files|chat|project`).
- **The usage log records what you do, not just chats** (Evolve proposal #7). It now covers:
  - tab visits (`tab.view`, once a minute per tab)
  - approvals (`approval.approve|reject`) and proposal actions (`evolve.do|done|fail|ignore|reopen`)
  - request actions (by `#id`) and requirement edits
  - uploads to Files (`files.upload`, folder and size) and chat attachments (`upload.attach`, type and size, no name)
  - OntoAir opens and `.ttl` downloads

  `chat.send` keeps only the first 60 characters plus the length. In-page events go through `POST /api/activity`, which accepts a fixed list of event types.

### Changed

- **Annotated screenshots are much smaller.** They're captured at most 1600 px on the long side (at most 2× scale) and saved as JPEG (quality 0.82, or 0.7 if still over 900 KB), instead of a full-resolution PNG. On the same screen: iPhone 497 KB → 62 KB, Retina Mac 285 KB → 61 KB. Pen marks and text stay legible.

- **Long conversations load in the background.** The first read of a large agent log (over 4 MB) is parsed in 4 MB chunks without blocking the server, and `/api/agentlog` answers with `loading {done, total}` until it's ready. Lines are split on bytes, so multi-byte characters at chunk edges stay intact. A 99 MB log reads in about 0.6 s.
- **Switching is faster.** The log is fetched right after the switch instead of waiting for the next health check, a poll that was still in flight no longer delays the new one by 2 s, and opening the combo pre-reads the other agent sessions' logs (`/api/agentlog?prefetch=1`), so picking one shows it at once. The terminal-mirror history no longer flashes before the log appears.

### Fixed

- The chat's "No agent connected / Start a conversation" line could stay visible above messages: a comment had swallowed the line that hides it.

## [0.6.0] — 2026-10-15

### Added

- **Collaborate › Requirements.** Write down what you want this ANA to do. *Analyze* has the agent check each requirement against the actual system and say whether it's **Reflected**, **Partly** or **Not reflected**: how it is reflected, or why not (not built yet, conflicts, needs information, out of scope, blocked), with evidence and the next step.
  - A progress bar shows while the agent works.
  - Filter by status. Edit a requirement and its analysis is marked as needing another look.
- **Relations › Open in OntoAir.** A finished analysis opens in [OntoAir](https://poc.aifactory.space/ontoair/) as a 3D ontology and knowledge graph. *Download .ttl* saves the same OWL/Turtle file. The graph travels inside the link itself (a `data:` URL after `#`, which browsers never send to a server), so it opens even when this ANA sits behind a sign-in gateway, with no public link and no change to OntoAir. Only a very large graph (over ~1.5 MB of link) falls back to a 24-hour token link, or to downloading the file for OntoAir's 📄 File.
- **[docs/relations.md](docs/work-and-knowledge.md)** explains the two layers of relations (fixed app links and discovered analysis), the analysis process step by step, the ontology, the knowledge graph, the checks, NodeRel indexing and export.

### Changed

- **Analysis results must fit their ontology.** Each entity's class and each fact's relation must exist, and a fact must respect its relation's From → To (sub-classes count). Facts that don't fit are dropped; entities with an unknown class keep their place without a class. Both are listed under *N items didn't fit the ontology* and returned to the agent as `issues`.
- **The ontology carries over.** Each workspace keeps the classes and relation types built so far, and the next analysis starts from them, so the same concept isn't named differently each time. Classes reused from earlier runs show *(earlier)*. *Start fresh* clears it.
- **The knowledge graph is part of the relation graph.** The latest analysis is indexed in NodeRel next to notes, tasks and events: entities as `kg:<id>`, facts by relation type, and `MENTIONED_IN` links to the items they came from. The agent can trace from a note to the people and organizations in it with `/api/graph/trace`, and `/api/graph/schema` describes the knowledge-graph vocabulary. The Links flow chart is unchanged.

### Fixed

- **Instructions sent to the agent used the browser's address.** Through a sign-in gateway (e.g. `base.anahub.io`) the agent's `curl` got 401, so analyses, requirements, evolve proposals, requests and updates couldn't report back. The page now asks the server for its local address (`/api/agent-base` → `127.0.0.1:<port>`) and puts that in every instruction.
- **Sending failed with "Agent input line is not ready … waiting on a dialog"** when the agent's input line held text that starts with a number and a dot, such as `0.5.1 기준으로…` or `3.14 …`. Reported by world-ana. The check took it for a menu item (`❯ 1. Yes`). Menu items now need a space (or the end of the line) after the dot, in all four places in `channel-core.js`. Real menus are still blocked, and the chat's send clears the leftover text and delivers the message. Regression test in D9.
  - **Numbered-list input** such as `1. run the tests first…` is told apart from a menu by the row under the input box. The normal box has a mode status line (`⏵⏵ auto mode on (shift+tab to cycle)`, `⏸ plan mode on`, `? for shortcuts`). A menu replaces the box and shows a controls hint (`Enter to select · Esc to cancel`) instead. Checked on real Claude Code screens: a typed numbered draft reads as ready, and the `/model` picker still reads as a menu.
- **Agent-internal notices showed up as your chat bubbles.** Claude Code's `<task-notification>` (a background task finished) now renders as a one-line system note, e.g. *Background task completed: …*, in both the log view and the screen mirror.

## [0.5.1] — 2026-10-14

### Changed

- **Long conversations open fast.** Switching to a session loads only the latest 40 messages. Scrolling up loads the earlier ones 40 at a time, and the message you're reading stays in place. The top of the chat says *Loading earlier messages…*, and *Beginning of the conversation* once everything is loaded. Updates to earlier messages that aren't loaded yet are no longer appended at the bottom (`/api/agentlog?before=&limit=`).

## [0.5.0] — 2026-10-14

### Added

- **Start in GitHub Codespaces.** Run ANA in the browser with no local install: open the codespace, open **ANA / 8809** in Ports, and finish Claude setup in the ANA chat ([guide](docs/codespaces.md)). The conversation resumes when the codespace restarts.
- **Claude Code setup in the chat.** First-run screens are rendered as cards: theme choice (seven unnumbered options, chosen with the arrow keys), login method, the OAuth link, and a password-type code field. Login codes go only to the live prompt and are never stored.
- **System › Files.** Browse this ANA's folder (`ANA_FILES_ROOT` to change it), upload into the current folder (25 MB per file, existing files are never overwritten), and download. Symbolic links and paths outside the folder are refused. The list is a compact explorer: one row per item with name, size, modified time and download (the time is hidden on phones).
- **Collaborate lists by status.** Evolve, Approvals and Requests each have a filter: **Waiting · In progress · Done · Failed · Cancelled**, with counts. The choice is remembered per tab. Phones show it as a five-column grid.
  - **Failed:** in-progress proposals and requests get a *Failed* button, and the agent can report a failure with a reason (`action: fail`). A data change that can't be applied now stays as **Failed** with the error, instead of silently going back to waiting. *Try again* retries it.
  - Finished and cancelled items are no longer hidden; they list newest first, with the time.
  - **Evolve:** cards in progress get *Mark done* and *Cancel*. Done ones can be *Reopened* and cancelled ones *Restored* (`/api/evolve-act` → `reopen`).
  - **Approvals:** data changes now include applied and rejected ones (`GET /api/proposals`).

- **Permission shield in the composer.** Next to the model pill: a shield that shows the agent's permission mode at a glance. It turns red with "!" when the agent runs without asking (Bypass, Full Access). Tap it for a permissions-only sheet.

- **System › Update.** *Check for updates* compares this ANA with the latest agent-native-agent on GitHub, feature by feature, and lists what's worth bringing in: missing or partial features, newer modules, a newer shared runtime.
  - *Update* hands the item to the agent with the exact skill, the missing parts and the upstream checkout. The agent ports it and reports done or failed.
  - *Cancel* hides that item from later checks.
  - Items use the same five lists: Waiting · In progress · Done · Failed · Cancelled.
  - `ANA_UPDATE_TARGET` / `ANA_UPSTREAM_URL` change what is compared.
- On phones the System tab bar scrolls to the selected tab and fades its edge where more tabs are hidden.

- **Relations analysis.** *Analyze* on the Relations tab lets you pick notes, tasks and events (and a focus). The agent then builds an **ontology** (kinds of things and relations) and a **knowledge graph** (the actual things and facts, each citing its source items).
  - A progress bar shows the agent's steps while it works.
  - The result has two views: *Ontology* and *Knowledge graph*. Tap an entity for its facts and sources.

### Changed

- **System › Reliability is now Trustworthiness.** Same checks; the tab and docs use the new name.

### Fixed

- **Codex dialog options** are parsed and selected correctly in the chat.
- **Trust prompts:** safety notes are no longer mistaken for unnumbered trust choices.
- **File uploads failed on a server started before the Files tab existed** (the page was new, the API wasn't). The fix is a server restart; the page is unchanged.
- **On phones, the chat button covered the last row's Download button.** Views now leave room above the button.
- **Chat history now follows the selected tmux session when several Claude sessions share one folder.** The chat used to read the newest conversation file in that folder, so every session (for example `<name>-ana-claude-1` and `-2`, or one session per person) showed the same conversation. It now reads the conversation of the Claude process running in that pane, from `~/.claude/sessions/<pid>.json`, then the pane's `@ana_session_id` tag, and only then the newest file. A new session that hasn't been used yet now shows an empty chat instead of another session's conversation (`agent-log.js`).

- **Codex chat showed no replies, no model name and no usage** once its session had been running for more than a week. Codex keeps writing to the log in the folder of the day the session started, but the lookup only searched the last 7 day folders. It now picks the most recently modified log for the folder.

- **The model name in the composer was cut off** ("Opus 5…") in the desktop chat panel and on narrow phones, once the shield and usage rings were added. The pill no longer shrinks. The round controls size to the composer's own width (container queries: 40 → 34 → 31 px), so the desktop panel and phones follow one rule.

- **Selected status filter was unreadable in dark mode** (white text on a light pill). The selected pill now uses the inverse theme colour, so it reads in light and dark.

## [0.4.2] — 2026-10-06

### Added

- **Permission mode picker.** The chat's model sheet has a **Permissions** row under Effort.
  - **Claude Code:** Manual · Accept edits · Plan · Auto · Bypass permissions. The current mode is read from the status line, and switching presses Shift+Tab until it shows. It applies to this session only.
  - **Codex:** Ask for approval · Approve for me · Full Access, through Codex's own `/permissions` menu. Codex also saves the choice as its default.
  - Modes that never ask (Bypass, Full Access) need a confirmation. **System › Safety** now reports the live mode instead of the start flags.
  - New module `permission-mode.js` and API `/api/agent-permission`.

## [0.4.1] — 2026-10-04

One naming rule for every ANA: the folder gives the name, and the name gives the tmux sessions.

### Changed

- **Folder → ANA name.** Every ANA lives in `~/ana/<xxx>-ana` (or `/ana/<xxx>-ana`), and the folder name is the ANA's name. `<xxx>` may contain hyphens. This repo's sample is `base-ana`: install into `~/ana/base-ana`. A folder that doesn't end in `-ana` falls back to `base-ana`; `ANA_NAME` overrides.
- **Default tmux session is `<name>-claude`** (was `ana`), e.g. `base-ana-claude`. `TMUX_SESSION` still overrides it, so existing deployments keep their session.
- **Chat session list shows only this ANA's sessions:** `<xxx>-ana-<yyy>`, where `yyy` is the agent label (`claude`, `codex`, or any hyphenated label). The connected and default sessions always stay listed. `ANA_TMUX_ALL=1` lists every tmux session. `/api/config` and `/api/health` now report `ana`.
- **Install scripts.** `install.sh` and `install-wsl.ps1` clone into `~/ana/base-ana`. `run.sh` and `check-env.sh` derive the session from the folder, and `run.sh` names its server session `srv-<session>` so it stays out of the chat list. A server still running as `<session>-server` is reused.
- `channel-core.js` exports `anaNameOf`, `defaultSession` and `isAnaSession`.
- README, the `install` skill and the `ana` skill use the new paths and session names, with a short "Naming convention" section.

### Fixed

- **Chat header stuck on "Not connected" until a reload** while the agent was actually running.
  - **Cause:** after the iPhone screen locks or the tab goes to the background, Safari can leave the connection half-dead. Status, session-list and stream requests then neither failed nor answered. The page had no timeouts, so the header and the session popup (its "Start an agent in tmux…" placeholder) stayed frozen.
  - **Now:** every poll has a timeout. Coming back to the page re-checks at once (`visibilitychange`, `pageshow`, `online`). A live stream that has been silent for over 40 seconds is reopened (the server pings every 15 seconds).
  - The header says **Reconnecting…** while the server can't be reached, and **Not connected** only when the server reports that the agent isn't running.

## [0.4.0] — 2026-10-02

The base becomes a solo operations board you run with a coding agent. It has three areas, a chat that matches the Claude app, and skills that bring all of this into ANAs that already exist.

### Added

- **Three areas.** Mobile has a bottom menu; desktop has a switch next to the logo.
  - **Workspace:** Tasks · Calendar · Notes, plus the workspace combo.
  - **Collaborate:** Evolve · Approvals · Requests. The badge counts what is waiting on you.
  - **System:** Stats · Relations · Reliability · Safety · Security. The badge counts checks at risk.
- **Relations on NodeRel.** Notes, tasks and events are linked with `SPAWNED`, `SCHEDULED_AS`, `REFERS_TO`, plus derived `DUE_ON` / `ON` day links.
  - Relation chips on every item; a click jumps to the linked item.
  - **System › Relations** draws the flow graph and lists where it breaks.
  - New APIs: `/api/graph`, `/api/graph/neighbors`, `/api/graph/trace`, `/api/graph/schema`, `/api/link`.
  - `state.json` stays the source of truth. `graph.sqlite` is a rebuilt index.
- **Collaborate.**
  - **Evolve:** proposals based on the app's features, its data, and the usage log.
  - **Approvals:** pending data-change diffs, plus requests of kind `approval`, `decision` or `access`.
  - **Requests:** `action` and `info` requests.
  - Each tab has an "ask the agent" button. The new request kind is `approval`.
- **Reliability · Safety · Security checks** (`GET /api/trust`), computed from real state:
  - **Reliability:** agent up, structured log in use, tool failure rate, interruptions, plan usage.
  - **Safety:** permission-bypass flags, and risky commands the agent actually ran.
  - **Security:** bind address, sign-in, CSRF, token handling, credential file mode, and secrets pasted into notes. Secrets are reported by location only, never by value.
- **Claude-app chat.**
  - **Rendering:** the chat comes from the agent's own log: Claude Code transcripts or Codex rollouts (`agent-log.js`). That gives user bubbles, markdown replies, collapsible `Ran 3 commands ›` groups and image thumbnails.
  - **Session combo:** full width; each session keeps its own history.
  - **Model pill and sheet:** the pill shows the real model; tapping it opens a model & effort sheet. Claude switches with `/model` and `/effort`, checked against the screen. Codex switches through its own menu (`codex-settings.js`).
  - **Usage rings:** 5-hour and weekly. Claude reads `api/oauth/usage` with the local login, server-side only. Codex reads `rate_limits`.
  - **Composer:** voice dictation, file attachments, and a floating composer with a ↓ jump button that sits on the iOS keyboard.
- **Context chips.** In Chip mode, tap any item to attach it to the next message. ✎ lets you draw on the screen (red / magenta / blue) and attach the annotated screenshot. ⟳ registers new kinds of elements.
- **Skills and updates for existing ANAs.**
  - New skills: `ana-update`, `chat-window`, `context-chips`, `relations`, `app-shell`, `agent-requests`, `trust-checks`.
  - `features.json` lists each feature's anchors. `ana-diff.mjs` uses them to report present / partial / missing, outdated modules, and runtime differences, then records the synced commit in `.ana-sync.json`.
  - Plugin marketplace: `claude plugin install ana@agent-native-agent`.
- `seed.js`: two example flows on first run (`ANA_SEED=0` to start empty).

### Changed

- Removed Meetings and Members. The base is single-person; sign-in is still possible through a gateway header.
- Requires **Node ≥ 24** (`node:sqlite`).
- README rewritten around the three areas and the skills, with new screenshots (WebP, about 130 KB in total).

### Fixed

- **Phantom question cards.** A reply that mentioned "Select model" or "Esc to cancel" could be read as a Claude Code question window. That blocked chat input. Now a visible input box means no dialog, and dialog cues only count at the start of a line in the bottom 20 lines.
- **iOS overscroll.** Pulling past the end of the chat no longer drags the whole chat down. It follows the visible viewport only while the keyboard is open, and the page behind is locked.
- `npm install` works without GitHub SSH keys (NodeRel resolved over HTTPS).
- **Delivery state.** Delivered messages no longer show "Unconfirmed / Resend" when the agent echoed them as `[Pasted text]`.
- **Small UI fixes.**
  - "You" appeared twice in the session list.
  - The "New version available" pill did nothing when tapped.
  - The session popup overflowed the screen edge.
  - Badge counts were wrong at load time.

## [0.3.0] and earlier

See the [commit history](https://github.com/tykimos/agent-native-agent/commits/main) up to `d690eda`: workspaces, Chip mode, the install skill, per-session ledgers, and structured AskUserQuestion cards.

[0.8.0]: https://github.com/tykimos/agent-native-agent/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/tykimos/agent-native-agent/compare/v0.6.0...v0.7.0
[0.6.0]: https://github.com/tykimos/agent-native-agent/compare/v0.5.1...v0.6.0
[0.5.1]: https://github.com/tykimos/agent-native-agent/compare/v0.5.0...v0.5.1
[0.5.0]: https://github.com/tykimos/agent-native-agent/compare/v0.4.2...v0.5.0
[0.4.2]: https://github.com/tykimos/agent-native-agent/compare/v0.4.1...v0.4.2
[0.4.1]: https://github.com/tykimos/agent-native-agent/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/tykimos/agent-native-agent/compare/d690eda...v0.4.0
[0.3.0]: https://github.com/tykimos/agent-native-agent/commits/d690eda
