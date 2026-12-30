# Map of this engine

Written by `node tools/audit.mjs --write`. Do not change it by hand.

The audit goes from number 1 to the last number. A file is finished after two clean audits in a row. When the file is changed, it opens again by itself.

159 files, 0 finished.

- **Works with**: the numbers of the files it shares names with, the closest first. Look at them when a fault leaves the file.
- 🔒: it holds a LOCKED INPUT part, which is changed only when the owner asks for it.

The big files `index.html` are joined from the parts by `node tools/build.mjs`; they are not in this list.

## 01. Start of the page: first safety, addresses, storage, buttons

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 1 | `parts/ORDER-index.html` | 273 | #time-limit-v1, #phone-room-v1, #af-formula-v1, #af-ratings-v1, #line-watch-v1, #slip-book-v1, #engine-one-rule-v1, #look-css and 28 more | 8, 42, 49, 59, 80, 82, 89, 96, 122 | open |
| 2 | `parts/01-start/01-addresses.js` | 6 |  | 49, 87 | open |
| 3 | `parts/01-start/02-boot-errors.js` | 118 | spawnFatalTerminal, __betceoWatchdogError, __betceoWatchdogRejection, whenLoaded, __BETCEO_WATCHDOG_LOADED, __BETCEO_ENGINE_BOOT_SEEN, __BETCEO_FATAL_SHOWN, fetch | 22, 58, 96 | open |
| 4 | `parts/01-start/03-boot.js` | 87 | afSyncBodyScrollLock, closeTrackerExportChooser, boot, __afOpenTracker, triggerTrackerMilitaryRaid, __BETCEO_ENGINE_BOOT_SEEN, TT | 11, 17, 21, 25, 26, 27, 28, 29, 58, 59 | open |
| 5 | `parts/01-start/04-on-click.js` | 14 |  | 38 | open |

## 03. Leagues and teams

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 6 | `parts/03-leagues-and-teams/01-league-picker.js` | 64 | init, opts, letterOf, label, render, measure, jump, open and 4 more | 89 | open |

## 04. Where games, results and statistics come from

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 7 | `parts/04-data-sources/01-fetch-stats.js` 🔒 | 50 | fetchStats | 4, 11, 14, 17, 21, 22, 35, 49, 58, 89 | open |

## 05. Games of the day and betting lines

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 8 | `parts/05-games-and-lines/01-fetch-json.js` 🔒 | 111 | fetchJson, afUsageFmt, afUsageBadgeHtml, afUsageRefresh, afAddSportyId, afSportyIdCandidates, afSportyBookEventRef, afTimestampMs and 6 more | 1, 10, 11, 14, 16, 27, 32, 45, 58, 59 | open |
| 9 | `parts/05-games-and-lines/02-same-team-names.js` 🔒 | 36 | afTokenEditDistanceOne, afVerifiedSamePlayer | 21, 45 | open |
| 10 | `parts/05-games-and-lines/03-fetch-verified-prematch-event.js` 🔒 | 180 | afSportyParticipants, afSportyParticipantIds, afFetchVerifiedPrematchEvent, afFixtureFromEvent, afSportyListRows, afVerifiedEventFromRawListMarkets, afVerifiedEventFromFixtureSnapshot, afLineBookable and 2 more | 8, 11, 12, 13, 14, 21, 44, 45, 46, 48 | open |
| 11 | `parts/05-games-and-lines/04-load-fixtures.js` 🔒 | 94 | afFreshRestore, afHistoryEdited, clearInputs, onLeagueChange, watDayBounds, loadFixtures, onFixtureSelect, AF_LINE_IDS and 4 more | 4, 7, 8, 10, 13, 17, 21, 58, 89, 96 | open |
| 12 | `parts/05-games-and-lines/05-pick-main-line.js` 🔒 | 70 | afOutcomeActive, afIsQuarterLine, afOutcomeSide, afSpecLine, pickMainLine, afLinesFromMarkets, afLineBoxValue, afFillLineBoxes and 3 more | 10, 11, 13, 18, 21, 22, 25, 36, 44, 58 | open |
| 13 | `parts/05-games-and-lines/06-fetch-lines.js` 🔒 | 26 | fetchLines | 4, 10, 11, 12, 18, 21, 58, 87 | open |

