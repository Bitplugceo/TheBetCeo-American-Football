# TheBetCeo American Football 🏈

<!-- FILES START: written by node tools/audit.mjs --write -->

## 📂 The code, in small files

Every subject stands alone in its own folder. Tap a folder to open it, or tap a file below.

| | Subject | Folder | Files |
|---|---|---|---|
| 01 | **Start of the page: first safety, addresses, storage, buttons** | [`parts/01-start`](parts/01-start) | 6 |
| 03 | **Leagues and teams** | [`parts/03-leagues-and-teams`](parts/03-leagues-and-teams) | 1 |
| 04 | **Where games, results and statistics come from** | [`parts/04-data-sources`](parts/04-data-sources) | 1 |
| 05 | **Games of the day and betting lines** | [`parts/05-games-and-lines`](parts/05-games-and-lines) | 8 |
| 06 | **Last matches (form) and head to head** | [`parts/06-form-and-meetings`](parts/06-form-and-meetings) | 2 |
| 08 | **The engine: the numbers behind a prediction** | [`parts/08-engine`](parts/08-engine) | 12 |
| 09 | **Predict page: from the numbers to the pick** | [`parts/09-predict`](parts/09-predict) | 7 |
| 10 | **Tracked Picks page** | [`parts/10-tracked-picks`](parts/10-tracked-picks) | 10 |
| 11 | **Settling picks: win, loss, push** | [`parts/11-settle-picks`](parts/11-settle-picks) | 3 |
| 12 | **Learner** | [`parts/12-learner`](parts/12-learner) | 6 |
| 14 | **Auto Parlay** | [`parts/14-auto-parlay`](parts/14-auto-parlay) | 33 |
| 15 | **Results by match and reports** | [`parts/15-results-and-reports`](parts/15-results-and-reports) | 5 |
| 16 | **Debug** | [`parts/16-debug`](parts/16-debug) | 2 |
| 17 | **Phone app: messages, storage, refresh, cloud copy** | [`parts/17-phone-app`](parts/17-phone-app) | 6 |
| 18 | **Look: colours, sizes, places** | [`parts/18-look`](parts/18-look) | 39 |
| 20 | **Files that all six engines share** | [`shared`](shared) | 23 |
| 21 | **Server: its other files** | [`worker`](worker) | 40 |
| 22 | **App: service worker and small pages** | front folder | 1 |
| 23 | **Jobs and tools that run on GitHub** | [`tools`](tools) | 48 |
| 24 | **Timers on GitHub** | [`.github/workflows`](.github/workflows) | 7 |

### Every file

<details>
<summary><b>01. Start of the page: first safety, addresses, storage, buttons</b> (6)</summary>

- [parts/ORDER-index.html](parts/ORDER-index.html)
- [parts/01-start/01-addresses.js](parts/01-start/01-addresses.js)
- [parts/01-start/02-boot-errors-02.js](parts/01-start/02-boot-errors-02.js)
- [parts/01-start/02-boot-errors.js](parts/01-start/02-boot-errors.js)
- [parts/01-start/03-boot.js](parts/01-start/03-boot.js)
- [parts/01-start/04-on-click.js](parts/01-start/04-on-click.js)

</details>

<details>
<summary><b>03. Leagues and teams</b> (1)</summary>

- [parts/03-leagues-and-teams/01-league-picker.js](parts/03-leagues-and-teams/01-league-picker.js)

</details>

<details>
<summary><b>04. Where games, results and statistics come from</b> (1)</summary>

- [parts/04-data-sources/01-fetch-stats.js](parts/04-data-sources/01-fetch-stats.js)

</details>

<details>
<summary><b>05. Games of the day and betting lines</b> (8)</summary>

