# Map of this engine

Written by `node tools/audit.mjs --write`. Do not change it by hand.

The audit goes from number 1 to the last number. A file is finished after two clean audits in a row. When the file is changed, it opens again by itself.

170 files, 0 finished.

- **Works with**: the numbers of the files it shares names with, the closest first. Look at them when a fault leaves the file.
- 🔒: it holds a LOCKED INPUT part, which is changed only when the owner asks for it.

The big files `index.html` are joined from the parts by `node tools/build.mjs`; they are not in this list.

## 01. Start of the page: first safety, addresses, storage, buttons

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 1 | `parts/ORDER-index.html` | 280 | #time-limit-v1, #phone-room-v1, #af-formula-v1, #af-ratings-v1, #line-watch-v1, #slip-book-v1, #engine-one-rule-v1, #look-css and 29 more | 8, 42, 49, 59, 80, 81, 82, 90, 91, 130 | open |
| 2 | `parts/01-start/01-addresses.js` | 6 |  | 49, 88 | open |
| 3 | `parts/01-start/02-boot-errors.js` | 118 | spawnFatalTerminal, __betceoWatchdogError, __betceoWatchdogRejection, whenLoaded, __BETCEO_WATCHDOG_LOADED, __BETCEO_ENGINE_BOOT_SEEN, __BETCEO_FATAL_SHOWN, fetch | 22, 58, 91, 101 | open |
| 4 | `parts/01-start/03-boot.js` | 87 | afSyncBodyScrollLock, closeTrackerExportChooser, boot, __afOpenTracker, triggerTrackerMilitaryRaid, __BETCEO_ENGINE_BOOT_SEEN, TT | 11, 17, 21, 25, 26, 27, 29, 58, 59, 101 | open |
| 5 | `parts/01-start/04-on-click.js` | 14 |  | 38 | open |

## 03. Leagues and teams

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 6 | `parts/03-leagues-and-teams/01-league-picker.js` | 64 | init, opts, letterOf, label, render, measure, jump, open and 4 more | 90, 91 | open |

## 04. Where games, results and statistics come from

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 7 | `parts/04-data-sources/01-fetch-stats.js` 🔒 | 50 | fetchStats | 4, 11, 14, 17, 21, 22, 35, 49, 58, 88 | open |

## 05. Games of the day and betting lines

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 8 | `parts/05-games-and-lines/01-fetch-json.js` 🔒 | 111 | fetchJson, afUsageFmt, afUsageBadgeHtml, afUsageRefresh, afAddSportyId, afSportyIdCandidates, afSportyBookEventRef, afTimestampMs and 6 more | 1, 10, 11, 14, 27, 32, 41, 45, 58, 59 | open |
| 9 | `parts/05-games-and-lines/02-same-team-names.js` 🔒 | 36 | afTokenEditDistanceOne, afVerifiedSamePlayer | 21, 45 | open |
| 10 | `parts/05-games-and-lines/03-fetch-verified-prematch-event.js` 🔒 | 180 | afSportyParticipants, afSportyParticipantIds, afFetchVerifiedPrematchEvent, afFixtureFromEvent, afSportyListRows, afVerifiedEventFromRawListMarkets, afVerifiedEventFromFixtureSnapshot, afLineBookable and 2 more | 8, 11, 12, 13, 14, 21, 44, 45, 46, 48 | open |
| 11 | `parts/05-games-and-lines/04-load-fixtures.js` 🔒 | 95 | afFreshRestore, afHistoryEdited, clearInputs, onLeagueChange, watDayBounds, loadFixtures, onFixtureSelect, AF_LINE_IDS and 4 more | 4, 7, 8, 10, 13, 17, 21, 58, 90, 101 | open |
| 12 | `parts/05-games-and-lines/05-pick-main-line.js` 🔒 | 70 | afOutcomeActive, afIsQuarterLine, afOutcomeSide, afSpecLine, pickMainLine, afLinesFromMarkets, afLineBoxValue, afFillLineBoxes and 3 more | 10, 11, 13, 18, 21, 22, 25, 36, 41, 58 | open |
| 13 | `parts/05-games-and-lines/06-fetch-lines.js` 🔒 | 39 | afListYoung, fetchLines, afShowLines, AF_LIST_YOUNG_MS | 4, 10, 11, 12, 18, 21, 44, 58, 88 | open |