## 06. Last matches (form) and head to head

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 14 | `parts/06-form-and-meetings/01-load-match-data.js` 🔒 | 60 | afFetchHistory, afTeamGames, afMeetingRow, afFetchH2H, afLoadMatchData | 7, 8, 10, 16, 45, 49, 58, 80, 86, 89 | open |
| 15 | `parts/06-form-and-meetings/02-the-same-reading-as-the-engine.js` | 43 | parseCount, badCount, updateLabels, updateAll, afUpdateSampleCountLabels | 35, 86, 89 | open |

## 08. The engine: the numbers behind a prediction

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 16 | `parts/08-engine/01-ratings.js` | 62 | afRatingsInstall, pull, ready, later, take, fresh, row, find and 4 more | 8, 14, 18, 22, 34, 35, 37, 46, 59, 80 | open |
| 17 | `parts/08-engine/02-request-run.js` | 51 | afHomeEligible, afRequestRun, relabel, afBoundNames, afInvalidateMatchup, g_afLoad, AF_RUN_WAIT_MS, g_afFetchBound and 1 more | 4, 7, 11, 21, 22, 23, 25, 36, 58, 89 | open |
| 18 | `parts/08-engine/03-predict-legs.js` 🔒 | 123 | effectiveEdge, afEdgeText, afProjText, afGradeOf, evaluate, afExpectedOpenTotalMarketIssues, afRunBlockReason, afRefreshLinesBeside and 5 more | 12, 22, 25, 34, 35, 36, 46, 58, 81, 89 | open |

## 09. Predict page: from the numbers to the pick

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 19 | `parts/09-predict/01-page-league-section.html` | 135 | #leagueSection, #leagueSelect, #fixtureSection, #fixtureToolbar, #fixturesTodayBtn, #fixturesTomorrowBtn, #fixtureSelectLabel, #fixtureSelect and 53 more | 86, 89, 96 | open |
| 20 | `parts/09-predict/02-page-h2h-1-h-section.html` | 132 | #useFTH2HLabel, #aFTH2H, #useFTH2HAllowedLabel, #bFTH2H, #h2h1HSection, #use1HH2HLabel, #a1HH2H, #use1HH2HAllowedLabel and 17 more | 89, 92, 96 | open |
| 21 | `parts/09-predict/03-make-sections-collapsible.js` | 57 | normName, afTok, afFoldTok, statsSig, wilson, setVal, setTag, fmtDT and 15 more | 4, 7, 11, 12, 13, 17, 22, 25, 26, 58 | open |
| 22 | `parts/09-predict/04-run-engine.js` | 67 | runEngine, afH2HFromInputs, __afLastModel, __afHeld, afRatingsCame | 3, 4, 7, 12, 16, 18, 21, 34, 58, 89 | open |
| 23 | `parts/09-predict/05-render-rows.js` | 65 | explainDetails, afLockHistory, afLockOldChoose, afLockRankChoose, renderRows, g_tracker | 4, 17, 18, 21, 26, 34, 54, 58, 89, 96 | open |

## 10. Tracked Picks page

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 24 | `parts/10-tracked-picks/01-page-tracker-analytics-panel.html` | 100 | #trackedPicksWrap, #trackerAnalyticsPanel, #trackerEmpty, #trackedPicksTable, #trackedPicksBody, #trackerDeleteConfirm, #trackerDeleteConfirmText, #trackerDeleteCancelBtn and 21 more | 89, 96, 122 | open |
| 25 | `parts/10-tracked-picks/02-one-pick.js` | 105 | afMainLineOnly, trackerParse, trackerJoinUnread, trackerLoad, afEventTimeMs, archiveOldTrackedPicks, trackerSave, watDayKey and 5 more | 4, 18, 21, 26, 27, 28, 29, 35, 58, 87 | open |
| 26 | `parts/10-tracked-picks/03-track-picks.js` | 53 | trackPicks, afPickFingerprint, afAckSyncedPicks, afDelOut, afSendDeleted, afNoteDeleted, afSyncRetrySoon, syncPicksToWorker and 5 more | 4, 8, 21, 23, 25, 27, 28, 33, 34, 58 | open |
| 27 | `parts/10-tracked-picks/04-pull-worker-picks.js` | 117 | scheduleLiveClockPoll, pollLiveGameClocks, afLivePull, afLiveRow, afLiveBlockHtml, raidLog, afReconcileBuckets, afPurgeZombieKeys and 3 more | 4, 8, 25, 26, 28, 31, 32, 58, 89, 92 | open |
| 28 | `parts/10-tracked-picks/05-render-tracker.js` | 86 | afRestorePicks, afResolveRenderedPick, renderTracker, g_trackerRendered, __afAutoFilter, __trackerRenderLimit | 4, 25, 26, 27, 31, 38, 58, 59, 85, 96 | open |
| 29 | `parts/10-tracked-picks/06-tracker-text.js` | 34 | trackerText, copyText, saveTrackerTextFile, openTrackerExportChooser, g_scrollLockY | 4, 23, 25, 33, 52, 58 | open |
| 30 | `parts/10-tracked-picks/07-tracker-fullscreen.js` | 148 | cs, alphaOf, isOpenStyle, stillOpen, sheetOf, opaque, isFullOverlay, lockedY and 16 more | 89, 122 | open |