- [parts/05-games-and-lines/01-fetch-json-02.js](parts/05-games-and-lines/01-fetch-json-02.js)
- [parts/05-games-and-lines/01-fetch-json.js](parts/05-games-and-lines/01-fetch-json.js)
- [parts/05-games-and-lines/02-same-team-names.js](parts/05-games-and-lines/02-same-team-names.js)
- [parts/05-games-and-lines/03-fetch-verified-prematch-event-02.js](parts/05-games-and-lines/03-fetch-verified-prematch-event-02.js)
- [parts/05-games-and-lines/03-fetch-verified-prematch-event.js](parts/05-games-and-lines/03-fetch-verified-prematch-event.js)
- [parts/05-games-and-lines/04-load-fixtures.js](parts/05-games-and-lines/04-load-fixtures.js)
- [parts/05-games-and-lines/05-pick-main-line.js](parts/05-games-and-lines/05-pick-main-line.js)
- [parts/05-games-and-lines/06-fetch-lines.js](parts/05-games-and-lines/06-fetch-lines.js)

</details>

<details>
<summary><b>06. Last matches (form) and head to head</b> (2)</summary>

- [parts/06-form-and-meetings/01-load-match-data.js](parts/06-form-and-meetings/01-load-match-data.js)
- [parts/06-form-and-meetings/02-the-same-reading-as-the-engine.js](parts/06-form-and-meetings/02-the-same-reading-as-the-engine.js)

</details>

<details>
<summary><b>08. The engine: the numbers behind a prediction</b> (12)</summary>

- [parts/08-engine/01-ratings.js](parts/08-engine/01-ratings.js)
- [parts/08-engine/02-request-run.js](parts/08-engine/02-request-run.js)
- [parts/08-engine/03-predict-legs-02.js](parts/08-engine/03-predict-legs-02.js)
- [parts/08-engine/03-predict-legs.js](parts/08-engine/03-predict-legs.js)
- [parts/08-engine/04-sportybet-first.js](parts/08-engine/04-sportybet-first.js)
- [parts/08-engine/05-af-batch1.js](parts/08-engine/05-af-batch1.js)
- [parts/08-engine/06-af-evidence.js](parts/08-engine/06-af-evidence.js)
- [parts/08-engine/07-af-intervals.js](parts/08-engine/07-af-intervals.js)
- [parts/08-engine/08-af-core.js](parts/08-engine/08-af-core.js)
- [parts/08-engine/09-af-context.js](parts/08-engine/09-af-context.js)
- [parts/08-engine/10-af-learning.js](parts/08-engine/10-af-learning.js)
- [parts/08-engine/11-af-supply.js](parts/08-engine/11-af-supply.js)

</details>

<details>
<summary><b>09. Predict page: from the numbers to the pick</b> (7)</summary>

- [parts/09-predict/01-page-league-section-02.html](parts/09-predict/01-page-league-section-02.html)
- [parts/09-predict/01-page-league-section.html](parts/09-predict/01-page-league-section.html)
- [parts/09-predict/02-page-h2h-1-h-section-02.html](parts/09-predict/02-page-h2h-1-h-section-02.html)
- [parts/09-predict/02-page-h2h-1-h-section.html](parts/09-predict/02-page-h2h-1-h-section.html)
- [parts/09-predict/03-make-sections-collapsible.js](parts/09-predict/03-make-sections-collapsible.js)
- [parts/09-predict/04-run-engine.js](parts/09-predict/04-run-engine.js)
- [parts/09-predict/05-render-rows.js](parts/09-predict/05-render-rows.js)

</details>

<details>
<summary><b>10. Tracked Picks page</b> (10)</summary>

- [parts/10-tracked-picks/01-page-tracker-analytics-panel.html](parts/10-tracked-picks/01-page-tracker-analytics-panel.html)
- [parts/10-tracked-picks/02-one-pick-02.js](parts/10-tracked-picks/02-one-pick-02.js)
- [parts/10-tracked-picks/02-one-pick.js](parts/10-tracked-picks/02-one-pick.js)
- [parts/10-tracked-picks/03-track-picks.js](parts/10-tracked-picks/03-track-picks.js)
- [parts/10-tracked-picks/04-pull-worker-picks-02.js](parts/10-tracked-picks/04-pull-worker-picks-02.js)
- [parts/10-tracked-picks/04-pull-worker-picks.js](parts/10-tracked-picks/04-pull-worker-picks.js)
- [parts/10-tracked-picks/05-render-tracker.js](parts/10-tracked-picks/05-render-tracker.js)
- [parts/10-tracked-picks/06-tracker-text.js](parts/10-tracked-picks/06-tracker-text.js)
- [parts/10-tracked-picks/07-tracker-fullscreen-02.js](parts/10-tracked-picks/07-tracker-fullscreen-02.js)
- [parts/10-tracked-picks/07-tracker-fullscreen.js](parts/10-tracked-picks/07-tracker-fullscreen.js)

