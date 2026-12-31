# Map of this engine

Written by `node tools/audit.mjs --write`. Do not change it by hand.

The audit goes from number 1 to the last number. A file is finished after two clean audits in a row. When the file is changed, it opens again by itself.

248 files, 0 finished.

- **Works with**: the numbers of the files it shares names with, the closest first. Look at them when a fault leaves the file.
- 🔒: it holds a LOCKED INPUT part, which is changed only when the owner asks for it.

The big files `index.html` are joined from the parts by `node tools/build.mjs`; they are not in this list.

## 01. Start of the page: first safety, addresses, storage, buttons

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 1 | `parts/ORDER-index.html` | 335 | #time-limit-v1, #phone-room-v1, #af-formula-v1, #af-ratings-v1, #line-watch-v1, #slip-book-v1, #engine-one-rule-v1, #look-css and 29 more | 10, 56, 70, 88, 134, 135, 136, 144, 145, 203 | open |
| 2 | `parts/01-start/01-addresses.js` | 6 |  | 70, 142 | open |
| 3 | `parts/01-start/02-boot-errors-02.js` | 24 |  | 4, 28 | open |
| 4 | `parts/01-start/02-boot-errors.js` | 95 | spawnFatalTerminal, __betceoWatchdogError, __betceoWatchdogRejection, whenLoaded, __BETCEO_WATCHDOG_LOADED, __BETCEO_ENGINE_BOOT_SEEN, __BETCEO_FATAL_SHOWN, fetch | 3, 87, 145, 156 | open |
| 5 | `parts/01-start/03-boot.js` | 87 | afSyncBodyScrollLock, closeTrackerExportChooser, boot, __afOpenTracker, triggerTrackerMilitaryRaid, __BETCEO_ENGINE_BOOT_SEEN, TT | 14, 20, 27, 32, 33, 34, 37, 87, 88, 156 | open |
| 6 | `parts/01-start/04-on-click.js` | 14 |  | 48 | open |

## 03. Leagues and teams

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 7 | `parts/03-leagues-and-teams/01-league-picker.js` | 64 | init, opts, letterOf, label, render, measure, jump, open and 4 more | 144, 145 | open |

## 04. Where games, results and statistics come from

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 8 | `parts/04-data-sources/01-fetch-stats.js` 🔒 | 50 | fetchStats | 5, 14, 17, 20, 27, 28, 44, 70, 87, 142 | open |

## 05. Games of the day and betting lines

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 9 | `parts/05-games-and-lines/01-fetch-json-02.js` 🔒 | 30 | afTimestampMs, afUpcomingFixture, afSportyPrematchStatus | 12, 13, 54, 60, 62, 142 | open |
| 10 | `parts/05-games-and-lines/01-fetch-json.js` 🔒 | 82 | fetchJson, afUsageFmt, afUsageBadgeHtml, afUsageRefresh, afAddSportyId, afSportyIdCandidates, afSportyBookEventRef, _cache and 3 more | 1, 12, 13, 14, 17, 19, 33, 41, 87, 88 | open |
| 11 | `parts/05-games-and-lines/02-same-team-names.js` 🔒 | 36 | afTokenEditDistanceOne, afVerifiedSamePlayer | 27, 62 | open |
| 12 | `parts/05-games-and-lines/03-fetch-verified-prematch-event-02.js` 🔒 | 80 | afFixtureFromEvent, afSportyListRows, afVerifiedEventFromRawListMarkets, afVerifiedEventFromFixtureSnapshot, afLineBookable, afBucket, AF_HIST_TTL_MS | 9, 10, 13, 14, 15, 17, 27, 60, 62, 69 | open |
| 13 | `parts/05-games-and-lines/03-fetch-verified-prematch-event.js` 🔒 | 101 | afSportyParticipants, afSportyParticipantIds, afFetchVerifiedPrematchEvent | 9, 10, 12, 16, 60, 61, 64, 69, 76 | open |
| 14 | `parts/05-games-and-lines/04-load-fixtures.js` 🔒 | 95 | afFreshRestore, afHistoryEdited, clearInputs, onLeagueChange, watDayBounds, loadFixtures, onFixtureSelect, AF_LINE_IDS and 4 more | 5, 8, 10, 12, 16, 20, 27, 87, 144, 156 | open |
| 15 | `parts/05-games-and-lines/05-pick-main-line.js` 🔒 | 70 | afOutcomeActive, afIsQuarterLine, afOutcomeSide, afSpecLine, pickMainLine, afLinesFromMarkets, afLineBoxValue, afFillLineBoxes and 3 more | 12, 14, 16, 21, 22, 27, 28, 32, 46, 87 | open |
| 16 | `parts/05-games-and-lines/06-fetch-lines.js` 🔒 | 39 | afListYoung, fetchLines, afShowLines, AF_LIST_YOUNG_MS | 5, 13, 14, 15, 22, 27, 60, 87, 142 | open |

## 06. Last matches (form) and head to head

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 17 | `parts/06-form-and-meetings/01-load-match-data.js` 🔒 | 60 | afFetchHistory, afTeamGames, afMeetingRow, afFetchH2H, afLoadMatchData | 8, 10, 12, 19, 61, 70, 87, 134, 140, 144 | open |
| 18 | `parts/06-form-and-meetings/02-the-same-reading-as-the-engine.js` | 43 | parseCount, badCount, updateLabels, updateAll, afUpdateSampleCountLabels | 44, 140, 144, 145 | open |

## 08. The engine: the numbers behind a prediction

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 19 | `parts/08-engine/01-ratings.js` | 62 | afRatingsInstall, pull, ready, later, take, fresh, row, find and 4 more | 10, 17, 21, 28, 43, 44, 47, 63, 88, 134 | open |
| 20 | `parts/08-engine/02-request-run.js` | 61 | afHomeEligible, afOnlyShown, afShowPredicted, afRunPressed, afRequestRun, relabel, afBoundNames, afInvalidateMatchup and 6 more | 5, 8, 14, 27, 28, 29, 32, 46, 87, 144 | open |
| 21 | `parts/08-engine/03-predict-legs-02.js` | 43 | afPredictLegs | 15, 19, 22, 28, 43, 44, 46, 63, 64, 87 | open |
| 22 | `parts/08-engine/03-predict-legs.js` 🔒 | 87 | effectiveEdge, afEdgeText, afProjText, afGradeOf, evaluate, afExpectedOpenTotalMarketIssues, afRunBlockReason, afRefreshLinesBeside and 5 more | 14, 15, 16, 28, 31, 43, 44, 46, 87, 135 | open |