## 11. Settling picks: win, loss, push

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 31 | `parts/11-settle-picks/01-actual-of.js` | 31 | afActualOf, afScoreOf, afResultText, settlePick, afScoreOk | 27, 28, 32, 55, 58, 96 | open |
| 32 | `parts/11-settle-picks/02-auto-settle.js` | 88 | afResultStatusForActual, afCountNow, afSettleLive, afDecidedStands, afFinalizeEarly, autoSettle, afOnNow, g_afSettleConflictSeen and 4 more | 4, 8, 23, 25, 27, 28, 31, 33, 58, 84 | open |
| 33 | `parts/11-settle-picks/03-open-manual-settle.js` | 34 | openManualSettle, reportText | 4, 21, 23, 25, 26, 28, 29, 32, 58, 81 | open |

## 12. Learner

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 34 | `parts/12-learner/01-take-thresholds.js` | 47 | noPlay, readTeam, computeModel, afShutWhy, afSoon, afTakeThresholds, loadWorkerThresholds, AF_MODEL_VERSION and 6 more | 4, 18, 22, 23, 35, 36, 37, 38, 58, 81 | open |
| 35 | `parts/12-learner/02-learn-record.js` | 64 | afEdgeBase, afLearnLoad, afLearnRecord, afSavedMap, afNewestSaved, afDqOf, afSavedPut, pullSavedPredictions and 4 more | 4, 7, 18, 25, 34, 36, 42, 58, 86, 89 | open |
| 36 | `parts/12-learner/03-league-trust-html.js` | 108 | afSavedRowsFor, afFinalOf, loadLeagueTrust, afTrustReady, afHoldOver, afTrustCame, afLeaguePausedWhy, afLeaguePauseGate and 9 more | 4, 8, 12, 18, 34, 35, 38, 58, 89, 96 | open |
| 37 | `parts/12-learner/04-change-log-html.js` | 26 | configText, changeLogHtml, brainHtml, ownGamesHtml, AF_MK_NAME | 4, 16, 18, 34, 38, 55, 58, 59, 82, 96 | open |
| 38 | `parts/12-learner/05-config-page-html.js` | 80 | debugHtml, healthHtml, afLearnRefresh, configPageHtml, g_afLearn | 5, 28, 34, 36, 37, 58, 59, 85, 89, 96 | open |