## 06. Last matches (form) and head to head

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 14 | `parts/06-form-and-meetings/01-load-match-data.js` 🔒 | 60 | afFetchHistory, afTeamGames, afMeetingRow, afFetchH2H, afLoadMatchData | 7, 8, 10, 16, 45, 49, 58, 80, 86, 90 | open |
| 15 | `parts/06-form-and-meetings/02-the-same-reading-as-the-engine.js` | 43 | parseCount, badCount, updateLabels, updateAll, afUpdateSampleCountLabels | 35, 86, 90, 91 | open |

## 08. The engine: the numbers behind a prediction

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 16 | `parts/08-engine/01-ratings.js` | 62 | afRatingsInstall, pull, ready, later, take, fresh, row, find and 4 more | 8, 14, 18, 22, 34, 35, 37, 46, 59, 80 | open |
| 17 | `parts/08-engine/02-request-run.js` | 61 | afHomeEligible, afOnlyShown, afShowPredicted, afRunPressed, afRequestRun, relabel, afBoundNames, afInvalidateMatchup and 6 more | 4, 7, 11, 21, 22, 23, 25, 36, 58, 90 | open |
| 18 | `parts/08-engine/03-predict-legs.js` 🔒 | 129 | effectiveEdge, afEdgeText, afProjText, afGradeOf, evaluate, afExpectedOpenTotalMarketIssues, afRunBlockReason, afRefreshLinesBeside and 6 more | 11, 12, 22, 25, 34, 35, 36, 46, 58, 81 | open |

## 09. Predict page: from the numbers to the pick

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 19 | `parts/09-predict/01-page-league-section.html` | 135 | #leagueSection, #leagueSelect, #fixtureSection, #fixtureToolbar, #fixturesTodayBtn, #fixturesTomorrowBtn, #fixtureSelectLabel, #fixtureSelect and 53 more | 86, 101 | open |
| 20 | `parts/09-predict/02-page-h2h-1-h-section.html` | 132 | #useFTH2HLabel, #aFTH2H, #useFTH2HAllowedLabel, #bFTH2H, #h2h1HSection, #use1HH2HLabel, #a1HH2H, #use1HH2HAllowedLabel and 17 more | 90, 94, 101 | open |
| 21 | `parts/09-predict/03-make-sections-collapsible.js` | 57 | normName, afTok, afFoldTok, statsSig, wilson, setVal, setTag, fmtDT and 15 more | 4, 7, 11, 12, 13, 17, 22, 25, 26, 58 | open |
| 22 | `parts/09-predict/04-run-engine.js` | 67 | runEngine, afH2HFromInputs, __afLastModel, __afHeld, afRatingsCame | 3, 4, 7, 12, 16, 17, 18, 21, 34, 58 | open |
| 23 | `parts/09-predict/05-render-rows.js` | 65 | explainDetails, afLockHistory, afLockOldChoose, afLockRankChoose, renderRows, g_tracker | 4, 17, 18, 21, 22, 26, 34, 54, 58, 101 | open |

## 10. Tracked Picks page

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 24 | `parts/10-tracked-picks/01-page-tracker-analytics-panel.html` | 100 | #trackedPicksWrap, #trackerAnalyticsPanel, #trackerEmpty, #trackedPicksTable, #trackedPicksBody, #trackerDeleteConfirm, #trackerDeleteConfirmText, #trackerDeleteCancelBtn and 21 more | 91, 101, 130 | open |
| 25 | `parts/10-tracked-picks/02-one-pick.js` | 105 | afMainLineOnly, trackerParse, trackerJoinUnread, trackerLoad, afEventTimeMs, archiveOldTrackedPicks, trackerSave, watDayKey and 5 more | 4, 18, 21, 26, 27, 28, 29, 35, 58, 88 | open |
| 26 | `parts/10-tracked-picks/03-track-picks.js` | 53 | trackPicks, afPickFingerprint, afAckSyncedPicks, afDelOut, afSendDeleted, afNoteDeleted, afSyncRetrySoon, syncPicksToWorker and 5 more | 4, 8, 21, 23, 25, 27, 28, 33, 34, 58 | open |
| 27 | `parts/10-tracked-picks/04-pull-worker-picks.js` | 117 | scheduleLiveClockPoll, pollLiveGameClocks, afLivePull, afLiveRow, afLiveBlockHtml, raidLog, afReconcileBuckets, afPurgeZombieKeys and 3 more | 4, 8, 21, 23, 25, 26, 28, 31, 32, 58 | open |
| 28 | `parts/10-tracked-picks/05-render-tracker.js` | 86 | afRestorePicks, afResolveRenderedPick, renderTracker, g_trackerRendered, __afAutoFilter, __trackerRenderLimit | 4, 25, 26, 27, 31, 38, 58, 59, 85, 101 | open |
| 29 | `parts/10-tracked-picks/06-tracker-text.js` | 34 | trackerText, copyText, saveTrackerTextFile, openTrackerExportChooser, g_scrollLockY | 4, 23, 25, 33, 52, 58 | open |
| 30 | `parts/10-tracked-picks/07-tracker-fullscreen.js` | 148 | cs, alphaOf, isOpenStyle, stillOpen, sheetOf, opaque, isFullOverlay, lockedY and 16 more | 90, 91, 130 | open |