## 09. Predict page: from the numbers to the pick

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 23 | `parts/09-predict/01-page-league-section-02.html` | 63 | #marketSection, #mAutoTag, #marketAutoStatus, #marketCoreGrid, #ftMarketCell, #ftMarketLabel, #ftMarket, #h1MarketCell and 37 more | 140, 156 | open |
| 24 | `parts/09-predict/01-page-league-section.html` | 73 | #leagueSection, #leagueSelect, #fixtureSection, #fixtureToolbar, #fixturesTodayBtn, #fixturesTomorrowBtn, #fixtureSelectLabel, #fixtureSelect and 8 more | 156 | open |
| 25 | `parts/09-predict/02-page-h2h-1-h-section-02.html` | 66 | #trackerModal, #trackerHeadTitle, #trackerStatusLabel, #trackerAutoParlayBtn, #trackerMilitaryRaidBtn, #trackerConfigBtn, #trackerCopyDataBtn, #engineHealthBatteryWrap and 4 more |  | open |
| 26 | `parts/09-predict/02-page-h2h-1-h-section.html` | 67 | #useFTH2HLabel, #aFTH2H, #useFTH2HAllowedLabel, #bFTH2H, #h2h1HSection, #use1HH2HLabel, #a1HH2H, #use1HH2HAllowedLabel and 5 more | 144, 148, 156 | open |
| 27 | `parts/09-predict/03-make-sections-collapsible.js` | 57 | normName, afTok, afFoldTok, statsSig, wilson, setVal, setTag, fmtDT and 15 more | 5, 8, 14, 15, 16, 20, 28, 32, 33, 87 | open |
| 28 | `parts/09-predict/04-run-engine.js` | 67 | runEngine, afH2HFromInputs, __afLastModel, __afHeld, afRatingsCame | 3, 5, 8, 15, 19, 20, 22, 27, 43, 87 | open |
| 29 | `parts/09-predict/05-render-rows.js` | 65 | explainDetails, afLockHistory, afLockOldChoose, afLockRankChoose, renderRows, g_tracker | 5, 20, 22, 27, 28, 33, 43, 80, 87, 156 | open |

## 10. Tracked Picks page

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 30 | `parts/10-tracked-picks/01-page-tracker-analytics-panel.html` | 100 | #trackedPicksWrap, #trackerAnalyticsPanel, #trackerEmpty, #trackedPicksTable, #trackedPicksBody, #trackerDeleteConfirm, #trackerDeleteConfirmText, #trackerDeleteCancelBtn and 21 more | 145, 156, 203 | open |
| 31 | `parts/10-tracked-picks/02-one-pick-02.js` | 47 | afOnePick | 22, 29, 32, 33, 36, 43, 44, 46, 87, 142 | open |
| 32 | `parts/10-tracked-picks/02-one-pick.js` | 59 | afMainLineOnly, trackerParse, trackerJoinUnread, trackerLoad, afEventTimeMs, archiveOldTrackedPicks, trackerSave, watDayKey and 4 more | 5, 27, 33, 34, 35, 36, 37, 61, 82, 87 | open |
| 33 | `parts/10-tracked-picks/03-track-picks.js` | 53 | trackPicks, afPickFingerprint, afAckSyncedPicks, afDelOut, afSendDeleted, afNoteDeleted, afSyncRetrySoon, syncPicksToWorker and 5 more | 5, 10, 27, 29, 31, 32, 34, 35, 36, 87 | open |
| 34 | `parts/10-tracked-picks/04-pull-worker-picks-02.js` | 31 | pullWorkerPicks, __afPullFailed | 5, 10, 27, 29, 32, 33, 35, 36, 41, 87 | open |
| 35 | `parts/10-tracked-picks/04-pull-worker-picks.js` | 87 | scheduleLiveClockPoll, pollLiveGameClocks, afLivePull, afLiveRow, afLiveBlockHtml, raidLog, afReconcileBuckets, afPurgeZombieKeys and 1 more | 5, 10, 29, 32, 33, 34, 36, 40, 41, 87 | open |
| 36 | `parts/10-tracked-picks/05-render-tracker.js` | 86 | afRestorePicks, afResolveRenderedPick, renderTracker, g_trackerRendered, __afAutoFilter, __trackerRenderLimit | 5, 32, 33, 34, 35, 48, 87, 88, 139, 156 | open |
| 37 | `parts/10-tracked-picks/06-tracker-text.js` | 34 | trackerText, copyText, saveTrackerTextFile, openTrackerExportChooser, g_scrollLockY | 5, 29, 32, 42, 77, 87 | open |
| 38 | `parts/10-tracked-picks/07-tracker-fullscreen-02.js` | 48 | check, consider, queue, install, __v4Fullscreen | 39, 144, 145 | open |
| 39 | `parts/10-tracked-picks/07-tracker-fullscreen.js` | 101 | cs, alphaOf, isOpenStyle, stillOpen, sheetOf, opaque, isFullOverlay, lockedY and 11 more | 38, 144, 203 | open |

## 11. Settling picks: win, loss, push

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 40 | `parts/11-settle-picks/01-actual-of.js` | 31 | afActualOf, afScoreOf, afResultText, settlePick, afScoreOk | 34, 35, 36, 41, 82, 87, 156 | open |
| 41 | `parts/11-settle-picks/02-auto-settle.js` | 88 | afResultStatusForActual, afCountNow, afSettleLive, afDecidedStands, afFinalizeEarly, autoSettle, afOnNow, g_afSettleConflictSeen and 4 more | 5, 10, 29, 32, 34, 35, 36, 40, 87, 138 | open |
| 42 | `parts/11-settle-picks/03-open-manual-settle.js` | 34 | openManualSettle, reportText | 5, 27, 29, 32, 33, 36, 37, 41, 87, 135 | open |

