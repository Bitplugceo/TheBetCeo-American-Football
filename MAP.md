# Map of this engine

Written by `node tools/audit.mjs --write`. Do not change it by hand.

The audit goes from number 1 to the last number. A file is finished after two clean audits in a row. When the file is changed, it opens again by itself.

247 files, 0 finished.

- **Works with**: the numbers of the files it shares names with, the closest first. Look at them when a fault leaves the file.
- 🔒: it holds a LOCKED INPUT part, which is changed only when the owner asks for it.

The big files `index.html` are joined from the parts by `node tools/build.mjs`; they are not in this list.

## 01. Start of the page: first safety, addresses, storage, buttons

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 1 | `parts/ORDER-index.html` | 335 | #time-limit-v1, #phone-room-v1, #af-formula-v1, #af-ratings-v1, #line-watch-v1, #slip-book-v1, #engine-one-rule-v1, #look-css and 29 more | 10, 57, 71, 89, 135, 136, 137, 145, 146, 202 | open |
| 2 | `parts/01-start/01-addresses.js` | 6 |  | 71, 143 | open |
| 3 | `parts/01-start/02-boot-errors-02.js` | 24 |  | 4, 29 | open |
| 4 | `parts/01-start/02-boot-errors.js` | 95 | spawnFatalTerminal, __betceoWatchdogError, __betceoWatchdogRejection, whenLoaded, __BETCEO_WATCHDOG_LOADED, __BETCEO_ENGINE_BOOT_SEEN, __BETCEO_FATAL_SHOWN, fetch | 3, 88, 146, 156 | open |
| 5 | `parts/01-start/03-boot.js` | 87 | afSyncBodyScrollLock, closeTrackerExportChooser, boot, __afOpenTracker, triggerTrackerMilitaryRaid, __BETCEO_ENGINE_BOOT_SEEN, TT | 14, 20, 28, 33, 34, 35, 38, 88, 89, 156 | open |
| 6 | `parts/01-start/04-on-click.js` | 14 |  | 49 | open |

## 03. Leagues and teams

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 7 | `parts/03-leagues-and-teams/01-league-picker.js` | 64 | init, opts, letterOf, label, render, measure, jump, open and 4 more | 145, 146 | open |

## 04. Where games, results and statistics come from

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 8 | `parts/04-data-sources/01-fetch-stats.js` 🔒 | 50 | fetchStats | 5, 14, 17, 20, 28, 29, 45, 71, 88, 143 | open |

## 05. Games of the day and betting lines

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 9 | `parts/05-games-and-lines/01-fetch-json-02.js` 🔒 | 30 | afTimestampMs, afUpcomingFixture, afSportyPrematchStatus | 12, 13, 55, 61, 63, 143 | open |
| 10 | `parts/05-games-and-lines/01-fetch-json.js` 🔒 | 82 | fetchJson, afUsageFmt, afUsageBadgeHtml, afUsageRefresh, afAddSportyId, afSportyIdCandidates, afSportyBookEventRef, _cache and 3 more | 1, 12, 13, 14, 17, 19, 34, 42, 88, 89 | open |
| 11 | `parts/05-games-and-lines/02-same-team-names.js` 🔒 | 36 | afTokenEditDistanceOne, afVerifiedSamePlayer | 28, 63 | open |
| 12 | `parts/05-games-and-lines/03-fetch-verified-prematch-event-02.js` 🔒 | 80 | afFixtureFromEvent, afSportyListRows, afVerifiedEventFromRawListMarkets, afVerifiedEventFromFixtureSnapshot, afLineBookable, afBucket, AF_HIST_TTL_MS | 9, 10, 13, 14, 15, 17, 28, 61, 63, 70 | open |
| 13 | `parts/05-games-and-lines/03-fetch-verified-prematch-event.js` 🔒 | 101 | afSportyParticipants, afSportyParticipantIds, afFetchVerifiedPrematchEvent | 9, 10, 12, 16, 61, 62, 65, 70, 77 | open |
| 14 | `parts/05-games-and-lines/04-load-fixtures.js` 🔒 | 95 | afFreshRestore, afHistoryEdited, clearInputs, onLeagueChange, watDayBounds, loadFixtures, onFixtureSelect, AF_LINE_IDS and 4 more | 5, 8, 10, 12, 16, 20, 28, 88, 145, 156 | open |
| 15 | `parts/05-games-and-lines/05-pick-main-line.js` 🔒 | 70 | afOutcomeActive, afIsQuarterLine, afOutcomeSide, afSpecLine, pickMainLine, afLinesFromMarkets, afLineBoxValue, afFillLineBoxes and 3 more | 12, 14, 16, 21, 22, 23, 28, 29, 33, 88 | open |
| 16 | `parts/05-games-and-lines/06-fetch-lines.js` 🔒 | 39 | afListYoung, fetchLines, afShowLines, AF_LIST_YOUNG_MS | 5, 13, 14, 15, 22, 28, 61, 88, 143 | open |

## 06. Last matches (form) and head to head

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 17 | `parts/06-form-and-meetings/01-load-match-data.js` 🔒 | 60 | afFetchHistory, afTeamGames, afMeetingRow, afFetchH2H, afLoadMatchData | 8, 10, 12, 19, 62, 71, 88, 135, 141, 145 | open |
| 18 | `parts/06-form-and-meetings/02-the-same-reading-as-the-engine.js` | 43 | parseCount, badCount, updateLabels, updateAll, afUpdateSampleCountLabels | 45, 141, 145, 146 | open |