## 11. Settling picks: win, loss, push

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 31 | `parts/11-settle-picks/01-actual-of.js` | 31 | afActualOf, afScoreOf, afResultText, settlePick, afScoreOk | 27, 28, 32, 55, 58, 101 | open |
| 32 | `parts/11-settle-picks/02-auto-settle.js` | 88 | afResultStatusForActual, afCountNow, afSettleLive, afDecidedStands, afFinalizeEarly, autoSettle, afOnNow, g_afSettleConflictSeen and 4 more | 4, 8, 23, 25, 27, 28, 31, 33, 58, 84 | open |
| 33 | `parts/11-settle-picks/03-open-manual-settle.js` | 34 | openManualSettle, reportText | 4, 21, 23, 25, 26, 28, 29, 32, 58, 81 | open |

## 12. Learner

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 34 | `parts/12-learner/01-take-thresholds.js` | 47 | noPlay, readTeam, computeModel, afShutWhy, afSoon, afTakeThresholds, loadWorkerThresholds, AF_MODEL_VERSION and 6 more | 4, 18, 22, 23, 35, 36, 37, 38, 58, 81 | open |
| 35 | `parts/12-learner/02-learn-record.js` | 64 | afEdgeBase, afLearnLoad, afLearnRecord, afSavedMap, afNewestSaved, afDqOf, afSavedPut, pullSavedPredictions and 4 more | 4, 7, 8, 18, 25, 34, 36, 42, 58, 86 | open |
| 36 | `parts/12-learner/03-league-trust-html.js` | 112 | afIdsOf, afSavedRowsFor, afFinalOf, loadLeagueTrust, afTrustReady, afHoldOver, afTrustCame, afLeaguePausedWhy and 10 more | 4, 8, 12, 17, 18, 34, 35, 38, 58, 101 | open |
| 37 | `parts/12-learner/04-change-log-html.js` | 26 | configText, changeLogHtml, brainHtml, ownGamesHtml, AF_MK_NAME | 4, 16, 18, 34, 38, 55, 58, 59, 82, 101 | open |
| 38 | `parts/12-learner/05-config-page-html.js` | 82 | debugHtml, healthHtml, afLearnRefresh, configPageHtml, g_afLearn | 5, 28, 34, 36, 37, 58, 59, 81, 85, 101 | open |