## 12. Learner

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 43 | `parts/12-learner/01-take-thresholds.js` | 47 | noPlay, readTeam, computeModel, afShutWhy, afSoon, afTakeThresholds, loadWorkerThresholds, AF_MODEL_VERSION and 6 more | 5, 21, 22, 28, 29, 44, 46, 47, 48, 87 | open |
| 44 | `parts/12-learner/02-learn-record.js` | 64 | afEdgeBase, afLearnLoad, afLearnRecord, afSavedMap, afNewestSaved, afDqOf, afSavedPut, pullSavedPredictions and 4 more | 5, 8, 10, 22, 31, 43, 46, 55, 87, 140 | open |
| 45 | `parts/12-learner/03-league-trust-html-02.js` | 15 | afLearnFlush | 10, 22, 43, 44, 46, 154 | open |
| 46 | `parts/12-learner/03-league-trust-html.js` | 98 | afIdsOf, afSavedRowsFor, afFinalOf, loadLeagueTrust, afTrustReady, afHoldOver, afTrustCame, afLeaguePausedWhy and 9 more | 5, 10, 20, 21, 22, 43, 44, 48, 87, 156 | open |
| 47 | `parts/12-learner/04-change-log-html.js` | 26 | configText, changeLogHtml, brainHtml, ownGamesHtml, AF_MK_NAME | 5, 19, 22, 43, 48, 82, 87, 88, 136, 156 | open |
| 48 | `parts/12-learner/05-config-page-html.js` | 82 | debugHtml, healthHtml, afLearnRefresh, configPageHtml, g_afLearn | 6, 36, 43, 46, 47, 87, 88, 135, 139, 156 | open |