## 08. The engine: the numbers behind a prediction

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 19 | `parts/08-engine/01-ratings.js` | 62 | afRatingsInstall, pull, ready, later, take, fresh, row, find and 4 more | 10, 17, 21, 29, 44, 45, 48, 64, 89, 135 | open |
| 20 | `parts/08-engine/02-request-run.js` | 61 | afHomeEligible, afOnlyShown, afShowPredicted, afRunPressed, afRequestRun, relabel, afBoundNames, afInvalidateMatchup and 6 more | 5, 8, 14, 28, 29, 30, 33, 47, 88, 145 | open |
| 21 | `parts/08-engine/03-predict-legs-02.js` | 45 | afPredictLegs | 15, 19, 22, 23, 29, 44, 45, 47, 64, 88 | open |
| 22 | `parts/08-engine/03-predict-legs.js` 🔒 | 87 | effectiveEdge, afEdgeText, afProjText, afGradeOf, evaluate, afExpectedOpenTotalMarketIssues, afRunBlockReason, afRefreshLinesBeside and 5 more | 14, 15, 16, 29, 32, 44, 45, 47, 88, 136 | open |
| 23 | `parts/08-engine/04-sportybet-first.js` | 88 | catalogue, legState, filterRows, guard, AF_SPORTY_FIRST | 15, 21, 71, 88, 145 | open |

## 09. Predict page: from the numbers to the pick

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 24 | `parts/09-predict/01-page-league-section-02.html` | 63 | #marketSection, #mAutoTag, #marketAutoStatus, #marketCoreGrid, #ftMarketCell, #ftMarketLabel, #ftMarket, #h1MarketCell and 37 more | 141, 156 | open |
| 25 | `parts/09-predict/01-page-league-section.html` | 73 | #leagueSection, #leagueSelect, #fixtureSection, #fixtureToolbar, #fixturesTodayBtn, #fixturesTomorrowBtn, #fixtureSelectLabel, #fixtureSelect and 8 more | 156 | open |
| 26 | `parts/09-predict/02-page-h2h-1-h-section-02.html` | 66 | #trackerModal, #trackerHeadTitle, #trackerStatusLabel, #trackerAutoParlayBtn, #trackerMilitaryRaidBtn, #trackerConfigBtn, #trackerCopyDataBtn, #engineHealthBatteryWrap and 4 more |  | open |
| 27 | `parts/09-predict/02-page-h2h-1-h-section.html` | 67 | #useFTH2HLabel, #aFTH2H, #useFTH2HAllowedLabel, #bFTH2H, #h2h1HSection, #use1HH2HLabel, #a1HH2H, #use1HH2HAllowedLabel and 5 more | 145, 149, 156 | open |
| 28 | `parts/09-predict/03-make-sections-collapsible.js` | 57 | normName, afTok, afFoldTok, statsSig, wilson, setVal, setTag, fmtDT and 15 more | 5, 8, 14, 15, 16, 20, 29, 33, 34, 88 | open |
| 29 | `parts/09-predict/04-run-engine.js` | 67 | runEngine, afH2HFromInputs, __afLastModel, __afHeld, afRatingsCame | 3, 5, 8, 15, 19, 20, 22, 28, 44, 88 | open |
| 30 | `parts/09-predict/05-render-rows.js` | 65 | explainDetails, afLockHistory, afLockOldChoose, afLockRankChoose, renderRows, g_tracker | 5, 20, 22, 28, 29, 34, 44, 81, 88, 156 | open |

## 10. Tracked Picks page

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 31 | `parts/10-tracked-picks/01-page-tracker-analytics-panel.html` | 100 | #trackedPicksWrap, #trackerAnalyticsPanel, #trackerEmpty, #trackedPicksTable, #trackedPicksBody, #trackerDeleteConfirm, #trackerDeleteConfirmText, #trackerDeleteCancelBtn and 21 more | 146, 156, 202 | open |
| 32 | `parts/10-tracked-picks/02-one-pick-02.js` | 47 | afOnePick | 22, 30, 33, 34, 37, 44, 45, 47, 88, 143 | open |
| 33 | `parts/10-tracked-picks/02-one-pick.js` | 59 | afMainLineOnly, trackerParse, trackerJoinUnread, trackerLoad, afEventTimeMs, archiveOldTrackedPicks, trackerSave, watDayKey and 4 more | 5, 28, 34, 35, 36, 37, 38, 62, 83, 88 | open |
| 34 | `parts/10-tracked-picks/03-track-picks.js` | 53 | trackPicks, afPickFingerprint, afAckSyncedPicks, afDelOut, afSendDeleted, afNoteDeleted, afSyncRetrySoon, syncPicksToWorker and 5 more | 5, 10, 28, 30, 32, 33, 35, 36, 37, 88 | open |
| 35 | `parts/10-tracked-picks/04-pull-worker-picks-02.js` | 31 | pullWorkerPicks, __afPullFailed | 5, 10, 28, 30, 33, 34, 36, 37, 42, 88 | open |
| 36 | `parts/10-tracked-picks/04-pull-worker-picks.js` | 87 | scheduleLiveClockPoll, pollLiveGameClocks, afLivePull, afLiveRow, afLiveBlockHtml, raidLog, afReconcileBuckets, afPurgeZombieKeys and 1 more | 5, 10, 30, 33, 34, 35, 37, 41, 42, 88 | open |
| 37 | `parts/10-tracked-picks/05-render-tracker.js` | 86 | afRestorePicks, afResolveRenderedPick, renderTracker, g_trackerRendered, __afAutoFilter, __trackerRenderLimit | 5, 33, 34, 35, 36, 49, 88, 89, 140, 156 | open |
| 38 | `parts/10-tracked-picks/06-tracker-text.js` | 34 | trackerText, copyText, saveTrackerTextFile, openTrackerExportChooser, g_scrollLockY | 5, 30, 33, 43, 78, 88 | open |
| 39 | `parts/10-tracked-picks/07-tracker-fullscreen-02.js` | 48 | check, consider, queue, install, __v4Fullscreen | 40, 145, 146 | open |
| 40 | `parts/10-tracked-picks/07-tracker-fullscreen.js` | 101 | cs, alphaOf, isOpenStyle, stillOpen, sheetOf, opaque, isFullOverlay, lockedY and 11 more | 39, 145, 202 | open |