## 14. Auto Parlay

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 39 | `parts/14-auto-parlay/01-page-ap-modal.html` | 134 | #apModal, #apHead, #apClose, #apToolbar, #apLegsMinus, #apLegs, #apLegsPlus, #apDayWrap and 51 more | 41, 89 | open |
| 40 | `parts/14-auto-parlay/02-load.js` | 152 | $, sleep, esc, fin, clampInt, withTimeout, dayKeyOf, keyToOffset and 23 more | 41, 42, 43, 44, 46, 47, 49, 52, 53, 58 | open |
| 41 | `parts/14-auto-parlay/03-draw-leagues-all.js` | 157 | candFromPick, bestOfGame, dirOfCand, leagueTier, candKey, pickLabel, marketLabel, fmtPct and 15 more | 40, 42, 43, 45, 48, 49, 52, 53, 56, 58 | open |
| 42 | `parts/14-auto-parlay/04-discover.js` | 120 | discover, afDiagnostic, setErr, afBookAt, afPublishLegs, afSavedAtOf, afTrackedResult, afLinesOfState and 1 more | 1, 35, 40, 41, 43, 45, 47, 52, 58, 89 | open |
| 43 | `parts/14-auto-parlay/05-predict-one-once.js` 🔒 | 152 | predictOneOnce, apWaitAgain, predictOne, fillReady, fillSoon, normGrade, candidateKey, edgePct and 10 more | 40, 41, 42, 44, 46, 47, 52, 53, 58, 89 | open |
| 44 | `parts/14-auto-parlay/06-scan-day.js` | 149 | leagueCacheFresh, autoMarketCacheKey, autoFixtureFromGame, startAutoMarketPreflight, takeAutoMarketPreflight, prefetchAutoMarketsAhead, autoTotalMarketStatus, filterTotalMarketFixtures and 5 more | 8, 10, 12, 40, 41, 42, 43, 45, 46, 58 | open |
| 45 | `parts/14-auto-parlay/07-seed-available-games.js` 🔒 | 142 | seedAvailableGames, afLeaguesForDay, fetchFixtures, afSamePlayer, afMatchIdentity, getLines, histFor, guard and 3 more | 8, 9, 10, 11, 25, 41, 42, 46, 58, 89 | open |
| 46 | `parts/14-auto-parlay/08-predict-core.js` 🔒 | 141 | afH2HEvidence, afH2HGateReason, afFormEvidence, afDecideLeg, afPredictCore, afAvail, afMarketLines, autoAvailableMarketLabel and 5 more | 18, 40, 43, 44, 45, 47, 48, 49, 53, 58 | open |
| 47 | `parts/14-auto-parlay/09-render.js` | 208 | acquireWake, releaseWake, sigOfData, sigChanged, recheckSaved, lane, runLoop, pauseRun and 5 more | 35, 40, 41, 42, 43, 45, 46, 48, 52, 53 | open |
| 48 | `parts/14-auto-parlay/10-render-all-games.js` | 160 | lineOf, renderAllGames, _moved, candidates, addCandidate, availableMarketRows, isLocked, row and 1 more | 10, 12, 40, 41, 46, 49, 50, 51, 58, 89 | open |
| 49 | `parts/14-auto-parlay/11-render-book.js` | 139 | slipSnapshotKey, slipSel, renderBook, afParlayGroupCounts, slipStats, parlayText, bookBaseUrl, legName and 12 more | 40, 41, 46, 48, 50, 51, 52, 53, 89, 96 | open |
| 50 | `parts/14-auto-parlay/12-book-slip-now.js` | 145 | bookSafe, postBook, sortByKickoff, splitIsCorrect, legLine, bindCopyBox, bookSlip, bookSlipNow and 12 more | 40, 41, 43, 48, 49, 51, 52, 53, 87, 95 | open |
| 51 | `parts/14-auto-parlay/13-run-split.js` | 115 | rndLoad, rndSave, rndReset, multiKey, multiN, askGone, setMultiN, updateMultiHint and 12 more | 40, 41, 48, 49, 50, 52, 87, 95, 96 | open |
| 52 | `parts/14-auto-parlay/14-run-random.js` | 143 | runRandom, bindMulti, copyText, fallback, availableMap, openLeagues, closeLeagues, drawLeagues and 9 more | 8, 40, 41, 42, 43, 47, 49, 50, 51, 53 | open |
| 53 | `parts/14-auto-parlay/15-bind.js` | 186 | apAskNotifyOnce, apNotifyDone, openPanel, closePanel, clearAll, forgetAll, bind, setLegs and 9 more | 11, 40, 41, 43, 46, 47, 49, 50, 52, 89 | open |
| 54 | `parts/14-auto-parlay/16-lock-rank.js` | 146 | gradeRank, outcome, prob, newStats, slot, addRow, buildStats, score and 8 more | 23, 35, 42, 46, 81, 85, 86, 89, 91, 93 | open |

## 15. Results by match and reports

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 55 | `parts/15-results-and-reports/01-report-html.js` | 52 | reportHtml, _sevClass | 21, 25, 28, 31, 34, 37, 58, 59, 89, 96 | open |
| 56 | `parts/15-results-and-reports/02-results-by-match-1.js` | 157 | gradeScore, winOf, cmpPick, dayKey, dayLabel, badge, install, allRows and 10 more | 40, 41, 42, 43, 45, 46, 57, 81, 89, 96 | open |
| 57 | `parts/15-results-and-reports/03-results-by-match-2.js` | 39 | actualText, winPct, rows | 23, 28, 32, 38, 41, 55, 56, 58, 59, 96 | open |