## 14. Auto Parlay

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 49 | `parts/14-auto-parlay/01-page-ap-modal-02.html` | 51 | #apMultiPanel, #apMultiTitle, #apMultiX, #apMultiLbl, #apMultiMinus, #apMultiN, #apMultiPlus, #apMultiGo and 23 more | 53 | open |
| 50 | `parts/14-auto-parlay/01-page-ap-modal.html` | 85 | #apModal, #apHead, #apClose, #apToolbar, #apLegsMinus, #apLegs, #apLegsPlus, #apDayWrap and 21 more | 135 | open |
| 51 | `parts/14-auto-parlay/02-load-02.js` | 63 | idbPut, idbGet, idbFlush, save, hydrateFromIdb, gradeRank, abGrade, autoBookOk and 4 more | 52, 54, 55, 56, 57, 60, 63, 70, 78, 87 | open |
| 52 | `parts/14-auto-parlay/02-load.js` | 92 | $, sleep, esc, fin, clampInt, withTimeout, dayKeyOf, keyToOffset and 11 more | 51, 58, 60, 67, 68, 70, 71, 73, 76, 79 | open |
| 53 | `parts/14-auto-parlay/03-draw-leagues-all-02.js` | 79 | drawLeaguesAll, leagueLabel, discoveryCoverageWarning, apToDay, byName, letter | 10, 35, 49, 52, 54, 56, 57, 58, 62, 85 | open |
| 54 | `parts/14-auto-parlay/03-draw-leagues-all.js` | 94 | candFromPick, bestOfGame, dirOfCand, leagueTier, candKey, pickLabel, marketLabel, fmtPct and 10 more | 9, 51, 53, 57, 62, 69, 71, 77, 78, 87 | open |
| 55 | `parts/14-auto-parlay/04-discover-02.js` | 47 | afSavedAtOf, afTrackedResult, afLinesOfState, afSavedResult | 29, 44, 46, 51, 54, 56, 57, 58, 61, 87 | open |
| 56 | `parts/14-auto-parlay/04-discover.js` | 80 | discover, afDiagnostic, setErr, afPaidAt, afBookAt, afPublishLegs | 1, 51, 52, 53, 55, 57, 58, 60, 62, 65 | open |
| 57 | `parts/14-auto-parlay/05-predict-one-once-02.js` 🔒 | 61 | fillReady, fillSoon, normGrade, candidateKey, edgePct, h2hPass, afSelectLock, pruneAutoMarketCache and 6 more | 28, 29, 31, 51, 54, 58, 60, 63, 78, 87 | open |
| 58 | `parts/14-auto-parlay/05-predict-one-once.js` | 92 | predictOneOnce, apWaitAgain, predictOne, fillTurn | 52, 53, 54, 55, 56, 57, 60, 63, 65, 67 | open |
| 59 | `parts/14-auto-parlay/06-scan-day-02.js` | 52 | scanDay, lane, marketLane, __afScanOrder | 52, 54, 57, 60, 62, 78, 87, 149 | open |
| 60 | `parts/14-auto-parlay/06-scan-day.js` | 99 | leagueCacheFresh, autoMarketCacheKey, autoFixtureFromGame, startAutoMarketPreflight, takeAutoMarketPreflight, prefetchAutoMarketsAhead, autoTotalMarketStatus, filterTotalMarketFixtures and 2 more | 9, 12, 13, 15, 16, 52, 57, 58, 59, 63 | open |
| 61 | `parts/14-auto-parlay/07-seed-available-games-02.js` 🔒 | 66 | afMatchIdentity, getLines, histFor, guard, trackIt, afH2HRequiredHits, afH2HLatest | 13, 15, 17, 22, 27, 29, 32, 63, 64, 87 | open |
| 62 | `parts/14-auto-parlay/07-seed-available-games.js` 🔒 | 77 | seedAvailableGames, afLeaguesForDay, fetchFixtures, afSamePlayer | 9, 10, 11, 12, 14, 53, 54, 56, 57, 87 | open |
| 63 | `parts/14-auto-parlay/08-predict-core-02.js` 🔒 | 93 | afPredictCore, afAvail, afMarketLines, autoAvailableMarketLabel, afSameBookSelection, afFreshBookPick, pendingFor, scopeGames | 51, 57, 58, 60, 61, 65, 67, 70, 78, 87 | open |
| 64 | `parts/14-auto-parlay/08-predict-core.js` | 49 | afH2HEvidence, afH2HGateReason, afFormEvidence, afDecideLeg, __afEngineBridge | 13, 21, 22, 28, 29, 57, 61, 80, 87, 147 | open |
| 65 | `parts/14-auto-parlay/09-render-02.js` | 57 | runLoop, pauseRun, counts | 44, 52, 53, 56, 58, 63, 67, 76, 78, 79 | open |
| 66 | `parts/14-auto-parlay/09-render-03.js` | 80 | render, markSeg | 52, 53, 69, 71, 142, 155 | open |
| 67 | `parts/14-auto-parlay/09-render.js` | 73 | acquireWake, releaseWake, sigOfData, sigChanged, recheckSaved, lane, _wakeGen, AP_RECHECK_MS | 52, 58, 61, 63, 65, 78, 87, 142 | open |
| 68 | `parts/14-auto-parlay/10-render-all-games-02.js` | 83 | availableMarketRows, isLocked, row, makeSlipSnapshot | 15, 52, 53, 54, 63, 69, 71, 73, 87, 144 | open |
| 69 | `parts/14-auto-parlay/10-render-all-games.js` | 80 | lineOf, renderAllGames, _moved, candidates, addCandidate | 12, 13, 52, 54, 57, 63, 66, 68, 70, 87 | open |
| 70 | `parts/14-auto-parlay/11-render-book-02.js` | 54 | preflightLegs, poolMap, worker, afPriceNow, afBookRows, afOwnSide, validateLegs | 1, 2, 52, 63, 71, 73, 74, 77, 78, 154 | open |
| 71 | `parts/14-auto-parlay/11-render-book.js` | 91 | slipSnapshotKey, slipSel, renderBook, afParlayGroupCounts, slipStats, parlayText, bookBaseUrl, legName and 6 more | 52, 54, 68, 70, 72, 73, 75, 77, 78, 156 | open |
| 72 | `parts/14-auto-parlay/12-book-slip-now-02.js` | 49 | bkLoad, codesLostHtml, bkSave, bkKeep, bkCut, bkAdd, bkReset, openGames and 2 more | 53, 71, 73, 75, 77, 148, 156 | open |
| 73 | `parts/14-auto-parlay/12-book-slip-now.js` | 110 | bookSafe, bangCode, bangHtml, postBook, sortByKickoff, splitIsCorrect, legLine, bindCopyBox and 4 more | 52, 54, 70, 71, 72, 74, 75, 77, 78, 154 | open |
| 74 | `parts/14-auto-parlay/13-run-split-02.js` | 33 | runSplit | 52, 69, 70, 71, 73, 75, 77, 139, 142, 154 | open |
| 75 | `parts/14-auto-parlay/13-run-split.js` | 85 | rndLoad, rndSave, rndReset, multiKey, multiN, askGone, setMultiN, updateMultiHint and 11 more | 53, 68, 69, 70, 71, 72, 73, 74, 77, 156 | open |
| 76 | `parts/14-auto-parlay/14-run-random-02.js` | 45 | apIntentSet, apIntentClear, apIntentGet, apAutoResume, apAutoResumeSoon, AF_AP_INTENT_MAX_MS, AF_AP_NOTIFY_ASKED_KEY | 13, 46, 52, 56, 57, 58, 65, 77, 78, 79 | open |
| 77 | `parts/14-auto-parlay/14-run-random.js` | 102 | runRandom, bindMulti, copyText, fallback, availableMap, openLeagues, closeLeagues, drawLeagues and 2 more | 10, 37, 44, 54, 70, 71, 72, 73, 75, 78 | open |
| 78 | `parts/14-auto-parlay/15-bind-02.js` | 88 | bindLeagueAZ, jump, go, init, TTAutoParlay, TTAP | 51, 54, 57, 63, 65, 67, 71, 76, 77, 79 | open |
| 79 | `parts/14-auto-parlay/15-bind.js` | 99 | apAskNotifyOnce, apNotifyDone, openPanel, closePanel, clearAll, forgetAll, bind, setLegs and 3 more | 36, 52, 54, 57, 65, 76, 77, 78, 94, 144 | open |
| 80 | `parts/14-auto-parlay/16-lock-rank-02.js` | 46 | decide, choose, describe, LockRankV1 | 29, 44, 64, 81, 144, 147 | open |
| 81 | `parts/14-auto-parlay/16-lock-rank.js` | 101 | gradeRank, outcome, prob, newStats, slot, addRow, buildStats, score and 4 more | 56, 80, 135, 139, 140, 144, 150 | open |

## 15. Results by match and reports

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 82 | `parts/15-results-and-reports/01-report-html.js` | 52 | reportHtml, _sevClass | 27, 32, 36, 40, 43, 47, 48, 87, 88, 156 | open |
| 83 | `parts/15-results-and-reports/02-results-by-match-1-02.js` | 53 | allRows, oneEach, build, put, render | 53, 84, 85, 144, 149, 156 | open |
| 84 | `parts/15-results-and-reports/02-results-by-match-1-03.js` | 53 | save, open, close, addButton, __rvRepaint, ResultsView, installResultsView | 5, 53, 83, 85, 86, 144, 156 | open |
| 85 | `parts/15-results-and-reports/02-results-by-match-1.js` | 56 | gradeScore, winOf, cmpPick, dayKey, dayLabel, badge, install | 52, 53, 56, 58, 62, 63, 83, 84, 135, 144 | open |
| 86 | `parts/15-results-and-reports/03-results-by-match-2.js` | 39 | actualText, winPct, rows | 29, 36, 41, 48, 53, 82, 84, 87, 88, 156 | open |