## 11. Settling picks: win, loss, push

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 41 | `parts/11-settle-picks/01-actual-of.js` | 31 | afActualOf, afScoreOf, afResultText, settlePick, afScoreOk | 35, 36, 37, 42, 83, 88, 156 | open |
| 42 | `parts/11-settle-picks/02-auto-settle.js` | 88 | afResultStatusForActual, afCountNow, afSettleLive, afDecidedStands, afFinalizeEarly, autoSettle, afOnNow, g_afSettleConflictSeen and 4 more | 5, 10, 30, 33, 35, 36, 37, 41, 88, 139 | open |
| 43 | `parts/11-settle-picks/03-open-manual-settle.js` | 34 | openManualSettle, reportText | 5, 28, 30, 33, 34, 37, 38, 42, 88, 136 | open |

## 12. Learner

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 44 | `parts/12-learner/01-take-thresholds.js` | 47 | noPlay, readTeam, computeModel, afShutWhy, afSoon, afTakeThresholds, loadWorkerThresholds, AF_MODEL_VERSION and 6 more | 5, 21, 22, 29, 30, 45, 47, 48, 49, 88 | open |
| 45 | `parts/12-learner/02-learn-record.js` | 64 | afEdgeBase, afLearnLoad, afLearnRecord, afSavedMap, afNewestSaved, afDqOf, afSavedPut, pullSavedPredictions and 4 more | 5, 8, 10, 22, 32, 44, 47, 56, 88, 141 | open |
| 46 | `parts/12-learner/03-league-trust-html-02.js` | 15 | afLearnFlush | 10, 22, 44, 45, 47, 154 | open |
| 47 | `parts/12-learner/03-league-trust-html.js` | 98 | afIdsOf, afSavedRowsFor, afFinalOf, loadLeagueTrust, afTrustReady, afHoldOver, afTrustCame, afLeaguePausedWhy and 9 more | 5, 10, 20, 21, 22, 44, 45, 49, 88, 156 | open |
| 48 | `parts/12-learner/04-change-log-html.js` | 26 | configText, changeLogHtml, brainHtml, ownGamesHtml, AF_MK_NAME | 5, 19, 22, 44, 49, 83, 88, 89, 137, 156 | open |
| 49 | `parts/12-learner/05-config-page-html.js` | 82 | debugHtml, healthHtml, afLearnRefresh, configPageHtml, g_afLearn | 6, 37, 44, 47, 48, 88, 89, 136, 140, 156 | open |