</details>

<details>
<summary><b>11. Settling picks: win, loss, push</b> (3)</summary>

- [parts/11-settle-picks/01-actual-of.js](parts/11-settle-picks/01-actual-of.js)
- [parts/11-settle-picks/02-auto-settle.js](parts/11-settle-picks/02-auto-settle.js)
- [parts/11-settle-picks/03-open-manual-settle.js](parts/11-settle-picks/03-open-manual-settle.js)

</details>

<details>
<summary><b>12. Learner</b> (6)</summary>

- [parts/12-learner/01-take-thresholds.js](parts/12-learner/01-take-thresholds.js)
- [parts/12-learner/02-learn-record.js](parts/12-learner/02-learn-record.js)
- [parts/12-learner/03-league-trust-html-02.js](parts/12-learner/03-league-trust-html-02.js)
- [parts/12-learner/03-league-trust-html.js](parts/12-learner/03-league-trust-html.js)
- [parts/12-learner/04-change-log-html.js](parts/12-learner/04-change-log-html.js)
- [parts/12-learner/05-config-page-html.js](parts/12-learner/05-config-page-html.js)

</details>

<details>
<summary><b>14. Auto Parlay</b> (33)</summary>

- [parts/14-auto-parlay/01-page-ap-modal-02.html](parts/14-auto-parlay/01-page-ap-modal-02.html)
- [parts/14-auto-parlay/01-page-ap-modal.html](parts/14-auto-parlay/01-page-ap-modal.html)
- [parts/14-auto-parlay/02-load-02.js](parts/14-auto-parlay/02-load-02.js)
- [parts/14-auto-parlay/02-load.js](parts/14-auto-parlay/02-load.js)
- [parts/14-auto-parlay/03-draw-leagues-all-02.js](parts/14-auto-parlay/03-draw-leagues-all-02.js)
- [parts/14-auto-parlay/03-draw-leagues-all.js](parts/14-auto-parlay/03-draw-leagues-all.js)
- [parts/14-auto-parlay/04-discover-02.js](parts/14-auto-parlay/04-discover-02.js)
- [parts/14-auto-parlay/04-discover.js](parts/14-auto-parlay/04-discover.js)
- [parts/14-auto-parlay/05-predict-one-once-02.js](parts/14-auto-parlay/05-predict-one-once-02.js)
- [parts/14-auto-parlay/05-predict-one-once.js](parts/14-auto-parlay/05-predict-one-once.js)
- [parts/14-auto-parlay/06-scan-day-02.js](parts/14-auto-parlay/06-scan-day-02.js)
- [parts/14-auto-parlay/06-scan-day.js](parts/14-auto-parlay/06-scan-day.js)
- [parts/14-auto-parlay/07-seed-available-games-02.js](parts/14-auto-parlay/07-seed-available-games-02.js)
- [parts/14-auto-parlay/07-seed-available-games.js](parts/14-auto-parlay/07-seed-available-games.js)
- [parts/14-auto-parlay/08-predict-core-02.js](parts/14-auto-parlay/08-predict-core-02.js)
- [parts/14-auto-parlay/08-predict-core.js](parts/14-auto-parlay/08-predict-core.js)
- [parts/14-auto-parlay/09-render-02.js](parts/14-auto-parlay/09-render-02.js)
- [parts/14-auto-parlay/09-render-03.js](parts/14-auto-parlay/09-render-03.js)
- [parts/14-auto-parlay/09-render.js](parts/14-auto-parlay/09-render.js)
- [parts/14-auto-parlay/10-render-all-games-02.js](parts/14-auto-parlay/10-render-all-games-02.js)
- [parts/14-auto-parlay/10-render-all-games.js](parts/14-auto-parlay/10-render-all-games.js)
- [parts/14-auto-parlay/11-render-book-02.js](parts/14-auto-parlay/11-render-book-02.js)
- [parts/14-auto-parlay/11-render-book.js](parts/14-auto-parlay/11-render-book.js)
- [parts/14-auto-parlay/12-book-slip-now-02.js](parts/14-auto-parlay/12-book-slip-now-02.js)
- [parts/14-auto-parlay/12-book-slip-now.js](parts/14-auto-parlay/12-book-slip-now.js)
- [parts/14-auto-parlay/13-run-split-02.js](parts/14-auto-parlay/13-run-split-02.js)
- [parts/14-auto-parlay/13-run-split.js](parts/14-auto-parlay/13-run-split.js)
- [parts/14-auto-parlay/14-run-random-02.js](parts/14-auto-parlay/14-run-random-02.js)
- [parts/14-auto-parlay/14-run-random.js](parts/14-auto-parlay/14-run-random.js)
- [parts/14-auto-parlay/15-bind-02.js](parts/14-auto-parlay/15-bind-02.js)
- [parts/14-auto-parlay/15-bind.js](parts/14-auto-parlay/15-bind.js)
- [parts/14-auto-parlay/16-lock-rank-02.js](parts/14-auto-parlay/16-lock-rank-02.js)
- [parts/14-auto-parlay/16-lock-rank.js](parts/14-auto-parlay/16-lock-rank.js)