## 16. Debug

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 87 | `parts/16-debug/01-engine-debug.js` 🔒 | 91 | isFiniteVal, afIsHcp, afHcpText, afLineText, afTableText, afPickText, afSideOfPick, trackerDebug and 37 more | 5, 14, 22, 28, 32, 36, 43, 44, 48, 54 | open |
| 88 | `parts/16-debug/02-debug-panel.js` | 81 | configHtml, log, clear, toggleFilter, copy, _render, open, close and 21 more | 1, 5, 10, 36, 48, 82, 87, 135, 144, 156 | open |

## 17. Phone app: messages, storage, refresh, cloud copy

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 89 | `parts/17-phone-app/01-refresh-fab.js` | 94 | clamp, vw, vh, place, saved, save, wait, refreshToNewest and 2 more | 145, 148, 156 | open |
| 90 | `parts/17-phone-app/02-app-notify-02.js` | 31 | appNotifyPanel | 88, 91, 139, 144, 156 | open |
| 91 | `parts/17-phone-app/02-app-notify.js` | 101 | cfg, saveCfg, txt, perm, swReg, show, api, keyBytes and 13 more | 29, 54, 70, 90, 142, 151, 154, 156 | open |
| 92 | `parts/17-phone-app/03-app-fullbleed.js` | 32 | solid, bgOf, overlayAt, check, soon, start | 145 | open |
| 93 | `parts/17-phone-app/04-refresh-on-open-02.js` | 15 | __refreshOnOpen | 94 | open |
| 94 | `parts/17-phone-app/04-refresh-on-open.js` | 101 | touched, busy, held, offer, typing, reloadOnce, askWorker, check | 52, 79, 93, 142, 144, 148, 203 | open |