## 14. Auto Parlay

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 50 | `parts/14-auto-parlay/01-page-ap-modal-02.html` | 51 | #apMultiPanel, #apMultiTitle, #apMultiX, #apMultiLbl, #apMultiMinus, #apMultiN, #apMultiPlus, #apMultiGo and 23 more | 54 | open |
| 51 | `parts/14-auto-parlay/01-page-ap-modal.html` | 85 | #apModal, #apHead, #apClose, #apToolbar, #apLegsMinus, #apLegs, #apLegsPlus, #apDayWrap and 21 more | 136 | open |
| 52 | `parts/14-auto-parlay/02-load-02.js` | 63 | idbPut, idbGet, idbFlush, save, hydrateFromIdb, gradeRank, abGrade, autoBookOk and 4 more | 53, 55, 56, 57, 58, 61, 64, 71, 79, 88 | open |
| 53 | `parts/14-auto-parlay/02-load.js` | 92 | $, sleep, esc, fin, clampInt, withTimeout, dayKeyOf, keyToOffset and 11 more | 52, 59, 61, 68, 69, 71, 72, 74, 77, 80 | open |
| 54 | `parts/14-auto-parlay/03-draw-leagues-all-02.js` | 79 | drawLeaguesAll, leagueLabel, discoveryCoverageWarning, apToDay, byName, letter | 10, 36, 50, 53, 55, 57, 58, 59, 63, 86 | open |
| 55 | `parts/14-auto-parlay/03-draw-leagues-all.js` | 94 | candFromPick, bestOfGame, dirOfCand, leagueTier, candKey, pickLabel, marketLabel, fmtPct and 10 more | 9, 52, 54, 58, 63, 70, 72, 78, 79, 88 | open |
| 56 | `parts/14-auto-parlay/04-discover-02.js` | 47 | afSavedAtOf, afTrackedResult, afLinesOfState, afSavedResult | 30, 45, 47, 52, 55, 57, 58, 59, 62, 88 | open |
| 57 | `parts/14-auto-parlay/04-discover.js` | 80 | discover, afDiagnostic, setErr, afPaidAt, afBookAt, afPublishLegs | 1, 52, 53, 54, 56, 58, 59, 61, 63, 66 | open |
| 58 | `parts/14-auto-parlay/05-predict-one-once-02.js` 🔒 | 61 | fillReady, fillSoon, normGrade, candidateKey, edgePct, h2hPass, afSelectLock, pruneAutoMarketCache and 6 more | 29, 30, 32, 52, 55, 59, 61, 64, 79, 88 | open |
| 59 | `parts/14-auto-parlay/05-predict-one-once.js` | 92 | predictOneOnce, apWaitAgain, predictOne, fillTurn | 53, 54, 55, 56, 57, 58, 61, 64, 66, 68 | open |
| 60 | `parts/14-auto-parlay/06-scan-day-02.js` | 52 | scanDay, lane, marketLane, __afScanOrder | 53, 55, 58, 61, 63, 79, 88, 150 | open |
| 61 | `parts/14-auto-parlay/06-scan-day.js` | 99 | leagueCacheFresh, autoMarketCacheKey, autoFixtureFromGame, startAutoMarketPreflight, takeAutoMarketPreflight, prefetchAutoMarketsAhead, autoTotalMarketStatus, filterTotalMarketFixtures and 2 more | 9, 12, 13, 15, 16, 53, 58, 59, 60, 64 | open |
| 62 | `parts/14-auto-parlay/07-seed-available-games-02.js` 🔒 | 66 | afMatchIdentity, getLines, histFor, guard, trackIt, afH2HRequiredHits, afH2HLatest | 13, 15, 17, 22, 28, 30, 33, 64, 65, 88 | open |
| 63 | `parts/14-auto-parlay/07-seed-available-games.js` 🔒 | 77 | seedAvailableGames, afLeaguesForDay, fetchFixtures, afSamePlayer | 9, 10, 11, 12, 14, 54, 55, 57, 58, 88 | open |
| 64 | `parts/14-auto-parlay/08-predict-core-02.js` 🔒 | 93 | afPredictCore, afAvail, afMarketLines, autoAvailableMarketLabel, afSameBookSelection, afFreshBookPick, pendingFor, scopeGames | 52, 58, 59, 61, 62, 66, 68, 71, 79, 88 | open |
| 65 | `parts/14-auto-parlay/08-predict-core.js` | 49 | afH2HEvidence, afH2HGateReason, afFormEvidence, afDecideLeg, __afEngineBridge | 13, 21, 22, 29, 30, 58, 62, 81, 88, 148 | open |
| 66 | `parts/14-auto-parlay/09-render-02.js` | 57 | runLoop, pauseRun, counts | 45, 53, 54, 57, 59, 64, 68, 77, 79, 80 | open |
| 67 | `parts/14-auto-parlay/09-render-03.js` | 80 | render, markSeg | 53, 54, 70, 72, 143, 155 | open |
| 68 | `parts/14-auto-parlay/09-render.js` | 73 | acquireWake, releaseWake, sigOfData, sigChanged, recheckSaved, lane, _wakeGen, AP_RECHECK_MS | 53, 59, 62, 64, 66, 79, 88, 143 | open |
| 69 | `parts/14-auto-parlay/10-render-all-games-02.js` | 83 | availableMarketRows, isLocked, row, makeSlipSnapshot | 15, 53, 54, 55, 64, 70, 72, 74, 88, 145 | open |
| 70 | `parts/14-auto-parlay/10-render-all-games.js` | 80 | lineOf, renderAllGames, _moved, candidates, addCandidate | 12, 13, 53, 55, 58, 64, 67, 69, 71, 88 | open |
| 71 | `parts/14-auto-parlay/11-render-book-02.js` | 54 | preflightLegs, poolMap, worker, afPriceNow, afBookRows, afOwnSide, validateLegs | 1, 2, 53, 64, 72, 74, 75, 78, 79, 154 | open |
| 72 | `parts/14-auto-parlay/11-render-book.js` | 91 | slipSnapshotKey, slipSel, renderBook, afParlayGroupCounts, slipStats, parlayText, bookBaseUrl, legName and 6 more | 53, 55, 69, 71, 73, 74, 76, 78, 79, 156 | open |
| 73 | `parts/14-auto-parlay/12-book-slip-now-02.js` | 49 | bkLoad, codesLostHtml, bkSave, bkKeep, bkCut, bkAdd, bkReset, openGames and 2 more | 54, 72, 74, 76, 78, 149, 156 | open |
| 74 | `parts/14-auto-parlay/12-book-slip-now.js` | 97 | bookSafe, postBook, sortByKickoff, splitIsCorrect, legLine, bindCopyBox, bookSlip, bookSlipNow and 2 more | 53, 55, 71, 72, 73, 75, 76, 78, 79, 154 | open |
| 75 | `parts/14-auto-parlay/13-run-split-02.js` | 31 | runSplit | 53, 70, 71, 72, 74, 76, 78, 143, 154 | open |
| 76 | `parts/14-auto-parlay/13-run-split.js` | 85 | rndLoad, rndSave, rndReset, multiKey, multiN, askGone, setMultiN, updateMultiHint and 11 more | 54, 69, 70, 71, 72, 73, 74, 75, 78, 156 | open |
| 77 | `parts/14-auto-parlay/14-run-random-02.js` | 45 | apIntentSet, apIntentClear, apIntentGet, apAutoResume, apAutoResumeSoon, AF_AP_INTENT_MAX_MS, AF_AP_NOTIFY_ASKED_KEY | 13, 47, 53, 57, 58, 59, 66, 78, 79, 80 | open |
| 78 | `parts/14-auto-parlay/14-run-random.js` | 101 | runRandom, bindMulti, copyText, fallback, availableMap, openLeagues, closeLeagues, drawLeagues and 2 more | 10, 38, 45, 55, 71, 72, 73, 74, 76, 79 | open |
| 79 | `parts/14-auto-parlay/15-bind-02.js` | 88 | bindLeagueAZ, jump, go, init, TTAutoParlay, TTAP | 52, 55, 58, 64, 66, 68, 72, 77, 78, 80 | open |
| 80 | `parts/14-auto-parlay/15-bind.js` | 99 | apAskNotifyOnce, apNotifyDone, openPanel, closePanel, clearAll, forgetAll, bind, setLegs and 3 more | 37, 53, 55, 58, 66, 77, 78, 79, 95, 145 | open |
| 81 | `parts/14-auto-parlay/16-lock-rank-02.js` | 46 | decide, choose, describe, LockRankV1 | 30, 45, 65, 82, 145, 148 | open |
| 82 | `parts/14-auto-parlay/16-lock-rank.js` | 101 | gradeRank, outcome, prob, newStats, slot, addRow, buildStats, score and 4 more | 57, 81, 136, 140, 141, 145, 151 | open |

## 15. Results by match and reports

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 83 | `parts/15-results-and-reports/01-report-html.js` | 52 | reportHtml, _sevClass | 28, 33, 37, 41, 44, 48, 49, 88, 89, 156 | open |
| 84 | `parts/15-results-and-reports/02-results-by-match-1-02.js` | 53 | allRows, oneEach, build, put, render | 54, 85, 86, 145, 150, 156 | open |
| 85 | `parts/15-results-and-reports/02-results-by-match-1-03.js` | 53 | save, open, close, addButton, __rvRepaint, ResultsView, installResultsView | 5, 54, 84, 86, 87, 145, 156 | open |
| 86 | `parts/15-results-and-reports/02-results-by-match-1.js` | 56 | gradeScore, winOf, cmpPick, dayKey, dayLabel, badge, install | 53, 54, 57, 59, 63, 64, 84, 85, 136, 145 | open |
| 87 | `parts/15-results-and-reports/03-results-by-match-2.js` | 39 | actualText, winPct, rows | 30, 37, 42, 49, 54, 83, 85, 88, 89, 156 | open |