## 14. Auto Parlay

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 39 | `parts/14-auto-parlay/01-page-ap-modal.html` | 135 | #apModal, #apHead, #apClose, #apToolbar, #apLegsMinus, #apLegs, #apLegsPlus, #apDayWrap and 52 more | 41, 81 | open |
| 40 | `parts/14-auto-parlay/02-load.js` | 154 | $, sleep, esc, fin, clampInt, withTimeout, dayKeyOf, keyToOffset and 23 more | 41, 42, 43, 44, 46, 47, 49, 52, 53, 58 | open |
| 41 | `parts/14-auto-parlay/03-draw-leagues-all.js` | 172 | candFromPick, bestOfGame, dirOfCand, leagueTier, candKey, pickLabel, marketLabel, fmtPct and 16 more | 40, 42, 43, 45, 48, 49, 52, 53, 56, 58 | open |
| 42 | `parts/14-auto-parlay/04-discover.js` | 126 | discover, afDiagnostic, setErr, afPaidAt, afBookAt, afPublishLegs, afSavedAtOf, afTrackedResult and 2 more | 1, 23, 35, 40, 41, 43, 45, 47, 52, 58 | open |
| 43 | `parts/14-auto-parlay/05-predict-one-once.js` 🔒 | 152 | predictOneOnce, apWaitAgain, predictOne, fillReady, fillSoon, normGrade, candidateKey, edgePct and 10 more | 22, 40, 41, 42, 44, 46, 47, 52, 53, 58 | open |
| 44 | `parts/14-auto-parlay/06-scan-day.js` | 150 | leagueCacheFresh, autoMarketCacheKey, autoFixtureFromGame, startAutoMarketPreflight, takeAutoMarketPreflight, prefetchAutoMarketsAhead, autoTotalMarketStatus, filterTotalMarketFixtures and 5 more | 8, 10, 12, 13, 40, 41, 42, 43, 46, 58 | open |
| 45 | `parts/14-auto-parlay/07-seed-available-games.js` 🔒 | 142 | seedAvailableGames, afLeaguesForDay, fetchFixtures, afSamePlayer, afMatchIdentity, getLines, histFor, guard and 3 more | 8, 9, 10, 11, 12, 25, 41, 42, 46, 58 | open |
| 46 | `parts/14-auto-parlay/08-predict-core.js` 🔒 | 141 | afH2HEvidence, afH2HGateReason, afFormEvidence, afDecideLeg, afPredictCore, afAvail, afMarketLines, autoAvailableMarketLabel and 5 more | 18, 40, 43, 44, 45, 47, 48, 49, 53, 58 | open |
| 47 | `parts/14-auto-parlay/09-render.js` | 208 | acquireWake, releaseWake, sigOfData, sigChanged, recheckSaved, lane, runLoop, pauseRun and 5 more | 35, 40, 41, 42, 43, 45, 46, 48, 52, 53 | open |
| 48 | `parts/14-auto-parlay/10-render-all-games.js` | 162 | lineOf, renderAllGames, _moved, candidates, addCandidate, availableMarketRows, isLocked, row and 1 more | 10, 12, 40, 41, 46, 49, 50, 51, 58, 90 | open |
| 49 | `parts/14-auto-parlay/11-render-book.js` | 144 | slipSnapshotKey, slipSel, renderBook, afParlayGroupCounts, slipStats, parlayText, bookBaseUrl, legName and 13 more | 40, 41, 46, 48, 50, 51, 52, 53, 99, 101 | open |
| 50 | `parts/14-auto-parlay/12-book-slip-now.js` | 145 | bookSafe, postBook, sortByKickoff, splitIsCorrect, legLine, bindCopyBox, bookSlip, bookSlipNow and 12 more | 40, 41, 43, 48, 49, 51, 52, 53, 88, 99 | open |
| 51 | `parts/14-auto-parlay/13-run-split.js` | 115 | rndLoad, rndSave, rndReset, multiKey, multiN, askGone, setMultiN, updateMultiHint and 12 more | 40, 41, 48, 49, 50, 52, 88, 99, 101 | open |
| 52 | `parts/14-auto-parlay/14-run-random.js` | 145 | runRandom, bindMulti, copyText, fallback, availableMap, openLeagues, closeLeagues, drawLeagues and 9 more | 8, 40, 41, 42, 43, 47, 49, 50, 51, 53 | open |
| 53 | `parts/14-auto-parlay/15-bind.js` | 186 | apAskNotifyOnce, apNotifyDone, openPanel, closePanel, clearAll, forgetAll, bind, setLegs and 9 more | 11, 21, 40, 41, 43, 46, 47, 49, 50, 52 | open |
| 54 | `parts/14-auto-parlay/16-lock-rank.js` | 146 | gradeRank, outcome, prob, newStats, slot, addRow, buildStats, score and 8 more | 23, 35, 42, 46, 81, 85, 86, 90, 93, 96 | open |

## 15. Results by match and reports

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 55 | `parts/15-results-and-reports/01-report-html.js` | 52 | reportHtml, _sevClass | 21, 25, 28, 31, 34, 37, 38, 58, 59, 101 | open |
| 56 | `parts/15-results-and-reports/02-results-by-match-1.js` | 160 | gradeScore, winOf, cmpPick, dayKey, dayLabel, badge, install, allRows and 11 more | 4, 40, 41, 42, 43, 45, 46, 57, 90, 101 | open |
| 57 | `parts/15-results-and-reports/03-results-by-match-2.js` | 39 | actualText, winPct, rows | 23, 28, 32, 38, 41, 55, 56, 58, 59, 101 | open |

## 16. Debug

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 58 | `parts/16-debug/01-engine-debug.js` 🔒 | 91 | isFiniteVal, afIsHcp, afHcpText, afLineText, afTableText, afPickText, afSideOfPick, trackerDebug and 37 more | 4, 18, 22, 25, 27, 28, 34, 35, 38, 41 | open |
| 59 | `parts/16-debug/02-debug-panel.js` | 81 | configHtml, log, clear, toggleFilter, copy, _render, open, close and 21 more | 1, 4, 8, 28, 38, 55, 58, 81, 90, 101 | open |