## 16. Debug

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 58 | `parts/16-debug/01-engine-debug.js` 🔒 | 91 | isFiniteVal, afIsHcp, afHcpText, afLineText, afTableText, afPickText, afSideOfPick, trackerDebug and 37 more | 4, 18, 22, 25, 27, 28, 34, 35, 38, 45 | open |
| 59 | `parts/16-debug/02-debug-panel.js` | 81 | configHtml, log, clear, toggleFilter, copy, _render, open, close and 21 more | 1, 4, 8, 28, 38, 55, 58, 81, 89, 96 | open |

## 17. Phone app: messages, storage, refresh, cloud copy

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 60 | `parts/17-phone-app/01-refresh-fab.js` | 94 | clamp, vw, vh, place, saved, save, wait, refreshToNewest and 2 more | 89, 92, 96 | open |
| 61 | `parts/17-phone-app/02-app-notify.js` | 128 | cfg, saveCfg, txt, perm, swReg, show, api, keyBytes and 14 more | 23, 41, 49, 59, 85, 87, 89, 95, 96 | open |
| 62 | `parts/17-phone-app/03-app-fullbleed.js` | 32 | solid, bgOf, overlayAt, check, soon, start |  | open |
| 63 | `parts/17-phone-app/04-refresh-on-open.js` | 114 | touched, busy, held, offer, typing, reloadOnce, askWorker, check and 1 more | 40, 53, 87, 89, 92, 122 | open |

## 18. Look: colours, sizes, places

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 64 | `parts/18-look/01-engine-1-ffffff-dark-mode.css` | 323 |  | 41, 89, 96 | open |
| 65 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list.css` | 326 |  | 89, 96 | open |
| 66 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table.css` | 327 |  | 41, 96, 122 | open |
| 67 | `parts/18-look/04-engine-4-engine-alert-dark-mode.css` | 333 |  | 41, 96 | open |
| 68 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye.css` | 328 |  | 41 | open |
| 69 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel.css` | 313 |  | 41, 96 | open |
| 70 | `parts/18-look/07-theme.js` | 12 |  | 89, 96 | open |
| 71 | `parts/18-look/08-league-picker.css` | 18 |  |  | open |
| 72 | `parts/18-look/09-auto-parlay.css` | 357 |  | 41, 96 | open |
| 73 | `parts/18-look/10-learn-style.css` | 70 |  | 41, 96 | open |
| 74 | `parts/18-look/11-settle-style.css` | 86 |  | 96, 122 | open |
| 75 | `parts/18-look/12-phone-chrome-style.css` | 10 |  |  | open |
| 76 | `parts/18-look/13-bottom-gap-of-the-phone.js` | 26 | isStandalone, measureBottomGap, measureTopRed, toggleTop, all, init | 89, 96 | open |
| 77 | `parts/18-look/14-copy-confirm.js` | 12 |  |  | open |
| 78 | `parts/18-look/15-tracker-fullscreen.css` | 30 |  | 89, 96 | open |
| 79 | `parts/18-look/16-touch-area.css` | 27 |  | 89 | open |