## 16. Debug

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 88 | `parts/16-debug/01-engine-debug.js` 🔒 | 91 | isFiniteVal, afIsHcp, afHcpText, afLineText, afTableText, afPickText, afSideOfPick, trackerDebug and 37 more | 5, 14, 22, 29, 33, 37, 44, 45, 49, 55 | open |
| 89 | `parts/16-debug/02-debug-panel.js` | 81 | configHtml, log, clear, toggleFilter, copy, _render, open, close and 21 more | 1, 5, 10, 37, 49, 83, 88, 136, 145, 156 | open |

## 17. Phone app: messages, storage, refresh, cloud copy

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 90 | `parts/17-phone-app/01-refresh-fab.js` | 94 | clamp, vw, vh, place, saved, save, wait, refreshToNewest and 2 more | 146, 149, 156 | open |
| 91 | `parts/17-phone-app/02-app-notify-02.js` | 31 | appNotifyPanel | 89, 92, 140, 145, 156 | open |
| 92 | `parts/17-phone-app/02-app-notify.js` | 101 | cfg, saveCfg, txt, perm, swReg, show, api, keyBytes and 13 more | 30, 55, 71, 91, 143, 152, 154, 156 | open |
| 93 | `parts/17-phone-app/03-app-fullbleed.js` | 32 | solid, bgOf, overlayAt, check, soon, start | 146 | open |
| 94 | `parts/17-phone-app/04-refresh-on-open-02.js` | 15 | __refreshOnOpen | 95 | open |
| 95 | `parts/17-phone-app/04-refresh-on-open.js` | 101 | touched, busy, held, offer, typing, reloadOnce, askWorker, check | 53, 80, 94, 143, 145, 149, 202 | open |