## 17. Phone app: messages, storage, refresh, cloud copy

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 60 | `parts/17-phone-app/01-refresh-fab.js` | 94 | clamp, vw, vh, place, saved, save, wait, refreshToNewest and 2 more | 91, 94, 101 | open |
| 61 | `parts/17-phone-app/02-app-notify.js` | 131 | cfg, saveCfg, txt, perm, swReg, show, api, keyBytes and 14 more | 23, 41, 49, 59, 85, 88, 90, 97, 99, 101 | open |
| 62 | `parts/17-phone-app/03-app-fullbleed.js` | 32 | solid, bgOf, overlayAt, check, soon, start | 91 | open |
| 63 | `parts/17-phone-app/04-refresh-on-open.js` | 115 | touched, busy, held, offer, typing, reloadOnce, askWorker, check and 1 more | 40, 53, 88, 90, 94, 130 | open |

## 18. Look: colours, sizes, places

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 64 | `parts/18-look/01-engine-1-ffffff-dark-mode.css` | 323 |  | 41, 101 | open |
| 65 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list.css` | 326 |  | 91, 101 | open |
| 66 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table.css` | 327 |  | 41, 91, 99, 101, 130 | open |
| 67 | `parts/18-look/04-engine-4-engine-alert-dark-mode.css` | 333 |  | 41, 99, 101 | open |
| 68 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye.css` | 328 |  | 41, 99 | open |
| 69 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel.css` | 313 |  | 41, 99, 101 | open |
| 70 | `parts/18-look/07-theme.js` | 12 |  | 90, 101 | open |
| 71 | `parts/18-look/08-league-picker.css` | 18 |  | 99 | open |
| 72 | `parts/18-look/09-auto-parlay.css` | 357 |  | 41, 99, 101 | open |
| 73 | `parts/18-look/10-learn-style.css` | 70 |  | 41, 99, 101 | open |
| 74 | `parts/18-look/11-settle-style.css` | 86 |  | 91, 99, 101, 130 | open |
| 75 | `parts/18-look/12-phone-chrome-style.css` | 10 |  |  | open |
| 76 | `parts/18-look/13-bottom-gap-of-the-phone.js` | 26 | isStandalone, measureBottomGap, measureTopRed, toggleTop, all, init | 90, 91, 101 | open |
| 77 | `parts/18-look/14-copy-confirm.js` | 12 |  |  | open |
| 78 | `parts/18-look/15-tracker-fullscreen.css` | 30 |  | 101 | open |
| 79 | `parts/18-look/16-touch-area.css` | 27 |  | 90 | open |

## 20. Files that all six engines share

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 80 | `shared/absences.js` | 38 | pull, ready, id, find, ABSENCES_CFG, engineAbsences | 1, 14, 16, 85, 88, 94, 101 | open |
| 81 | `shared/af-formula.js` | 119 | fin, mean, sd, weights, spread, scores, part, halfOf and 16 more | 18, 25, 34, 38, 40, 124, 125, 141, 151, 153 | open |
| 82 | `shared/brain-watch.js` | 36 | pull, rows, BRAIN_WATCH_CFG, engineBrain | 1, 37, 38, 81, 87, 88 | open |
| 83 | `shared/data-quality.js` | 25 | make, count, pack, level, why, html, DataQuality | 18, 28, 41, 48, 85, 86 | open |
| 84 | `shared/decided.js` | 65 | num, grade, sure, forget, again, wait, game, Decided | 27, 32, 59, 81, 85, 99 | open |
| 85 | `shared/edge-lab.js` | 150 | num, miss, pct, sgn, time, played, tally, clv and 30 more | 12, 18, 22, 28, 38, 81, 86, 88, 90, 101 | open |
| 86 | `shared/games-used.js` | 51 | day, last, apart, rest, playedSince, season, recent, label and 7 more | 14, 15, 16, 19, 35, 43, 54, 55, 81, 85 | open |
| 87 | `shared/learner-honest.js` | 22 | last, lines, html, brain, LearnerHonest | 38, 81, 82, 101 | open |
| 88 | `shared/line-watch.js` | 209 | hard, half, noWhole, judge, open, stand, text, firstOf and 31 more | 2, 4, 7, 25, 28, 85, 94, 99, 101, 130 | open |
| 89 | `shared/look.css` | 87 |  | 41, 99, 101 | open |
| 90 | `shared/look.js` | 253 | $, esc, get, put, chosen, phoneDark, isDark, mark and 42 more | 1, 11, 17, 48, 54, 56, 59, 63, 85, 91 | open |
| 91 | `shared/match-list.js` | 60 | games, head, loading, known, row, draw, settle, choose and 4 more | 1, 3, 4, 6, 7, 11, 15, 17, 90, 101 | open |
| 92 | `shared/match-open.js` | 64 | name, link, say, wait, open, choose, dayOf, start and 1 more | 28, 48, 53, 90 | open |
| 93 | `shared/one-rule.js` | 58 | num, need, count, form, agree, reach, hard, paint and 2 more | 25, 26, 35, 36, 38, 40, 41, 42, 43, 45 | open |
| 94 | `shared/phone-room.js` | 169 | open, rows, missing, noted, read, newest, mark, write and 11 more | 17, 20, 25, 27, 28, 34, 35, 37, 38, 88 | open |
| 95 | `shared/price-receipt.js` | 50 | num, price, text, has, book, scope, side, why and 12 more | 1, 18, 26, 27, 28, 44, 45, 56, 88, 117 | open |
| 96 | `shared/price-rule.js` | 30 | price, shut, least, stops, key, list, of, PriceRule | 12, 18, 27, 36, 41, 42, 49, 54, 81 | open |
| 97 | `shared/push-all.js` | 51 | get, put, bytes, pathOf, own, awake, note, ask and 4 more | 49, 61, 90 | open |
| 98 | `shared/raid.js` | 75 | watch, end, say, wait, run, each, fetch, __fetchLimit and 1 more | 27, 101 | open |
| 99 | `shared/slip-book.js` | 159 | refused, no, say, why, noAnswer, keyOf, idOf, lineIn and 13 more | 26, 33, 36, 48, 49, 50, 51, 52, 88, 101 | open |
| 100 | `shared/slip-mix.js` | 54 | num, ev, allows, worth, pick, table, take, said and 5 more | 40, 47, 48, 53, 81, 85, 90 | open |
| 101 | `shared/table-view.js` | 88 | shown, num, edge, hcp, team, hcpPick, side, margin and 15 more | 4, 11, 23, 28, 31, 36, 37, 49, 56, 59 | open |