## 20. Files that all six engines share

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 80 | `shared/absences.js` | 38 | pull, ready, id, find, ABSENCES_CFG, engineAbsences | 1, 14, 16, 85, 87, 92, 96 | open |
| 81 | `shared/af-formula.js` | 119 | fin, mean, sd, weights, spread, scores, part, halfOf and 16 more | 18, 25, 34, 40, 59, 116, 117, 130, 140, 142 | open |
| 82 | `shared/brain-watch.js` | 36 | pull, rows, BRAIN_WATCH_CFG, engineBrain | 1, 37, 38, 81, 87, 89 | open |
| 83 | `shared/data-quality.js` | 25 | make, count, pack, level, why, html, DataQuality | 18, 28, 41, 48, 85, 86 | open |
| 84 | `shared/decided.js` | 65 | num, grade, sure, forget, again, wait, game, Decided | 27, 32, 59, 81, 85, 95 | open |
| 85 | `shared/edge-lab.js` | 150 | num, miss, pct, sgn, time, played, tally, clv and 30 more | 12, 18, 22, 28, 38, 81, 86, 87, 89, 96 | open |
| 86 | `shared/games-used.js` | 51 | day, last, apart, rest, playedSince, season, recent, label and 7 more | 14, 15, 16, 19, 35, 43, 54, 55, 81, 85 | open |
| 87 | `shared/line-watch.js` | 192 | hard, half, noWhole, judge, open, stand, text, firstOf and 27 more | 2, 4, 7, 8, 25, 28, 85, 92, 95, 96 | open |
| 88 | `shared/look.css` | 153 |  | 41, 89, 96 | open |
| 89 | `shared/look.js` | 307 | $, esc, get, put, chosen, phoneDark, isDark, mark and 57 more | 1, 11, 38, 48, 54, 55, 56, 63, 85, 90 | open |
| 90 | `shared/match-open.js` | 64 | name, link, say, wait, open, choose, dayOf, start and 1 more | 28, 48, 53, 89 | open |
| 91 | `shared/one-rule.js` | 56 | num, need, count, form, agree, reach, hard, paint and 2 more | 25, 26, 35, 36, 38, 40, 41, 42, 43, 45 | open |
| 92 | `shared/phone-room.js` | 169 | open, rows, missing, noted, read, newest, mark, write and 11 more | 17, 20, 25, 27, 28, 49, 80, 81, 87, 89 | open |
| 93 | `shared/price-rule.js` | 27 | price, shut, keeps, key, list, of, PriceRule | 12, 18, 54, 81 | open |
| 94 | `shared/raid.js` | 77 | watch, end, say, wait, run, each, fetch, __fetchLimit and 1 more | 27, 89 | open |
| 95 | `shared/slip-book.js` | 140 | refused, no, say, why, noAnswer, keyOf, idOf, lineIn and 9 more | 26, 33, 34, 36, 49, 50, 51, 52, 87, 96 | open |
| 96 | `shared/table-view.js` | 79 | shown, num, edge, hcp, team, hcpPick, side, margin and 11 more | 11, 23, 28, 31, 36, 37, 49, 56, 59, 89 | open |

## 21. Server: its other files

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 97 | `worker/af-worker.js` | 113 | ownPagesOnly, ratingsRoute, appMirrorRoute, TT_LOCK, TT_PUSH_CFG, BUILD, CORS, json and 4 more | 99, 101, 102, 103, 105, 106, 108, 109, 110, 112 | open |
| 98 | `worker/book.js` | 56 | cleanSelections, bookReason, bookSelections, bookingLookup, MAX_BOOK_SELECTIONS, gateRefusal | 103, 106 | open |
| 99 | `worker/cb-fallback.js` 🔒 | 254 | snapshotAgeMs, cbNames, srNames, nameSim, teamSim, srCompactDay, srPair, sbMarketsFromCloudbet and 20 more | 97, 102, 106, 112, 126 | open |
| 100 | `worker/config-lab.js` | 14 | configLab, LAB, range, ruleName | 105 | open |
| 101 | `worker/engine-lock.js` | 108 | sha256Hex, hmacHex, sameHex, shortText, callerOf, soundCount, createEngineLock, key and 7 more | 97 | open |
| 102 | `worker/espn.js` 🔒 | 221 | normTeam, teamNames, rowsOf, validFinal, espnJson, fetchDay, fetchWeek, mergeRows and 35 more | 97, 99, 106, 111, 112, 142, 147 | open |
| 103 | `worker/gate.js` 🔒 | 175 | ownerOf, turnHolder, limitedAnswer, cleanState, gatePlace, gateStub, gateMode, sbGate and 20 more | 97, 98, 106 | open |
| 104 | `worker/league-trust.js` | 72 | wilson, tally, leagueStats, evaluateLeagues, leaguePaused, LEAGUE_TRUST_RULES, R, r3 | 105 | open |
| 105 | `worker/learn.js` | 215 | cleanDq, cleanFinal, cleanLearnRow, learnPost, savedPredictions, playedLine, settleLearn, scoreAt and 21 more | 97, 100, 104, 109, 111, 112 | open |
| 106 | `worker/legacy.js` 🔒 | 277 | leagueOfName, leagueOf, linesOnly, compactUpcoming, getText, putText, pageSizeFor, learnPageSize and 36 more | 97, 98, 99, 102, 103, 112 | open |
| 107 | `worker/lines-sport.js` | 22 | PREFIX, MAIN, READS, BLOCKED, SPORTY, CLOUD, SIDED, ENDED | 108, 124, 125, 130 | open |
| 108 | `worker/lines.js` | 62 | linesPath, linesNext, cloudbet, linesPage, linesTick, HOUR, piece, whole | 97, 107 | open |
| 109 | `worker/picks.js` | 155 | userOf, sbIdOf, cleanPick, movedOf, picksDelete, byHand, picksPost, picksGet and 9 more | 97, 105, 110, 111, 112 | open |
| 110 | `worker/push.js` | 156 | pushBucket, pushB64u, pushUnb64u, pushCat, pushHmac, pushLoad, pushChange, pushKeysOk and 17 more | 97, 109 | open |
| 111 | `worker/settle.js` | 42 | actualOf, scoreOf, verdict, finalsLookup, AF_MARKETS, MARKET_IDS, SIDES, VOID_WAIT_MS | 102, 105, 109, 130 | open |
| 112 | `worker/store.js` | 42 | hasStore, getJson, putJson, update, list, del, PREFIX | 97, 99, 102, 105, 106, 109, 126 | open |
| 113 | `worker/usage.js` | 41 | readUsage, usageRoute, backgroundAllowed, USAGE_CACHE_S, FREE_DAILY, BACKGROUND_CAP | 97 | open |