## 18. Look: colours, sizes, places

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 96 | `parts/18-look/01-engine-1-ffffff-dark-mode-02.css` | 85 |  | 156 | open |
| 97 | `parts/18-look/01-engine-1-ffffff-dark-mode-03.css` | 71 |  | 54, 156 | open |
| 98 | `parts/18-look/01-engine-1-ffffff-dark-mode-04.css` | 101 |  | 54, 156 | open |
| 99 | `parts/18-look/01-engine-1-ffffff-dark-mode-05.css` | 7 |  | 156 | open |
| 100 | `parts/18-look/01-engine-1-ffffff-dark-mode.css` | 63 |  | 156 | open |
| 101 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-02.css` | 88 |  | 156 | open |
| 102 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-03.css` | 76 |  | 146, 156 | open |
| 103 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-04.css` | 68 |  | 156 | open |
| 104 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list.css` | 97 |  | 156 | open |
| 105 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-02.css` | 64 |  | 54, 156 | open |
| 106 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-03.css` | 95 |  | 154, 156 | open |
| 107 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-04.css` | 101 |  | 146, 156, 202 | open |
| 108 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-05.css` | 12 |  |  | open |
| 109 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table.css` | 59 |  |  | open |
| 110 | `parts/18-look/04-engine-4-engine-alert-dark-mode-02.css` | 93 |  | 156 | open |
| 111 | `parts/18-look/04-engine-4-engine-alert-dark-mode-03.css` | 96 |  | 54, 156 | open |
| 112 | `parts/18-look/04-engine-4-engine-alert-dark-mode-04.css` | 46 |  | 154, 156 | open |
| 113 | `parts/18-look/04-engine-4-engine-alert-dark-mode.css` | 101 |  |  | open |
| 114 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-02.css` | 96 |  | 54 | open |
| 115 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-03.css` | 82 |  | 54, 154 | open |
| 116 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-04.css` | 100 |  |  | open |
| 117 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye.css` | 53 |  |  | open |
| 118 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-02.css` | 68 |  | 54, 154 | open |
| 119 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-03.css` | 68 |  | 54, 154 | open |
| 120 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-04.css` | 80 |  | 154, 156 | open |
| 121 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel.css` | 100 |  | 54, 156 | open |
| 122 | `parts/18-look/07-theme.js` | 12 |  | 145, 156 | open |
| 123 | `parts/18-look/08-league-picker.css` | 18 |  | 154 | open |
| 124 | `parts/18-look/09-auto-parlay-02.css` | 98 |  | 54, 156 | open |
| 125 | `parts/18-look/09-auto-parlay-03.css` | 100 |  | 156 | open |
| 126 | `parts/18-look/09-auto-parlay-04.css` | 74 |  | 54, 154, 156 | open |
| 127 | `parts/18-look/09-auto-parlay.css` | 88 |  | 54, 156 | open |
| 128 | `parts/18-look/10-learn-style.css` | 70 |  | 54, 154, 156 | open |
| 129 | `parts/18-look/11-settle-style.css` | 86 |  | 146, 154, 156, 202 | open |
| 130 | `parts/18-look/12-phone-chrome-style.css` | 10 |  |  | open |
| 131 | `parts/18-look/13-bottom-gap-of-the-phone.js` | 26 | isStandalone, measureBottomGap, measureTopRed, toggleTop, all, init | 145, 146, 156 | open |
| 132 | `parts/18-look/14-copy-confirm.js` | 12 |  |  | open |
| 133 | `parts/18-look/15-tracker-fullscreen.css` | 30 |  | 156 | open |
| 134 | `parts/18-look/16-touch-area.css` | 27 |  | 145 | open |

## 20. Files that all six engines share

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 135 | `shared/absences.js` | 38 | pull, ready, id, find, ABSENCES_CFG, engineAbsences | 1, 17, 19, 140, 143, 149, 156 | open |
| 136 | `shared/af-formula.js` | 119 | fin, mean, sd, weights, spread, scores, part, halfOf and 16 more | 22, 33, 44, 49, 53, 194, 197, 215, 225, 227 | open |
| 137 | `shared/brain-watch.js` | 36 | pull, rows, BRAIN_WATCH_CFG, engineBrain | 1, 48, 49, 136, 142, 143 | open |
| 138 | `shared/data-quality.js` | 25 | make, count, pack, level, why, html, DataQuality | 21, 37, 55, 69, 140, 141 | open |
| 139 | `shared/decided.js` | 65 | num, grade, sure, forget, again, wait, game, Decided | 36, 42, 89, 136, 140, 154 | open |
| 140 | `shared/edge-lab.js` | 150 | num, miss, pct, sgn, time, played, tally, clv and 30 more | 15, 22, 29, 37, 49, 136, 141, 143, 145, 156 | open |
| 141 | `shared/games-used.js` | 51 | day, last, apart, rest, playedSince, season, recent, label and 7 more | 17, 18, 19, 24, 45, 59, 82, 83, 136, 140 | open |
| 142 | `shared/learner-honest.js` | 22 | last, lines, html, brain, LearnerHonest | 49, 136, 137, 156 | open |
| 143 | `shared/line-watch.js` | 209 | hard, half, noWhole, judge, open, stand, text, firstOf and 31 more | 2, 5, 8, 32, 37, 140, 149, 154, 156, 202 | open |
| 144 | `shared/look.css` | 87 |  | 54, 154, 156 | open |
| 145 | `shared/look.js` | 253 | $, esc, get, put, chosen, phoneDark, isDark, mark and 42 more | 1, 14, 20, 69, 84, 89, 95, 140, 146, 147 | open |
| 146 | `shared/match-list.js` | 60 | games, head, loading, known, row, draw, settle, choose and 4 more | 1, 4, 5, 7, 8, 14, 18, 20, 145, 156 | open |
| 147 | `shared/match-open.js` | 64 | name, link, say, wait, open, choose, dayOf, start and 1 more | 37, 69, 79, 145 | open |
| 148 | `shared/one-rule.js` | 58 | num, need, count, form, agree, reach, hard, paint and 2 more | 32, 34, 45, 47, 49, 53, 55, 56, 58, 59 | open |
| 149 | `shared/phone-room.js` | 169 | open, rows, missing, noted, read, newest, mark, write and 11 more | 20, 27, 32, 33, 35, 36, 37, 44, 45, 143 | open |
| 150 | `shared/price-receipt.js` | 50 | num, price, text, has, book, scope, side, why and 12 more | 1, 22, 34, 35, 37, 60, 62, 84, 143, 182 | open |
| 151 | `shared/price-rule.js` | 30 | price, shut, least, stops, key, list, of, PriceRule | 15, 21, 35, 47, 55, 57, 71, 82, 136 | open |
| 152 | `shared/push-all.js` | 51 | get, put, bytes, pathOf, own, awake, note, ask and 4 more | 71, 92, 145 | open |
| 153 | `shared/raid.js` | 75 | watch, end, say, wait, run, each, fetch, __fetchLimit and 1 more | 36, 156 | open |
| 154 | `shared/slip-book.js` | 159 | refused, no, say, why, noAnswer, keyOf, idOf, lineIn and 13 more | 34, 43, 46, 69, 71, 74, 75, 78, 143, 156 | open |
| 155 | `shared/slip-mix.js` | 54 | num, ev, allows, worth, pick, table, take, said and 5 more | 53, 67, 69, 70, 80, 136, 140, 145 | open |
| 156 | `shared/table-view.js` | 88 | shown, num, edge, hcp, team, hcpPick, side, margin and 15 more | 5, 14, 30, 37, 41, 47, 48, 49, 72, 89 | open |

## 21. Server: its other files

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 157 | `worker/af-worker-01.js` | 96 | ownPagesOnly, ratingsRoute, TT_LOCK, TT_PUSH_CFG, BUILD, CORS, json, OWN_PAGE and 3 more | 158, 159, 167, 171, 172, 173, 178, 179, 181, 184 | open |
| 158 | `worker/af-worker-02.js` | 24 | appMirrorRoute | 157, 159 | open |
| 159 | `worker/af-worker.js` | 5 |  | 157, 158 | open |
| 160 | `worker/book-lines.js` | 61 | sportyCopy, mainKey, market, joinLines, joinGames, TIE_MS, boxOf, group and 1 more | 161, 166, 167 | open |
| 161 | `worker/book-list.js` | 34 | withFair, eventOf, bookEvents, bookEvent, num, sportyOf, inList | 160, 166, 167, 179 | open |
| 162 | `worker/book.js` | 56 | cleanSelections, bookReason, bookSelections, bookingLookup, MAX_BOOK_SELECTIONS, gateRefusal | 173, 179 | open |
| 163 | `worker/books-01.js` | 97 | keep, bangbetPrices, bangbetGames, superbetPrices, superbetGames, ask, nextGames, MIN and 14 more | 164, 165, 166, 167 | open |
| 164 | `worker/books-02.js` | 103 | round, store, booksMeta, booksNow, booksTick, booksLast, booksRead, booksHealth and 4 more | 163, 165, 166, 167 | open |
| 165 | `worker/books-03.js` | 29 | shadowPrice, shadowPrices, shadowTell | 163, 164, 166, 167 | open |
| 166 | `worker/books-sport.js` | 16 | OU, PREFIX, AHEAD_H, MARKETS, NAMES, SPORT_NAME, FULL, SUPER and 1 more | 160, 161, 163, 164, 165, 206 | open |
| 167 | `worker/books.js` | 5 |  | 157, 160, 161, 163, 164, 165, 175, 179, 208, 210 | open |
| 168 | `worker/config-lab.js` | 14 | configLab, LAB, range, ruleName | 177 | open |
| 169 | `worker/engine-lock-01.js` | 26 | sha256Hex, hmacHex, sameHex, shortText, callerOf, soundCount, TTL_MS, enc and 1 more | 170, 171 | open |
| 170 | `worker/engine-lock-02.js` | 85 | createEngineLock, key, makeToken, valid, route, gate | 169, 171 | open |
| 171 | `worker/engine-lock.js` | 4 |  | 157, 169, 170 | open |
| 172 | `worker/espn.js` 🔒 | 221 | normTeam, teamNames, rowsOf, validFinal, espnJson, fetchDay, fetchWeek, mergeRows and 35 more | 157, 179, 189, 190, 211, 227, 232 | open |
| 173 | `worker/gate.js` 🔒 | 175 | ownerOf, turnHolder, limitedAnswer, cleanState, gatePlace, gateStub, gateMode, sbGate and 20 more | 157, 162, 179 | open |
| 174 | `worker/league-trust.js` | 72 | wilson, tally, leagueStats, evaluateLeagues, leaguePaused, LEAGUE_TRUST_RULES, R, r3 | 177 | open |
| 175 | `worker/learn-01.js` | 99 | cleanDq, cleanFinal, cleanLearnRow, learnPost, savedPredictions, playedLine, settleLearn, DAY and 6 more | 167, 176, 177, 178, 189, 190 | open |
| 176 | `worker/learn-02.js` | 104 | scoreAt, pairedGain, erfc, tuneOne, oneEach, playingVersion, tuneThresholds, thresholdsGet and 5 more | 175, 177, 178, 189, 190 | open |
| 177 | `worker/learn-03.js` | 27 | labRows, leagueTrustPass, leagueTrustGet | 168, 174, 175, 176, 178, 190 | open |
| 178 | `worker/learn.js` | 5 |  | 157, 175, 176, 177, 182 | open |
| 179 | `worker/legacy.js` 🔒 | 275 | leagueOfName, leagueOf, linesOnly, compactUpcoming, getText, putText, pageSizeFor, learnPageSize and 35 more | 157, 161, 162, 167, 172, 173, 190 | open |
| 180 | `worker/lines-sport.js` | 15 | PREFIX, BLOCKED, SPORTY, SIDED, ENDED, OLD | 181, 207, 208, 210, 215 | open |
| 181 | `worker/lines.js` | 21 | linesPage, linesBooks, JSON_TYPE, piece, whole, BOOK_SRC | 157, 180 | open |
| 182 | `worker/picks-01.js` | 99 | userOf, sbIdOf, cleanPick, movedOf, picksDelete, byHand, picksPost, DAY and 4 more | 150, 178, 183, 184, 189, 190 | open |
| 183 | `worker/picks-02.js` | 62 | picksGet, settlePicks, goneNow, newerPick, newestOf | 182, 184, 188, 189, 190 | open |
| 184 | `worker/picks.js` | 4 |  | 157, 182, 183 | open |
| 185 | `worker/push-01.js` | 89 | pushBucket, pushB64u, pushUnb64u, pushCat, pushHmac, pushLoad, pushChange, pushKeysOk and 11 more | 186, 188 | open |
| 186 | `worker/push-02.js` | 100 | pushSendAll, pushSettledMessage, pushSettled, pushOut, pushRetry, pushCleanSub, pushRenew, pushRoute and 2 more | 185, 188 | open |
| 187 | `worker/push-03.js` | 8 | pushItemOf | 188 | open |
| 188 | `worker/push.js` | 5 |  | 157, 183, 185, 186, 187 | open |
| 189 | `worker/settle.js` | 42 | actualOf, scoreOf, verdict, finalsLookup, AF_MARKETS, MARKET_IDS, SIDES, VOID_WAIT_MS | 172, 175, 176, 182, 183, 215 | open |
| 190 | `worker/store.js` | 42 | hasStore, getJson, putJson, update, list, del, PREFIX | 157, 172, 175, 176, 177, 179, 182, 183, 211 | open |
| 191 | `worker/usage.js` | 41 | readUsage, usageRoute, backgroundAllowed, USAGE_CACHE_S, FREE_DAILY, BACKGROUND_CAP | 157 | open |

## 22. App: service worker and small pages

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 192 | `sw-app.js` | 143 | mine, relPath, keyOf, timed, savedCopy, isHome, sameBytes, roomLeft and 15 more |  | open |

## 23. Jobs and tools that run on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 193 | `tools/audit.mjs` | 70 | files, links, paths, map, front, at, SUBJECTS, PATHS and 4 more | 199 | open |
| 194 | `tools/backtest-core-01.mjs` | 87 | leagueNumbers, rate, lastFive, lists, decideOld, truster, judge, MARKETS and 18 more | 136, 195, 196, 225, 230 | open |
| 195 | `tools/backtest-core-02.mjs` | 36 | replay | 194, 196, 225, 230 | open |
| 196 | `tools/backtest-core.mjs` | 4 |  | 194, 195, 197, 220, 227, 236 | open |
| 197 | `tools/backtest-job.mjs` | 32 | run, day, addBook, share, store | 136, 196, 223, 225, 230, 232, 241 | open |
| 198 | `tools/brain-open.mjs` | 44 | ROOT, odd, store, me, key, ssh, there, closed and 1 more | 223, 242, 243 | open |
| 199 | `tools/build.mjs` | 38 | pieces, lost, where, ROOT, read, targets, bodyOf, build | 193, 241, 242, 243, 244, 245, 246, 247 | open |
| 200 | `tools/clock-jobs.mjs` | 4 | HOUR, JOBS | 201, 241 | open |
| 201 | `tools/clock.mjs` | 23 | late, main | 200, 243, 246 | open |
| 202 | `tools/engine-lock.client.js` | 173 | load, tok, save, clearTok, until, newer, open, css and 24 more | 1, 31, 40, 54, 71, 78, 95, 143, 145, 156 | open |
| 203 | `tools/ev-lab.mjs` | 62 | fairOf, bothPrices, measure, sum, lab, tellLab, LEVELS, BOOK_MARKS and 5 more | 215 | open |
| 204 | `tools/every-ten.mjs` | 19 | loop, EVERY_S, nextAt, run | 246 | open |
| 205 | `tools/honest-core.mjs` | 61 | honestAt, solve, walk, mean, score, report, table, RULE and 7 more | 215 | open |
| 206 | `tools/lines-check.mjs` | 39 | unpacked, gameOf, table, run, num, eventsIn | 166, 241 | open |
| 207 | `tools/lines-core-01.mjs` | 101 | sportyRow, sportyMarkets, packSporty, packBook, packScores, fairLine, look, turn and 12 more | 180, 208, 209 | open |
| 208 | `tools/lines-core-02.mjs` | 62 | loadDay, gameAt, addLines, foldPiece, coverage, pieceCount, countPiece, ENDED | 167, 180, 207, 209 | open |
| 209 | `tools/lines-core.mjs` | 4 |  | 207, 208, 210 | open |
| 210 | `tools/lines-job.mjs` | 52 | trouble, readScores, main, HOUR, scoreDays | 167, 180, 209, 211, 223, 241, 243 | open |
| 211 | `tools/lines-names.mjs` | 22 | sportyHealth, findGame, TOL_MS, like, alike | 172, 190, 210 | open |
| 212 | `tools/lock-inputs.mjs` 🔒 | 30 | read, lockedFiles, unread, check, root, sha, skip |  | open |
| 213 | `tools/locked-notes.mjs` | 63 | check, markdown, ROOT, at, load, bare, bareOf | 240 | open |
| 214 | `tools/money-core.mjs` | 46 | priceAt, moneyOf, priceRule, readDays, MONEY_DAYS, BOOK_MARKS, dayOf, paidFor and 3 more | 215 | open |
| 215 | `tools/own-job.mjs` | 22 | betsOf, run, LEARN | 136, 167, 180, 189, 203, 205, 214, 223, 232, 241 | open |
| 216 | `tools/past-lines-ask.mjs` | 7 | source | 220 | open |
| 217 | `tools/past-lines-job.mjs` | 14 | runLines | 218, 223, 232, 241 | open |
| 218 | `tools/past-lines.mjs` | 60 | side, rowOf, readLines, listed, readGames, joinGames, CORE, num and 8 more | 217, 220 | open |
| 219 | `tools/players-core.mjs` | 56 | squad, missing, absences, fit, judge, tonight, plays, marked and 6 more | 220 | open |
| 220 | `tools/players-job.mjs` | 36 | run, r4, looksOf | 196, 216, 218, 219, 221, 222, 223, 241, 243 | open |
| 221 | `tools/players-read.mjs` | 19 | minutes, readBox, readOut, readBoxes, SITE, column | 220, 222 | open |
| 222 | `tools/players-sport.mjs` | 15 | readTeam, misses, STEP, LEAGUES, appRows | 220, 221, 225, 232 | open |
| 223 | `tools/r2-store.mjs` | 26 | openStore | 197, 198, 210, 215, 217, 220, 224, 226, 227, 228 | open |
| 224 | `tools/ratings-bench.mjs` | 25 | bench, LATER_FROM, all, TRY, HOW, f | 223, 225, 226, 232, 241 | open |
| 225 | `tools/ratings-core.mjs` | 81 | prepare, track, blend, follow, TOTAL, SPORT, LEVEL, RATING and 3 more | 136, 194, 195, 197, 222, 224, 226, 227, 236 | open |
| 226 | `tools/ratings-fit.mjs` | 61 | rowsOf, trust, beside, grid, lossOf, tune, weights, run and 5 more | 223, 224, 225, 232, 241 | open |
| 227 | `tools/ratings-job.mjs` | 63 | openOf, lastGames, rateNext, rateSince, runRatings, beside, ID, day and 4 more | 136, 172, 196, 223, 225, 232, 241 | open |
| 228 | `tools/room.mjs` | 25 | folderOf, folders, requests, run, DAY | 223, 241 | open |
| 229 | `tools/run-end.js` | 25 | runFault, endRun, watchOwn, FEW | 238 | open |
| 230 | `tools/scoreboard.mjs` | 38 | addCells, scoreboard, readCells, call, z, newCells, STEPS, newCalls and 2 more | 194, 195, 197 | open |
| 231 | `tools/season-fill.mjs` | 13 | runFill | 223, 232, 241 | open |
| 232 | `tools/season-store.mjs` | 55 | packGame, source, readWeeks, fillLeague, SEASONS, sum, seasonOf, weeksOf and 3 more | 172, 197, 215, 217, 222, 224, 226, 227, 231, 236 | open |
| 233 | `tools/settings-core-01.mjs` | 101 | solve, fit, miss2, walk, row, sums, choose, holds and 17 more | 234, 235 | open |
| 234 | `tools/settings-core-02.mjs` | 61 | rules, prove, shut, addTo, tellSettings, tellChoice, tellProof, tellRules and 4 more | 233, 235 | open |
| 235 | `tools/settings-core.mjs` | 4 |  | 233, 234, 237 | open |
| 236 | `tools/settings-job.mjs` | 17 | bring, pair, load, plan | 196, 225, 232, 237, 241 | open |
| 237 | `tools/settings-run.mjs` | 24 | thread, main | 223, 235, 236 | open |
| 238 | `tools/shadow-run.js` | 123 | dryOf, serve, http, numberOf, ROOT, HORIZON_H, untilOf, TYPES and 3 more | 229, 246 | open |
| 239 | `tools/slate-report.mjs` | 35 | reasonOf, summary, tell, FAULT, day, list | 246 | open |
| 240 | `tools/split-text.mjs` | 26 | readSplit, ROOT | 213 | open |

## 24. Timers on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 241 | `.github/workflows/backtest.yml` | 84 |  | 197, 199, 200, 206, 210, 215, 217, 220, 224, 226 | open |
| 242 | `.github/workflows/brain.yml` | 38 |  | 198, 199 | open |
| 243 | `.github/workflows/clock.yml` | 83 |  | 198, 199, 201, 210, 220 | open |
| 244 | `.github/workflows/deploy-af-worker.yml` | 134 |  | 199 | open |
| 245 | `.github/workflows/locked-inputs.yml` | 19 |  | 199 | open |
| 246 | `.github/workflows/shadow-run.yml` | 93 |  | 199, 201, 204, 238, 239 | open |
| 247 | `.github/workflows/tests.yml` | 181 |  | 199 | open |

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