</details>

<details>
<summary><b>15. Results by match and reports</b> (5)</summary>

- [parts/15-results-and-reports/01-report-html.js](parts/15-results-and-reports/01-report-html.js)
- [parts/15-results-and-reports/02-results-by-match-1-02.js](parts/15-results-and-reports/02-results-by-match-1-02.js)
- [parts/15-results-and-reports/02-results-by-match-1-03.js](parts/15-results-and-reports/02-results-by-match-1-03.js)
- [parts/15-results-and-reports/02-results-by-match-1.js](parts/15-results-and-reports/02-results-by-match-1.js)
- [parts/15-results-and-reports/03-results-by-match-2.js](parts/15-results-and-reports/03-results-by-match-2.js)

</details>

<details>
<summary><b>16. Debug</b> (2)</summary>

- [parts/16-debug/01-engine-debug.js](parts/16-debug/01-engine-debug.js)
- [parts/16-debug/02-debug-panel.js](parts/16-debug/02-debug-panel.js)

</details>

<details>
<summary><b>17. Phone app: messages, storage, refresh, cloud copy</b> (6)</summary>

- [parts/17-phone-app/01-refresh-fab.js](parts/17-phone-app/01-refresh-fab.js)
- [parts/17-phone-app/02-app-notify-02.js](parts/17-phone-app/02-app-notify-02.js)
- [parts/17-phone-app/02-app-notify.js](parts/17-phone-app/02-app-notify.js)
- [parts/17-phone-app/03-app-fullbleed.js](parts/17-phone-app/03-app-fullbleed.js)
- [parts/17-phone-app/04-refresh-on-open-02.js](parts/17-phone-app/04-refresh-on-open-02.js)
- [parts/17-phone-app/04-refresh-on-open.js](parts/17-phone-app/04-refresh-on-open.js)

</details>

<details>
<summary><b>18. Look: colours, sizes, places</b> (39)</summary>