## 22. App: service worker and small pages

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 114 | `sw-app.js` | 125 | mine, relPath, keyOf, timed, savedCopy, isHome, sameBytes, roomLeft and 14 more |  | open |

## 23. Jobs and tools that run on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 115 | `tools/audit.mjs` | 59 | files, links, paths, map, at, SUBJECTS, PATHS, heads and 2 more | 119 | open |
| 116 | `tools/backtest-core.mjs` | 117 | leagueNumbers, rate, lastTen, lists, decideOld, truster, judge, replay and 19 more | 81, 117, 135, 140, 142, 145, 149 | open |
| 117 | `tools/backtest-job.mjs` | 32 | run, day, addBook, share, store | 81, 116, 138, 140, 145, 147, 153 | open |
| 118 | `tools/brain-open.mjs` | 44 | ROOT, odd, store, me, key, ssh, there, closed and 1 more | 138, 154, 155 | open |
| 119 | `tools/build.mjs` | 37 | pieces, lost, where, ROOT, read, targets, bodyOf, build | 115 | open |
| 120 | `tools/clock-jobs.mjs` | 4 | HOUR, JOBS | 121, 153 | open |
| 121 | `tools/clock.mjs` | 23 | late, main | 120, 155, 158 | open |
| 122 | `tools/engine-lock.client.js` | 172 | load, tok, save, clearTok, until, newer, open, css and 26 more | 1, 24, 30, 41, 49, 52, 63, 66, 74, 89 | open |
| 123 | `tools/honest-core.mjs` | 61 | honestAt, solve, walk, mean, score, report, table, RULE and 7 more | 130 | open |
| 124 | `tools/lines-core.mjs` | 201 | goOn, sportyRow, sportyMarkets, packSporty, packCloudbet, packScores, fairLine, look and 24 more | 107, 125, 126 | open |
| 125 | `tools/lines-job.mjs` | 52 | trouble, readScores, main, HOUR, scoreDays | 107, 124, 126, 138, 153, 155 | open |
| 126 | `tools/lines-names.mjs` | 14 | findGame, known, sportyHealth | 99, 112, 124, 125 | open |
| 127 | `tools/lock-inputs.mjs` 🔒 | 30 | read, lockedFiles, unread, check, root, sha, skip |  | open |
| 128 | `tools/locked-notes.mjs` | 62 | check, markdown, ROOT, at, load, bare, bareOf |  | open |
| 129 | `tools/money-core.mjs` | 44 | priceAt, moneyOf, priceRule, readDays, MONEY_DAYS, dayOf, paidFor, chanceOf and 2 more | 130 | open |
| 130 | `tools/own-job.mjs` | 22 | betsOf, run, LEARN | 81, 107, 111, 123, 129, 138, 147, 153 | open |
| 131 | `tools/past-lines-ask.mjs` | 7 | source | 135 | open |
| 132 | `tools/past-lines-job.mjs` | 14 | runLines | 133, 138, 147, 153 | open |
| 133 | `tools/past-lines.mjs` | 60 | side, rowOf, readLines, listed, readGames, joinGames, CORE, num and 8 more | 132, 135 | open |
| 134 | `tools/players-core.mjs` | 56 | squad, missing, absences, fit, judge, tonight, plays, marked and 6 more | 135 | open |
| 135 | `tools/players-job.mjs` | 36 | run, r4, looksOf | 116, 131, 133, 134, 136, 137, 138, 153, 155 | open |
| 136 | `tools/players-read.mjs` | 19 | minutes, readBox, readOut, readBoxes, SITE, column | 135, 137 | open |
| 137 | `tools/players-sport.mjs` | 15 | readTeam, misses, STEP, LEAGUES, appRows | 135, 136, 140, 147 | open |
| 138 | `tools/r2-store.mjs` | 26 | openStore | 117, 118, 125, 130, 132, 135, 139, 141, 142, 143 | open |
| 139 | `tools/ratings-bench.mjs` | 25 | bench, LATER_FROM, all, TRY, HOW, f | 138, 140, 141, 147, 153 | open |
| 140 | `tools/ratings-core.mjs` | 81 | prepare, track, blend, follow, TOTAL, SPORT, LEVEL, RATING and 3 more | 81, 116, 117, 137, 139, 141, 142, 149 | open |
| 141 | `tools/ratings-fit.mjs` | 61 | rowsOf, trust, beside, grid, lossOf, tune, weights, run and 5 more | 138, 139, 140, 147, 153 | open |
| 142 | `tools/ratings-job.mjs` | 63 | openOf, lastGames, rateNext, rateSince, runRatings, beside, ID, day and 4 more | 81, 102, 116, 138, 140, 147, 153 | open |
| 143 | `tools/room.mjs` | 25 | folderOf, folders, requests, run, DAY | 138, 153 | open |
| 144 | `tools/run-end.js` | 25 | runFault, endRun, watchOwn, FEW | 151 | open |
| 145 | `tools/scoreboard.mjs` | 38 | addCells, scoreboard, readCells, call, z, newCells, STEPS, newCalls and 2 more | 116, 117 | open |
| 146 | `tools/season-fill.mjs` | 13 | runFill | 138, 147, 153 | open |
| 147 | `tools/season-store.mjs` | 55 | packGame, source, readWeeks, fillLeague, SEASONS, sum, seasonOf, weeksOf and 3 more | 102, 117, 130, 132, 137, 139, 141, 142, 146, 149 | open |
| 148 | `tools/settings-core.mjs` | 160 | solve, fit, miss2, walk, row, sums, choose, holds and 29 more | 150 | open |
| 149 | `tools/settings-job.mjs` | 17 | bring, pair, load, plan | 116, 140, 147, 150, 153 | open |
| 150 | `tools/settings-run.mjs` | 24 | thread, main | 138, 148, 149 | open |
| 151 | `tools/shadow-run.js` | 123 | dryOf, serve, http, numberOf, ROOT, HORIZON_H, untilOf, TYPES and 3 more | 144, 158 | open |
| 152 | `tools/slate-report.mjs` | 35 | reasonOf, summary, tell, FAULT, day, list | 158 | open |