## 18. Look: colours, sizes, places

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 95 | `parts/18-look/01-engine-1-ffffff-dark-mode-02.css` | 85 |  | 156 | open |
| 96 | `parts/18-look/01-engine-1-ffffff-dark-mode-03.css` | 71 |  | 53, 156 | open |
| 97 | `parts/18-look/01-engine-1-ffffff-dark-mode-04.css` | 101 |  | 53, 156 | open |
| 98 | `parts/18-look/01-engine-1-ffffff-dark-mode-05.css` | 7 |  | 156 | open |
| 99 | `parts/18-look/01-engine-1-ffffff-dark-mode.css` | 63 |  | 156 | open |
| 100 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-02.css` | 88 |  | 156 | open |
| 101 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-03.css` | 76 |  | 145, 156 | open |
| 102 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-04.css` | 68 |  | 156 | open |
| 103 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list.css` | 97 |  | 156 | open |
| 104 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-02.css` | 64 |  | 53, 156 | open |
| 105 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-03.css` | 95 |  | 154, 156 | open |
| 106 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-04.css` | 101 |  | 145, 156, 203 | open |
| 107 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-05.css` | 12 |  |  | open |
| 108 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table.css` | 59 |  |  | open |
| 109 | `parts/18-look/04-engine-4-engine-alert-dark-mode-02.css` | 93 |  | 156 | open |
| 110 | `parts/18-look/04-engine-4-engine-alert-dark-mode-03.css` | 96 |  | 53, 156 | open |
| 111 | `parts/18-look/04-engine-4-engine-alert-dark-mode-04.css` | 46 |  | 154, 156 | open |
| 112 | `parts/18-look/04-engine-4-engine-alert-dark-mode.css` | 101 |  |  | open |
| 113 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-02.css` | 96 |  | 53 | open |
| 114 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-03.css` | 82 |  | 53, 154 | open |
| 115 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-04.css` | 100 |  |  | open |
| 116 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye.css` | 53 |  |  | open |
| 117 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-02.css` | 68 |  | 53, 154 | open |
| 118 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-03.css` | 68 |  | 53, 154 | open |
| 119 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-04.css` | 80 |  | 154, 156 | open |
| 120 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel.css` | 100 |  | 53, 156 | open |
| 121 | `parts/18-look/07-theme.js` | 12 |  | 144, 156 | open |
| 122 | `parts/18-look/08-league-picker.css` | 18 |  | 154 | open |
| 123 | `parts/18-look/09-auto-parlay-02.css` | 98 |  | 53, 156 | open |
| 124 | `parts/18-look/09-auto-parlay-03.css` | 100 |  | 156 | open |
| 125 | `parts/18-look/09-auto-parlay-04.css` | 74 |  | 53, 154, 156 | open |
| 126 | `parts/18-look/09-auto-parlay.css` | 88 |  | 53, 156 | open |
| 127 | `parts/18-look/10-learn-style.css` | 70 |  | 53, 154, 156 | open |
| 128 | `parts/18-look/11-settle-style.css` | 86 |  | 145, 154, 156, 203 | open |
| 129 | `parts/18-look/12-phone-chrome-style.css` | 10 |  |  | open |
| 130 | `parts/18-look/13-bottom-gap-of-the-phone.js` | 26 | isStandalone, measureBottomGap, measureTopRed, toggleTop, all, init | 144, 145, 156 | open |
| 131 | `parts/18-look/14-copy-confirm.js` | 12 |  |  | open |
| 132 | `parts/18-look/15-tracker-fullscreen.css` | 30 |  | 156 | open |
| 133 | `parts/18-look/16-touch-area.css` | 27 |  | 144 | open |

## 20. Files that all six engines share

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 134 | `shared/absences.js` | 38 | pull, ready, id, find, ABSENCES_CFG, engineAbsences | 1, 17, 19, 139, 142, 148, 156 | open |
| 135 | `shared/af-formula.js` | 119 | fin, mean, sd, weights, spread, scores, part, halfOf and 16 more | 22, 32, 43, 48, 52, 195, 198, 216, 226, 228 | open |
| 136 | `shared/brain-watch.js` | 36 | pull, rows, BRAIN_WATCH_CFG, engineBrain | 1, 47, 48, 135, 141, 142 | open |
| 137 | `shared/data-quality.js` | 25 | make, count, pack, level, why, html, DataQuality | 21, 36, 54, 68, 139, 140 | open |
| 138 | `shared/decided.js` | 65 | num, grade, sure, forget, again, wait, game, Decided | 35, 41, 88, 135, 139, 154 | open |
| 139 | `shared/edge-lab.js` | 150 | num, miss, pct, sgn, time, played, tally, clv and 30 more | 15, 22, 28, 36, 48, 135, 140, 142, 144, 156 | open |
| 140 | `shared/games-used.js` | 51 | day, last, apart, rest, playedSince, season, recent, label and 7 more | 17, 18, 19, 23, 44, 58, 81, 82, 135, 139 | open |
| 141 | `shared/learner-honest.js` | 22 | last, lines, html, brain, LearnerHonest | 48, 135, 136, 156 | open |
| 142 | `shared/line-watch.js` | 209 | hard, half, noWhole, judge, open, stand, text, firstOf and 31 more | 2, 5, 8, 31, 36, 139, 148, 154, 156, 203 | open |
| 143 | `shared/look.css` | 87 |  | 53, 154, 156 | open |
| 144 | `shared/look.js` | 253 | $, esc, get, put, chosen, phoneDark, isDark, mark and 42 more | 1, 14, 20, 68, 83, 88, 94, 139, 145, 146 | open |
| 145 | `shared/match-list.js` | 60 | games, head, loading, known, row, draw, settle, choose and 4 more | 1, 4, 5, 7, 8, 14, 18, 20, 144, 156 | open |
| 146 | `shared/match-open.js` | 64 | name, link, say, wait, open, choose, dayOf, start and 1 more | 36, 68, 78, 144 | open |
| 147 | `shared/one-rule.js` | 58 | num, need, count, form, agree, reach, hard, paint and 2 more | 31, 33, 44, 46, 48, 52, 54, 55, 57, 58 | open |
| 148 | `shared/phone-room.js` | 169 | open, rows, missing, noted, read, newest, mark, write and 11 more | 20, 26, 31, 32, 34, 35, 36, 43, 44, 142 | open |
| 149 | `shared/price-receipt.js` | 50 | num, price, text, has, book, scope, side, why and 12 more | 1, 22, 33, 34, 36, 59, 61, 83, 142, 183 | open |
| 150 | `shared/price-rule.js` | 30 | price, shut, least, stops, key, list, of, PriceRule | 15, 21, 34, 46, 54, 56, 70, 81, 135 | open |
| 151 | `shared/push-all.js` | 51 | get, put, bytes, pathOf, own, awake, note, ask and 4 more | 70, 91, 144 | open |
| 152 | `shared/raid.js` | 75 | watch, end, say, wait, run, each, fetch, __fetchLimit and 1 more | 35, 156 | open |
| 153 | `shared/slip-bangbet.js` | 76 | id, bare, lines, find, ask, pool, rowsForBook, keyOf and 2 more | 73, 139, 154, 156 | open |
| 154 | `shared/slip-book.js` | 159 | refused, no, say, why, noAnswer, keyOf, idOf, lineIn and 13 more | 33, 42, 45, 68, 70, 73, 74, 77, 142, 156 | open |
| 155 | `shared/slip-mix.js` | 54 | num, ev, allows, worth, pick, table, take, said and 5 more | 52, 66, 68, 69, 79, 135, 139, 144 | open |
| 156 | `shared/table-view.js` | 88 | shown, num, edge, hcp, team, hcpPick, side, margin and 15 more | 5, 14, 29, 36, 40, 46, 47, 48, 71, 88 | open |

## 21. Server: its other files

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 157 | `worker/af-worker-01.js` | 96 | ownPagesOnly, ratingsRoute, TT_LOCK, TT_PUSH_CFG, BUILD, CORS, json, OWN_PAGE and 3 more | 158, 159, 168, 172, 173, 174, 179, 180, 182, 185 | open |
| 158 | `worker/af-worker-02.js` | 24 | appMirrorRoute | 157, 159 | open |
| 159 | `worker/af-worker.js` | 5 |  | 157, 158 | open |
| 160 | `worker/book-lines.js` | 61 | sportyCopy, mainKey, market, joinLines, joinGames, TIE_MS, boxOf, group and 1 more | 161, 167, 168 | open |
| 161 | `worker/book-list.js` | 34 | withFair, eventOf, bookEvents, bookEvent, num, sportyOf, inList | 160, 167, 168, 180 | open |
| 162 | `worker/book-log.js` | 23 | bookEntry, bookNote, bookTell, KEEP, text | 163, 229 | open |
| 163 | `worker/book.js` | 58 | cleanSelections, bookReason, bookSelections, askSporty, bookingLookup, MAX_BOOK_SELECTIONS, gateRefusal | 162, 174, 180 | open |
| 164 | `worker/books-01.js` | 97 | keep, bangbetPrices, bangbetGames, superbetPrices, superbetGames, ask, nextGames, MIN and 14 more | 165, 166, 167, 168 | open |
| 165 | `worker/books-02.js` | 103 | round, store, booksMeta, booksNow, booksTick, booksLast, booksRead, booksHealth and 4 more | 164, 166, 167, 168 | open |
| 166 | `worker/books-03.js` | 29 | shadowPrice, shadowPrices, shadowTell | 164, 165, 167, 168 | open |
| 167 | `worker/books-sport.js` | 16 | OU, PREFIX, AHEAD_H, MARKETS, NAMES, SPORT_NAME, FULL, SUPER and 1 more | 160, 161, 164, 165, 166, 207 | open |
| 168 | `worker/books.js` | 5 |  | 157, 160, 161, 164, 165, 166, 176, 180, 209, 211 | open |
| 169 | `worker/config-lab.js` | 14 | configLab, LAB, range, ruleName | 178 | open |
| 170 | `worker/engine-lock-01.js` | 26 | sha256Hex, hmacHex, sameHex, shortText, callerOf, soundCount, TTL_MS, enc and 1 more | 171, 172 | open |
| 171 | `worker/engine-lock-02.js` | 85 | createEngineLock, key, makeToken, valid, route, gate | 170, 172 | open |
| 172 | `worker/engine-lock.js` | 4 |  | 157, 170, 171 | open |
| 173 | `worker/espn.js` 🔒 | 221 | normTeam, teamNames, rowsOf, validFinal, espnJson, fetchDay, fetchWeek, mergeRows and 35 more | 157, 180, 190, 191, 212, 228, 233 | open |
| 174 | `worker/gate.js` 🔒 | 175 | ownerOf, turnHolder, limitedAnswer, cleanState, gatePlace, gateStub, gateMode, sbGate and 20 more | 157, 163, 180 | open |
| 175 | `worker/league-trust.js` | 72 | wilson, tally, leagueStats, evaluateLeagues, leaguePaused, LEAGUE_TRUST_RULES, R, r3 | 178 | open |
| 176 | `worker/learn-01.js` | 99 | cleanDq, cleanFinal, cleanLearnRow, learnPost, savedPredictions, playedLine, settleLearn, DAY and 6 more | 168, 177, 178, 179, 190, 191 | open |
| 177 | `worker/learn-02.js` | 104 | scoreAt, pairedGain, erfc, tuneOne, oneEach, playingVersion, tuneThresholds, thresholdsGet and 5 more | 176, 178, 179, 190, 191 | open |
| 178 | `worker/learn-03.js` | 27 | labRows, leagueTrustPass, leagueTrustGet | 169, 175, 176, 177, 179, 191 | open |
| 179 | `worker/learn.js` | 5 |  | 157, 176, 177, 178, 183 | open |
| 180 | `worker/legacy.js` 🔒 | 275 | leagueOfName, leagueOf, linesOnly, compactUpcoming, getText, putText, pageSizeFor, learnPageSize and 35 more | 157, 161, 163, 168, 173, 174, 191 | open |
| 181 | `worker/lines-sport.js` | 15 | PREFIX, BLOCKED, SPORTY, SIDED, ENDED, OLD | 182, 208, 209, 211, 216 | open |
| 182 | `worker/lines.js` | 21 | linesPage, linesBooks, JSON_TYPE, piece, whole, BOOK_SRC | 157, 181 | open |
| 183 | `worker/picks-01.js` | 99 | userOf, sbIdOf, cleanPick, movedOf, picksDelete, byHand, picksPost, DAY and 4 more | 149, 179, 184, 185, 190, 191 | open |
| 184 | `worker/picks-02.js` | 62 | picksGet, settlePicks, goneNow, newerPick, newestOf | 183, 185, 189, 190, 191 | open |
| 185 | `worker/picks.js` | 4 |  | 157, 183, 184 | open |
| 186 | `worker/push-01.js` | 89 | pushBucket, pushB64u, pushUnb64u, pushCat, pushHmac, pushLoad, pushChange, pushKeysOk and 11 more | 187, 189 | open |
| 187 | `worker/push-02.js` | 100 | pushSendAll, pushSettledMessage, pushSettled, pushOut, pushRetry, pushCleanSub, pushRenew, pushRoute and 2 more | 186, 189 | open |
| 188 | `worker/push-03.js` | 8 | pushItemOf | 189 | open |
| 189 | `worker/push.js` | 5 |  | 157, 184, 186, 187, 188 | open |
| 190 | `worker/settle.js` | 42 | actualOf, scoreOf, verdict, finalsLookup, AF_MARKETS, MARKET_IDS, SIDES, VOID_WAIT_MS | 173, 176, 177, 183, 184, 216 | open |
| 191 | `worker/store.js` | 42 | hasStore, getJson, putJson, update, list, del, PREFIX | 157, 173, 176, 177, 178, 180, 183, 184, 212 | open |
| 192 | `worker/usage.js` | 41 | readUsage, usageRoute, backgroundAllowed, USAGE_CACHE_S, FREE_DAILY, BACKGROUND_CAP | 157 | open |

## 22. App: service worker and small pages

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 193 | `sw-app.js` | 143 | mine, relPath, keyOf, timed, savedCopy, isHome, sameBytes, roomLeft and 15 more |  | open |

## 23. Jobs and tools that run on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 194 | `tools/audit.mjs` | 70 | files, links, paths, map, front, at, SUBJECTS, PATHS and 4 more | 200 | open |
| 195 | `tools/backtest-core-01.mjs` | 87 | leagueNumbers, rate, lastFive, lists, decideOld, truster, judge, MARKETS and 18 more | 135, 196, 197, 226, 231 | open |
| 196 | `tools/backtest-core-02.mjs` | 36 | replay | 195, 197, 226, 231 | open |
| 197 | `tools/backtest-core.mjs` | 4 |  | 195, 196, 198, 221, 228, 237 | open |
| 198 | `tools/backtest-job.mjs` | 32 | run, day, addBook, share, store | 135, 197, 224, 226, 231, 233, 242 | open |
| 199 | `tools/brain-open.mjs` | 44 | ROOT, odd, store, me, key, ssh, there, closed and 1 more | 224, 243, 244 | open |
| 200 | `tools/build.mjs` | 38 | pieces, lost, where, ROOT, read, targets, bodyOf, build | 194, 242, 243, 244, 245, 246, 247, 248 | open |
| 201 | `tools/clock-jobs.mjs` | 4 | HOUR, JOBS | 202, 242 | open |
| 202 | `tools/clock.mjs` | 23 | late, main | 201, 244, 247 | open |
| 203 | `tools/engine-lock.client.js` | 173 | load, tok, save, clearTok, until, newer, open, css and 24 more | 1, 30, 39, 53, 70, 77, 94, 142, 144, 156 | open |
| 204 | `tools/ev-lab.mjs` | 62 | fairOf, bothPrices, measure, sum, lab, tellLab, LEVELS, BOOK_MARKS and 5 more | 216 | open |
| 205 | `tools/every-ten.mjs` | 19 | loop, EVERY_S, nextAt, run | 247 | open |
| 206 | `tools/honest-core.mjs` | 61 | honestAt, solve, walk, mean, score, report, table, RULE and 7 more | 216 | open |
| 207 | `tools/lines-check.mjs` | 39 | unpacked, gameOf, table, run, num, eventsIn | 167, 242 | open |
| 208 | `tools/lines-core-01.mjs` | 101 | sportyRow, sportyMarkets, packSporty, packBook, packScores, fairLine, look, turn and 12 more | 181, 209, 210 | open |
| 209 | `tools/lines-core-02.mjs` | 62 | loadDay, gameAt, addLines, foldPiece, coverage, pieceCount, countPiece, ENDED | 168, 181, 208, 210 | open |
| 210 | `tools/lines-core.mjs` | 4 |  | 208, 209, 211 | open |
| 211 | `tools/lines-job.mjs` | 52 | trouble, readScores, main, HOUR, scoreDays | 168, 181, 210, 212, 224, 242, 244 | open |
| 212 | `tools/lines-names.mjs` | 22 | sportyHealth, findGame, TOL_MS, like, alike | 173, 191, 211 | open |
| 213 | `tools/lock-inputs.mjs` 🔒 | 30 | read, lockedFiles, unread, check, root, sha, skip |  | open |
| 214 | `tools/locked-notes.mjs` | 63 | check, markdown, ROOT, at, load, bare, bareOf | 241 | open |
| 215 | `tools/money-core.mjs` | 46 | priceAt, moneyOf, priceRule, readDays, MONEY_DAYS, BOOK_MARKS, dayOf, paidFor and 3 more | 216 | open |
| 216 | `tools/own-job.mjs` | 22 | betsOf, run, LEARN | 135, 168, 181, 190, 204, 206, 215, 224, 233, 242 | open |
| 217 | `tools/past-lines-ask.mjs` | 7 | source | 221 | open |
| 218 | `tools/past-lines-job.mjs` | 14 | runLines | 219, 224, 233, 242 | open |
| 219 | `tools/past-lines.mjs` | 60 | side, rowOf, readLines, listed, readGames, joinGames, CORE, num and 8 more | 218, 221 | open |
| 220 | `tools/players-core.mjs` | 56 | squad, missing, absences, fit, judge, tonight, plays, marked and 6 more | 221 | open |
| 221 | `tools/players-job.mjs` | 36 | run, r4, looksOf | 197, 217, 219, 220, 222, 223, 224, 242, 244 | open |
| 222 | `tools/players-read.mjs` | 19 | minutes, readBox, readOut, readBoxes, SITE, column | 221, 223 | open |
| 223 | `tools/players-sport.mjs` | 15 | readTeam, misses, STEP, LEAGUES, appRows | 221, 222, 226, 233 | open |
| 224 | `tools/r2-store.mjs` | 26 | openStore | 198, 199, 211, 216, 218, 221, 225, 227, 228, 229 | open |
| 225 | `tools/ratings-bench.mjs` | 25 | bench, LATER_FROM, all, TRY, HOW, f | 224, 226, 227, 233, 242 | open |
| 226 | `tools/ratings-core.mjs` | 81 | prepare, track, blend, follow, TOTAL, SPORT, LEVEL, RATING and 3 more | 135, 195, 196, 198, 223, 225, 227, 228, 237 | open |
| 227 | `tools/ratings-fit.mjs` | 61 | rowsOf, trust, beside, grid, lossOf, tune, weights, run and 5 more | 224, 225, 226, 233, 242 | open |
| 228 | `tools/ratings-job.mjs` | 63 | openOf, lastGames, rateNext, rateSince, runRatings, beside, ID, day and 4 more | 135, 173, 197, 224, 226, 233, 242 | open |
| 229 | `tools/room.mjs` | 26 | folderOf, folders, requests, run, DAY | 162, 224, 242 | open |
| 230 | `tools/run-end.js` | 25 | runFault, endRun, watchOwn, FEW | 239 | open |
| 231 | `tools/scoreboard.mjs` | 38 | addCells, scoreboard, readCells, call, z, newCells, STEPS, newCalls and 2 more | 195, 196, 198 | open |
| 232 | `tools/season-fill.mjs` | 13 | runFill | 224, 233, 242 | open |
| 233 | `tools/season-store.mjs` | 55 | packGame, source, readWeeks, fillLeague, SEASONS, sum, seasonOf, weeksOf and 3 more | 173, 198, 216, 218, 223, 225, 227, 228, 232, 237 | open |
| 234 | `tools/settings-core-01.mjs` | 101 | solve, fit, miss2, walk, row, sums, choose, holds and 17 more | 235, 236 | open |
| 235 | `tools/settings-core-02.mjs` | 61 | rules, prove, shut, addTo, tellSettings, tellChoice, tellProof, tellRules and 4 more | 234, 236 | open |
| 236 | `tools/settings-core.mjs` | 4 |  | 234, 235, 238 | open |
| 237 | `tools/settings-job.mjs` | 17 | bring, pair, load, plan | 197, 226, 233, 238, 242 | open |
| 238 | `tools/settings-run.mjs` | 24 | thread, main | 224, 236, 237 | open |
| 239 | `tools/shadow-run.js` | 123 | dryOf, serve, http, numberOf, ROOT, HORIZON_H, untilOf, TYPES and 3 more | 230, 247 | open |
| 240 | `tools/slate-report.mjs` | 35 | reasonOf, summary, tell, FAULT, day, list | 247 | open |
| 241 | `tools/split-text.mjs` | 26 | readSplit, ROOT | 214 | open |

## 24. Timers on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 242 | `.github/workflows/backtest.yml` | 84 |  | 198, 200, 201, 207, 211, 216, 218, 221, 225, 227 | open |
| 243 | `.github/workflows/brain.yml` | 38 |  | 199, 200 | open |
| 244 | `.github/workflows/clock.yml` | 83 |  | 199, 200, 202, 211, 221 | open |
| 245 | `.github/workflows/deploy-af-worker.yml` | 134 |  | 200 | open |
| 246 | `.github/workflows/locked-inputs.yml` | 19 |  | 200 | open |
| 247 | `.github/workflows/shadow-run.yml` | 93 |  | 200, 202, 205, 239, 240 | open |
| 248 | `.github/workflows/tests.yml` | 181 |  | 200 | open |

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