- [parts/18-look/01-engine-1-ffffff-dark-mode-02.css](parts/18-look/01-engine-1-ffffff-dark-mode-02.css)
- [parts/18-look/01-engine-1-ffffff-dark-mode-03.css](parts/18-look/01-engine-1-ffffff-dark-mode-03.css)
- [parts/18-look/01-engine-1-ffffff-dark-mode-04.css](parts/18-look/01-engine-1-ffffff-dark-mode-04.css)
- [parts/18-look/01-engine-1-ffffff-dark-mode-05.css](parts/18-look/01-engine-1-ffffff-dark-mode-05.css)
- [parts/18-look/01-engine-1-ffffff-dark-mode.css](parts/18-look/01-engine-1-ffffff-dark-mode.css)
- [parts/18-look/02-engine-2-dark-mode-autocomplete-list-02.css](parts/18-look/02-engine-2-dark-mode-autocomplete-list-02.css)
- [parts/18-look/02-engine-2-dark-mode-autocomplete-list-03.css](parts/18-look/02-engine-2-dark-mode-autocomplete-list-03.css)
- [parts/18-look/02-engine-2-dark-mode-autocomplete-list-04.css](parts/18-look/02-engine-2-dark-mode-autocomplete-list-04.css)
- [parts/18-look/02-engine-2-dark-mode-autocomplete-list.css](parts/18-look/02-engine-2-dark-mode-autocomplete-list.css)
- [parts/18-look/03-engine-3-edge-lab-tracked-picks-table-02.css](parts/18-look/03-engine-3-edge-lab-tracked-picks-table-02.css)
- [parts/18-look/03-engine-3-edge-lab-tracked-picks-table-03.css](parts/18-look/03-engine-3-edge-lab-tracked-picks-table-03.css)
- [parts/18-look/03-engine-3-edge-lab-tracked-picks-table-04.css](parts/18-look/03-engine-3-edge-lab-tracked-picks-table-04.css)
- [parts/18-look/03-engine-3-edge-lab-tracked-picks-table-05.css](parts/18-look/03-engine-3-edge-lab-tracked-picks-table-05.css)
- [parts/18-look/03-engine-3-edge-lab-tracked-picks-table.css](parts/18-look/03-engine-3-edge-lab-tracked-picks-table.css)
- [parts/18-look/04-engine-4-engine-alert-dark-mode-02.css](parts/18-look/04-engine-4-engine-alert-dark-mode-02.css)
- [parts/18-look/04-engine-4-engine-alert-dark-mode-03.css](parts/18-look/04-engine-4-engine-alert-dark-mode-03.css)
- [parts/18-look/04-engine-4-engine-alert-dark-mode-04.css](parts/18-look/04-engine-4-engine-alert-dark-mode-04.css)
- [parts/18-look/04-engine-4-engine-alert-dark-mode.css](parts/18-look/04-engine-4-engine-alert-dark-mode.css)
- [parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-02.css](parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-02.css)
- [parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-03.css](parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-03.css)
- [parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-04.css](parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-04.css)
- [parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye.css](parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye.css)
- [parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-02.css](parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-02.css)
- [parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-03.css](parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-03.css)
- [parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-04.css](parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-04.css)
- [parts/18-look/06-engine-6-tracked-picks-table-tracker-panel.css](parts/18-look/06-engine-6-tracked-picks-table-tracker-panel.css)
- [parts/18-look/07-theme.js](parts/18-look/07-theme.js)
- [parts/18-look/08-league-picker.css](parts/18-look/08-league-picker.css)
- [parts/18-look/09-auto-parlay-02.css](parts/18-look/09-auto-parlay-02.css)
- [parts/18-look/09-auto-parlay-03.css](parts/18-look/09-auto-parlay-03.css)
- [parts/18-look/09-auto-parlay-04.css](parts/18-look/09-auto-parlay-04.css)
- [parts/18-look/09-auto-parlay.css](parts/18-look/09-auto-parlay.css)
- [parts/18-look/10-learn-style.css](parts/18-look/10-learn-style.css)
- [parts/18-look/11-settle-style.css](parts/18-look/11-settle-style.css)
- [parts/18-look/12-phone-chrome-style.css](parts/18-look/12-phone-chrome-style.css)
- [parts/18-look/13-bottom-gap-of-the-phone.js](parts/18-look/13-bottom-gap-of-the-phone.js)
- [parts/18-look/14-copy-confirm.js](parts/18-look/14-copy-confirm.js)
- [parts/18-look/15-tracker-fullscreen.css](parts/18-look/15-tracker-fullscreen.css)
- [parts/18-look/16-touch-area.css](parts/18-look/16-touch-area.css)

</details>

<details>
<summary><b>20. Files that all six engines share</b> (23)</summary>