## 24. Timers on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 153 | `.github/workflows/backtest.yml` | 77 |  | 117, 120, 125, 130, 132, 135, 139, 141, 142, 143 | open |
| 154 | `.github/workflows/brain.yml` | 36 |  | 118 | open |
| 155 | `.github/workflows/clock.yml` | 80 |  | 118, 121, 125, 135 | open |
| 156 | `.github/workflows/deploy-af-worker.yml` | 131 |  |  | open |
| 157 | `.github/workflows/locked-inputs.yml` | 17 |  |  | open |
| 158 | `.github/workflows/shadow-run.yml` | 84 |  | 121, 151, 152 | open |
| 159 | `.github/workflows/tests.yml` | 158 |  |  | open |

## The paths between the files

Checked after all files are finished: follow one real game through every step.

| Path | From where to where | Subjects | Audit |
|---|---|---|---|
| path-1 | Open the page, unlock, change the sport | 01, 17, 20 | open |
| path-2 | League to the games of the day | 03, 04, 05 | open |
| path-3 | Chosen game to form, meetings, injuries and lines | 04, 05, 06, 08 | open |
| path-4 | Numbers to prediction and its reason | 06, 08, 09 | open |
| path-5 | Prediction to tracked pick, to the server and back | 09, 10, 21 | open |
| path-6 | Finished game to settled pick and Results | 04, 10, 11, 15 | open |
| path-7 | Settled picks to the learner to the next prediction | 08, 11, 12 | open |
| path-8 | Background brain to picks and messages | 08, 17, 21 | open |
| path-9 | Auto Parlay to slip to booking | 05, 09, 14, 20 | open |
| path-10 | Phone storage, cloud copy and bringing it back | 01, 10, 17, 21 | open |
| path-11 | Debug says the truth about every step | 04, 08, 11, 16 | open |
| path-12 | Timers, jobs and what they save on the server | 21, 23, 24 | open |