## 21. Server: its other files

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 102 | `worker/af-worker.js` | 115 | ownPagesOnly, ratingsRoute, appMirrorRoute, TT_LOCK, TT_PUSH_CFG, BUILD, CORS, json and 4 more | 107, 109, 110, 111, 113, 114, 116, 117, 118, 120 | open |
| 103 | `worker/book-lines.js` | 61 | sportyCopy, mainKey, market, joinLines, joinGames, TIE_MS, boxOf, group and 1 more | 104, 106, 107 | open |
| 104 | `worker/book-list.js` | 34 | withFair, eventOf, bookEvents, bookEvent, num, sportyOf, inList | 103, 106, 107, 114 | open |
| 105 | `worker/book.js` | 56 | cleanSelections, bookReason, bookSelections, bookingLookup, MAX_BOOK_SELECTIONS, gateRefusal | 111, 114 | open |
| 106 | `worker/books-sport.js` | 16 | OU, PREFIX, AHEAD_H, MARKETS, NAMES, SPORT_NAME, FULL, SUPER and 1 more | 103, 104, 107, 134 | open |
| 107 | `worker/books.js` | 221 | keep, bangbetPrices, bangbetGames, superbetPrices, superbetGames, ask, nextGames, round and 29 more | 102, 103, 104, 106, 113, 114, 135, 136, 141 | open |
| 108 | `worker/config-lab.js` | 14 | configLab, LAB, range, ruleName | 113 | open |
| 109 | `worker/engine-lock.js` | 108 | sha256Hex, hmacHex, sameHex, shortText, callerOf, soundCount, createEngineLock, key and 7 more | 102 | open |
| 110 | `worker/espn.js` 🔒 | 221 | normTeam, teamNames, rowsOf, validFinal, espnJson, fetchDay, fetchWeek, mergeRows and 35 more | 102, 114, 119, 120, 137, 153, 158 | open |
| 111 | `worker/gate.js` 🔒 | 175 | ownerOf, turnHolder, limitedAnswer, cleanState, gatePlace, gateStub, gateMode, sbGate and 20 more | 102, 105, 114 | open |
| 112 | `worker/league-trust.js` | 72 | wilson, tally, leagueStats, evaluateLeagues, leaguePaused, LEAGUE_TRUST_RULES, R, r3 | 113 | open |
| 113 | `worker/learn.js` | 221 | cleanDq, cleanFinal, cleanLearnRow, learnPost, savedPredictions, playedLine, settleLearn, scoreAt and 22 more | 102, 107, 108, 112, 117, 119, 120 | open |
| 114 | `worker/legacy.js` 🔒 | 275 | leagueOfName, leagueOf, linesOnly, compactUpcoming, getText, putText, pageSizeFor, learnPageSize and 35 more | 102, 104, 105, 107, 110, 111, 120 | open |
| 115 | `worker/lines-sport.js` | 15 | PREFIX, BLOCKED, SPORTY, SIDED, ENDED, OLD | 116, 135, 136, 141 | open |
| 116 | `worker/lines.js` | 21 | linesPage, linesBooks, JSON_TYPE, piece, whole, BOOK_SRC | 102, 115 | open |
| 117 | `worker/picks.js` | 156 | userOf, sbIdOf, cleanPick, movedOf, picksDelete, byHand, picksPost, picksGet and 9 more | 95, 102, 113, 118, 119, 120 | open |
| 118 | `worker/push.js` | 194 | pushBucket, pushB64u, pushUnb64u, pushCat, pushHmac, pushLoad, pushChange, pushKeysOk and 22 more | 102, 117 | open |
| 119 | `worker/settle.js` | 42 | actualOf, scoreOf, verdict, finalsLookup, AF_MARKETS, MARKET_IDS, SIDES, VOID_WAIT_MS | 110, 113, 117, 141 | open |
| 120 | `worker/store.js` | 42 | hasStore, getJson, putJson, update, list, del, PREFIX | 102, 110, 113, 114, 117, 137 | open |
| 121 | `worker/usage.js` | 41 | readUsage, usageRoute, backgroundAllowed, USAGE_CACHE_S, FREE_DAILY, BACKGROUND_CAP | 102 | open |