- [shared/absences.js](shared/absences.js)
- [shared/af-formula.js](shared/af-formula.js)
- [shared/brain-watch.js](shared/brain-watch.js)
- [shared/data-quality.js](shared/data-quality.js)
- [shared/decided.js](shared/decided.js)
- [shared/edge-lab.js](shared/edge-lab.js)
- [shared/games-used.js](shared/games-used.js)
- [shared/learner-honest.js](shared/learner-honest.js)
- [shared/line-watch.js](shared/line-watch.js)
- [shared/look.css](shared/look.css)
- [shared/look.js](shared/look.js)
- [shared/match-list.js](shared/match-list.js)
- [shared/match-open.js](shared/match-open.js)
- [shared/one-rule.js](shared/one-rule.js)
- [shared/phone-room.js](shared/phone-room.js)
- [shared/price-receipt.js](shared/price-receipt.js)
- [shared/price-rule.js](shared/price-rule.js)
- [shared/push-all.js](shared/push-all.js)
- [shared/raid.js](shared/raid.js)
- [shared/slip-bangbet.js](shared/slip-bangbet.js)
- [shared/slip-book.js](shared/slip-book.js)
- [shared/slip-mix.js](shared/slip-mix.js)
- [shared/table-view.js](shared/table-view.js)

</details>

<details>
<summary><b>21. Server: its other files</b> (40)</summary>

- [worker/af-worker-01.js](worker/af-worker-01.js)
- [worker/af-worker-02.js](worker/af-worker-02.js)
- [worker/af-worker.js](worker/af-worker.js)
- [worker/book-lines.js](worker/book-lines.js)
- [worker/book-list.js](worker/book-list.js)
- [worker/book-log.js](worker/book-log.js)
- [worker/book.js](worker/book.js)
- [worker/books-01.js](worker/books-01.js)
- [worker/books-02.js](worker/books-02.js)
- [worker/books-03.js](worker/books-03.js)
- [worker/books-sport.js](worker/books-sport.js)
- [worker/books.js](worker/books.js)
- [worker/closing.js](worker/closing.js)
- [worker/config-lab.js](worker/config-lab.js)
- [worker/engine-lock-01.js](worker/engine-lock-01.js)
- [worker/engine-lock-02.js](worker/engine-lock-02.js)
- [worker/engine-lock.js](worker/engine-lock.js)
- [worker/espn.js](worker/espn.js)
- [worker/evidence-route.js](worker/evidence-route.js)
- [worker/evidence.js](worker/evidence.js)
- [worker/gate.js](worker/gate.js)
- [worker/league-trust.js](worker/league-trust.js)
- [worker/learn-01.js](worker/learn-01.js)
- [worker/learn-02.js](worker/learn-02.js)
- [worker/learn-03.js](worker/learn-03.js)
- [worker/learn.js](worker/learn.js)
- [worker/legacy.js](worker/legacy.js)
- [worker/lines-sport.js](worker/lines-sport.js)
- [worker/lines.js](worker/lines.js)
- [worker/picks-01.js](worker/picks-01.js)
- [worker/picks-02.js](worker/picks-02.js)
- [worker/picks.js](worker/picks.js)
- [worker/push-01.js](worker/push-01.js)
- [worker/push-02.js](worker/push-02.js)
- [worker/push-03.js](worker/push-03.js)
- [worker/push.js](worker/push.js)
- [worker/registry.js](worker/registry.js)
- [worker/settle.js](worker/settle.js)
- [worker/store.js](worker/store.js)
- [worker/usage.js](worker/usage.js)

</details>

<details>
<summary><b>22. App: service worker and small pages</b> (1)</summary>

- [sw-app.js](sw-app.js)

</details>

<details>
<summary><b>23. Jobs and tools that run on GitHub</b> (48)</summary>