## 22. App: service worker and small pages

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 122 | `sw-app.js` | 143 | mine, relPath, keyOf, timed, savedCopy, isHome, sameBytes, roomLeft and 15 more |  | open |

## 23. Jobs and tools that run on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 123 | `tools/audit.mjs` | 70 | files, links, paths, map, front, at, SUBJECTS, PATHS and 4 more | 127 | open |
| 124 | `tools/backtest-core.mjs` | 117 | leagueNumbers, rate, lastFive, lists, decideOld, truster, judge, replay and 19 more | 81, 125, 146, 151, 153, 156, 160 | open |
| 125 | `tools/backtest-job.mjs` | 32 | run, day, addBook, share, store | 81, 124, 149, 151, 156, 158, 164 | open |
| 126 | `tools/brain-open.mjs` | 44 | ROOT, odd, store, me, key, ssh, there, closed and 1 more | 149, 165, 166 | open |
| 127 | `tools/build.mjs` | 38 | pieces, lost, where, ROOT, read, targets, bodyOf, build | 123, 164, 165, 166, 167, 168, 169, 170 | open |
| 128 | `tools/clock-jobs.mjs` | 4 | HOUR, JOBS | 129, 164 | open |
| 129 | `tools/clock.mjs` | 23 | late, main | 128, 166, 169 | open |
| 130 | `tools/engine-lock.client.js` | 173 | load, tok, save, clearTok, until, newer, open, css and 24 more | 1, 24, 30, 41, 49, 52, 63, 88, 90, 101 | open |
| 131 | `tools/ev-lab.mjs` | 62 | fairOf, bothPrices, measure, sum, lab, tellLab, LEVELS, BOOK_MARKS and 5 more | 141 | open |
| 132 | `tools/every-ten.mjs` | 19 | loop, EVERY_S, nextAt, run | 169 | open |
| 133 | `tools/honest-core.mjs` | 61 | honestAt, solve, walk, mean, score, report, table, RULE and 7 more | 141 | open |
| 134 | `tools/lines-check.mjs` | 39 | unpacked, gameOf, table, run, num, eventsIn | 106, 164 | open |
| 135 | `tools/lines-core.mjs` | 158 | sportyRow, sportyMarkets, packSporty, packBook, packScores, fairLine, look, turn and 20 more | 107, 115, 136 | open |
| 136 | `tools/lines-job.mjs` | 52 | trouble, readScores, main, HOUR, scoreDays | 107, 115, 135, 137, 149, 164, 166 | open |
| 137 | `tools/lines-names.mjs` | 22 | sportyHealth, findGame, TOL_MS, like, alike | 110, 120, 136 | open |
| 138 | `tools/lock-inputs.mjs` 🔒 | 30 | read, lockedFiles, unread, check, root, sha, skip |  | open |
| 139 | `tools/locked-notes.mjs` | 62 | check, markdown, ROOT, at, load, bare, bareOf |  | open |
| 140 | `tools/money-core.mjs` | 46 | priceAt, moneyOf, priceRule, readDays, MONEY_DAYS, BOOK_MARKS, dayOf, paidFor and 3 more | 141 | open |
| 141 | `tools/own-job.mjs` | 22 | betsOf, run, LEARN | 81, 107, 115, 119, 131, 133, 140, 149, 158, 164 | open |
| 142 | `tools/past-lines-ask.mjs` | 7 | source | 146 | open |
| 143 | `tools/past-lines-job.mjs` | 14 | runLines | 144, 149, 158, 164 | open |
| 144 | `tools/past-lines.mjs` | 60 | side, rowOf, readLines, listed, readGames, joinGames, CORE, num and 8 more | 143, 146 | open |
| 145 | `tools/players-core.mjs` | 56 | squad, missing, absences, fit, judge, tonight, plays, marked and 6 more | 146 | open |
| 146 | `tools/players-job.mjs` | 36 | run, r4, looksOf | 124, 142, 144, 145, 147, 148, 149, 164, 166 | open |
| 147 | `tools/players-read.mjs` | 19 | minutes, readBox, readOut, readBoxes, SITE, column | 146, 148 | open |
| 148 | `tools/players-sport.mjs` | 15 | readTeam, misses, STEP, LEAGUES, appRows | 146, 147, 151, 158 | open |
| 149 | `tools/r2-store.mjs` | 26 | openStore | 125, 126, 136, 141, 143, 146, 150, 152, 153, 154 | open |
| 150 | `tools/ratings-bench.mjs` | 25 | bench, LATER_FROM, all, TRY, HOW, f | 149, 151, 152, 158, 164 | open |
| 151 | `tools/ratings-core.mjs` | 81 | prepare, track, blend, follow, TOTAL, SPORT, LEVEL, RATING and 3 more | 81, 124, 125, 148, 150, 152, 153, 160 | open |
| 152 | `tools/ratings-fit.mjs` | 61 | rowsOf, trust, beside, grid, lossOf, tune, weights, run and 5 more | 149, 150, 151, 158, 164 | open |
| 153 | `tools/ratings-job.mjs` | 63 | openOf, lastGames, rateNext, rateSince, runRatings, beside, ID, day and 4 more | 81, 110, 124, 149, 151, 158, 164 | open |
| 154 | `tools/room.mjs` | 25 | folderOf, folders, requests, run, DAY | 149, 164 | open |
| 155 | `tools/run-end.js` | 25 | runFault, endRun, watchOwn, FEW | 162 | open |
| 156 | `tools/scoreboard.mjs` | 38 | addCells, scoreboard, readCells, call, z, newCells, STEPS, newCalls and 2 more | 124, 125 | open |
| 157 | `tools/season-fill.mjs` | 13 | runFill | 149, 158, 164 | open |
| 158 | `tools/season-store.mjs` | 55 | packGame, source, readWeeks, fillLeague, SEASONS, sum, seasonOf, weeksOf and 3 more | 110, 125, 141, 143, 148, 150, 152, 153, 157, 160 | open |
| 159 | `tools/settings-core.mjs` | 160 | solve, fit, miss2, walk, row, sums, choose, holds and 29 more | 161 | open |
| 160 | `tools/settings-job.mjs` | 17 | bring, pair, load, plan | 124, 151, 158, 161, 164 | open |
| 161 | `tools/settings-run.mjs` | 24 | thread, main | 149, 159, 160 | open |
| 162 | `tools/shadow-run.js` | 123 | dryOf, serve, http, numberOf, ROOT, HORIZON_H, untilOf, TYPES and 3 more | 155, 169 | open |
| 163 | `tools/slate-report.mjs` | 35 | reasonOf, summary, tell, FAULT, day, list | 169 | open |

## 24. Timers on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 164 | `.github/workflows/backtest.yml` | 84 |  | 125, 127, 128, 134, 136, 141, 143, 146, 150, 152 | open |
| 165 | `.github/workflows/brain.yml` | 38 |  | 126, 127 | open |
| 166 | `.github/workflows/clock.yml` | 83 |  | 126, 127, 129, 136, 146 | open |
| 167 | `.github/workflows/deploy-af-worker.yml` | 134 |  | 127 | open |
| 168 | `.github/workflows/locked-inputs.yml` | 19 |  | 127 | open |
| 169 | `.github/workflows/shadow-run.yml` | 93 |  | 127, 129, 132, 162, 163 | open |
| 170 | `.github/workflows/tests.yml` | 181 |  | 127 | open |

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