- [tools/audit.mjs](tools/audit.mjs)
- [tools/backtest-core-01.mjs](tools/backtest-core-01.mjs)
- [tools/backtest-core-02.mjs](tools/backtest-core-02.mjs)
- [tools/backtest-core.mjs](tools/backtest-core.mjs)
- [tools/backtest-job.mjs](tools/backtest-job.mjs)
- [tools/brain-open.mjs](tools/brain-open.mjs)
- [tools/build.mjs](tools/build.mjs)
- [tools/clock-jobs.mjs](tools/clock-jobs.mjs)
- [tools/clock.mjs](tools/clock.mjs)
- [tools/engine-lock.client.js](tools/engine-lock.client.js)
- [tools/ev-lab.mjs](tools/ev-lab.mjs)
- [tools/every-ten.mjs](tools/every-ten.mjs)
- [tools/honest-core.mjs](tools/honest-core.mjs)
- [tools/lines-check.mjs](tools/lines-check.mjs)
- [tools/lines-core-01.mjs](tools/lines-core-01.mjs)
- [tools/lines-core-02.mjs](tools/lines-core-02.mjs)
- [tools/lines-core.mjs](tools/lines-core.mjs)
- [tools/lines-job.mjs](tools/lines-job.mjs)
- [tools/lines-names.mjs](tools/lines-names.mjs)
- [tools/lock-inputs.mjs](tools/lock-inputs.mjs)
- [tools/locked-notes.mjs](tools/locked-notes.mjs)
- [tools/money-core.mjs](tools/money-core.mjs)
- [tools/own-job.mjs](tools/own-job.mjs)
- [tools/past-lines-ask.mjs](tools/past-lines-ask.mjs)
- [tools/past-lines-job.mjs](tools/past-lines-job.mjs)
- [tools/past-lines.mjs](tools/past-lines.mjs)
- [tools/players-core.mjs](tools/players-core.mjs)
- [tools/players-job.mjs](tools/players-job.mjs)
- [tools/players-read.mjs](tools/players-read.mjs)
- [tools/players-sport.mjs](tools/players-sport.mjs)
- [tools/r2-store.mjs](tools/r2-store.mjs)
- [tools/ratings-bench.mjs](tools/ratings-bench.mjs)
- [tools/ratings-core.mjs](tools/ratings-core.mjs)
- [tools/ratings-fit.mjs](tools/ratings-fit.mjs)
- [tools/ratings-job.mjs](tools/ratings-job.mjs)
- [tools/room.mjs](tools/room.mjs)
- [tools/run-end.js](tools/run-end.js)
- [tools/scoreboard.mjs](tools/scoreboard.mjs)
- [tools/season-fill.mjs](tools/season-fill.mjs)
- [tools/season-store.mjs](tools/season-store.mjs)
- [tools/settings-core-01.mjs](tools/settings-core-01.mjs)
- [tools/settings-core-02.mjs](tools/settings-core-02.mjs)
- [tools/settings-core.mjs](tools/settings-core.mjs)
- [tools/settings-job.mjs](tools/settings-job.mjs)
- [tools/settings-run.mjs](tools/settings-run.mjs)
- [tools/shadow-run.js](tools/shadow-run.js)
- [tools/slate-report.mjs](tools/slate-report.mjs)
- [tools/split-text.mjs](tools/split-text.mjs)

</details>

<details>
<summary><b>24. Timers on GitHub</b> (7)</summary>

- [.github/workflows/backtest.yml](.github/workflows/backtest.yml)
- [.github/workflows/brain.yml](.github/workflows/brain.yml)
- [.github/workflows/clock.yml](.github/workflows/clock.yml)
- [.github/workflows/deploy-af-worker.yml](.github/workflows/deploy-af-worker.yml)
- [.github/workflows/locked-inputs.yml](.github/workflows/locked-inputs.yml)
- [.github/workflows/shadow-run.yml](.github/workflows/shadow-run.yml)
- [.github/workflows/tests.yml](.github/workflows/tests.yml)

</details>

`index.html` do not stand here: they are joined from these small files by `node tools/build.mjs` when the engine is published, because the phone and the server ask for one file.

<!-- FILES END -->

## Notes

- [LOCKED-NOTES.md](LOCKED-NOTES.md): what the owner chose
- [AUDIT-PROMPT.md](AUDIT-PROMPT.md): how an audit goes
- [MAP.md](MAP.md): every file, what stands in it and which files it works with
