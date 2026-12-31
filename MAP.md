# Map of this engine

Written by `node tools/audit.mjs --write`. Do not change it by hand.

The audit goes from number 1 to the last number. A file is finished after two clean audits in a row. When the file is changed, it opens again by itself.

260 files, 0 finished.

- **Works with**: the numbers of the files it shares names with, the closest first. Look at them when a fault leaves the file.
- 🔒: it holds a LOCKED INPUT part, which is changed only when the owner asks for it.

The big files `index.html` are joined from the parts by `node tools/build.mjs`; they are not in this list.

## 01. Start of the page: first safety, addresses, storage, buttons

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 1 | `parts/ORDER-index.html` | 343 | #time-limit-v1, #phone-room-v1, #af-formula-v1, #af-ratings-v1, #line-watch-v1, #slip-book-v1, #engine-one-rule-v1, #look-css and 29 more | 10, 25, 64, 78, 96, 142, 143, 144, 152, 215 | open |
| 2 | `parts/01-start/01-addresses.js` | 6 |  | 78, 150 | open |
| 3 | `parts/01-start/02-boot-errors-02.js` | 24 |  | 4, 36 | open |
| 4 | `parts/01-start/02-boot-errors.js` | 95 | spawnFatalTerminal, __betceoWatchdogError, __betceoWatchdogRejection, whenLoaded, __BETCEO_WATCHDOG_LOADED, __BETCEO_ENGINE_BOOT_SEEN, __BETCEO_FATAL_SHOWN, fetch | 3, 95, 153, 164 | open |
| 5 | `parts/01-start/03-boot.js` | 87 | afSyncBodyScrollLock, closeTrackerExportChooser, boot, __afOpenTracker, triggerTrackerMilitaryRaid, __BETCEO_ENGINE_BOOT_SEEN, TT | 14, 20, 35, 40, 41, 42, 45, 95, 96, 164 | open |
| 6 | `parts/01-start/04-on-click.js` | 14 |  | 56 | open |

## 03. Leagues and teams

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 7 | `parts/03-leagues-and-teams/01-league-picker.js` | 64 | init, opts, letterOf, label, render, measure, jump, open and 4 more | 152, 153 | open |

## 04. Where games, results and statistics come from

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 8 | `parts/04-data-sources/01-fetch-stats.js` 🔒 | 50 | fetchStats | 5, 14, 17, 20, 35, 36, 52, 78, 95, 150 | open |

## 05. Games of the day and betting lines

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 9 | `parts/05-games-and-lines/01-fetch-json-02.js` 🔒 | 30 | afTimestampMs, afUpcomingFixture, afSportyPrematchStatus | 12, 13, 25, 62, 68, 70, 150 | open |
| 10 | `parts/05-games-and-lines/01-fetch-json.js` 🔒 | 82 | fetchJson, afUsageFmt, afUsageBadgeHtml, afUsageRefresh, afAddSportyId, afSportyIdCandidates, afSportyBookEventRef, _cache and 3 more | 1, 12, 13, 14, 17, 19, 25, 49, 95, 96 | open |
| 11 | `parts/05-games-and-lines/02-same-team-names.js` 🔒 | 36 | afTokenEditDistanceOne, afVerifiedSamePlayer | 35, 70 | open |
| 12 | `parts/05-games-and-lines/03-fetch-verified-prematch-event-02.js` 🔒 | 80 | afFixtureFromEvent, afSportyListRows, afVerifiedEventFromRawListMarkets, afVerifiedEventFromFixtureSnapshot, afLineBookable, afBucket, AF_HIST_TTL_MS | 9, 10, 13, 14, 15, 17, 35, 68, 70, 77 | open |
| 13 | `parts/05-games-and-lines/03-fetch-verified-prematch-event.js` 🔒 | 101 | afSportyParticipants, afSportyParticipantIds, afFetchVerifiedPrematchEvent | 9, 10, 12, 16, 25, 68, 69, 72, 77, 84 | open |
| 14 | `parts/05-games-and-lines/04-load-fixtures.js` 🔒 | 95 | afFreshRestore, afHistoryEdited, clearInputs, onLeagueChange, watDayBounds, loadFixtures, onFixtureSelect, AF_LINE_IDS and 4 more | 5, 8, 10, 12, 16, 20, 35, 95, 152, 164 | open |
| 15 | `parts/05-games-and-lines/05-pick-main-line.js` 🔒 | 70 | afOutcomeActive, afIsQuarterLine, afOutcomeSide, afSpecLine, pickMainLine, afLinesFromMarkets, afLineBoxValue, afFillLineBoxes and 3 more | 12, 14, 16, 21, 23, 35, 36, 40, 54, 95 | open |
| 16 | `parts/05-games-and-lines/06-fetch-lines.js` 🔒 | 39 | afListYoung, fetchLines, afShowLines, AF_LIST_YOUNG_MS | 5, 13, 14, 15, 22, 35, 68, 95, 150 | open |

## 06. Last matches (form) and head to head

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 17 | `parts/06-form-and-meetings/01-load-match-data.js` 🔒 | 60 | afFetchHistory, afTeamGames, afMeetingRow, afFetchH2H, afLoadMatchData | 8, 10, 12, 19, 69, 78, 95, 142, 148, 152 | open |
| 18 | `parts/06-form-and-meetings/02-the-same-reading-as-the-engine.js` | 43 | parseCount, badCount, updateLabels, updateAll, afUpdateSampleCountLabels | 52, 148, 152, 153 | open |

## 08. The engine: the numbers behind a prediction

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 19 | `parts/08-engine/01-ratings.js` | 62 | afRatingsInstall, pull, ready, later, take, fresh, row, find and 4 more | 10, 17, 21, 36, 51, 52, 55, 71, 96, 142 | open |
| 20 | `parts/08-engine/02-request-run.js` | 61 | afHomeEligible, afOnlyShown, afShowPredicted, afRunPressed, afRequestRun, relabel, afBoundNames, afInvalidateMatchup and 6 more | 5, 8, 14, 35, 36, 37, 40, 54, 95, 152 | open |
| 21 | `parts/08-engine/03-predict-legs-02.js` | 53 | afPredictLegs | 15, 19, 22, 23, 24, 25, 30, 51, 54, 95 | open |
| 22 | `parts/08-engine/03-predict-legs.js` 🔒 | 86 | effectiveEdge, afEdgeText, afProjText, afGradeOf, evaluate, afExpectedOpenTotalMarketIssues, afRunBlockReason, afRefreshLinesBeside and 5 more | 14, 16, 21, 36, 39, 51, 52, 54, 95, 143 | open |
| 23 | `parts/08-engine/04-sportybet-first.js` | 88 | catalogue, legState, filterRows, guard, AF_SPORTY_FIRST | 15, 21, 78, 95, 150, 152 | open |
| 24 | `parts/08-engine/05-af-batch1.js` | 56 | freshness, verifiedGate, apply, AFBatch1 | 21, 26, 71, 147 | open |
| 25 | `parts/08-engine/06-af-evidence.js` | 35 | identity, record, closingSlots, send, AFEvidence | 1, 9, 10, 13, 21, 29, 64, 88, 90, 147 | open |
| 26 | `parts/08-engine/07-af-intervals.js` | 28 | interval, bestAlternate, apply, AFBatch3 | 21, 22, 24, 28 | open |
| 27 | `parts/08-engine/08-af-core.js` | 30 | devig, partTrust, demoteJudge, apply, AFBatch4 | 21, 164 | open |
| 28 | `parts/08-engine/09-af-context.js` | 42 | terms, adapters, guard, apply, AFBatch5 | 21, 26, 30, 157 | open |
| 29 | `parts/08-engine/10-af-learning.js` | 50 | fitCalibration, withPrior, evMargin, leagueMonitor, joint, drift, apply, AFBatch6 | 21, 25, 143, 147, 164 | open |
| 30 | `parts/08-engine/11-af-supply.js` | 145 | guard, contextFrom, applyContext, epaFromCsv, fetchEpa, windFromNws, fetchWind, kick and 6 more | 21, 28, 89, 143, 147, 148, 152, 162 | open |

## 09. Predict page: from the numbers to the pick

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 31 | `parts/09-predict/01-page-league-section-02.html` | 63 | #marketSection, #mAutoTag, #marketAutoStatus, #marketCoreGrid, #ftMarketCell, #ftMarketLabel, #ftMarket, #h1MarketCell and 37 more | 148, 164 | open |
| 32 | `parts/09-predict/01-page-league-section.html` | 73 | #leagueSection, #leagueSelect, #fixtureSection, #fixtureToolbar, #fixturesTodayBtn, #fixturesTomorrowBtn, #fixtureSelectLabel, #fixtureSelect and 8 more | 164 | open |
| 33 | `parts/09-predict/02-page-h2h-1-h-section-02.html` | 66 | #trackerModal, #trackerHeadTitle, #trackerStatusLabel, #trackerAutoParlayBtn, #trackerMilitaryRaidBtn, #trackerConfigBtn, #trackerCopyDataBtn, #engineHealthBatteryWrap and 4 more |  | open |
| 34 | `parts/09-predict/02-page-h2h-1-h-section.html` | 67 | #useFTH2HLabel, #aFTH2H, #useFTH2HAllowedLabel, #bFTH2H, #h2h1HSection, #use1HH2HLabel, #a1HH2H, #use1HH2HAllowedLabel and 5 more | 152, 156, 164 | open |
| 35 | `parts/09-predict/03-make-sections-collapsible.js` | 57 | normName, afTok, afFoldTok, statsSig, wilson, setVal, setTag, fmtDT and 15 more | 5, 8, 14, 15, 16, 20, 36, 40, 41, 95 | open |
| 36 | `parts/09-predict/04-run-engine.js` | 67 | runEngine, afH2HFromInputs, __afLastModel, __afHeld, afRatingsCame | 3, 5, 8, 15, 19, 20, 22, 35, 51, 95 | open |
| 37 | `parts/09-predict/05-render-rows.js` | 65 | explainDetails, afLockHistory, afLockOldChoose, afLockRankChoose, renderRows, g_tracker | 5, 20, 21, 22, 35, 41, 51, 88, 95, 164 | open |

## 10. Tracked Picks page

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 38 | `parts/10-tracked-picks/01-page-tracker-analytics-panel.html` | 100 | #trackedPicksWrap, #trackerAnalyticsPanel, #trackerEmpty, #trackedPicksTable, #trackedPicksBody, #trackerDeleteConfirm, #trackerDeleteConfirmText, #trackerDeleteCancelBtn and 21 more | 153, 164, 215 | open |
| 39 | `parts/10-tracked-picks/02-one-pick-02.js` | 47 | afOnePick | 22, 37, 40, 41, 44, 51, 52, 54, 95, 150 | open |
| 40 | `parts/10-tracked-picks/02-one-pick.js` | 59 | afMainLineOnly, trackerParse, trackerJoinUnread, trackerLoad, afEventTimeMs, archiveOldTrackedPicks, trackerSave, watDayKey and 4 more | 5, 35, 41, 42, 43, 44, 45, 69, 90, 95 | open |
| 41 | `parts/10-tracked-picks/03-track-picks.js` | 53 | trackPicks, afPickFingerprint, afAckSyncedPicks, afDelOut, afSendDeleted, afNoteDeleted, afSyncRetrySoon, syncPicksToWorker and 5 more | 5, 10, 35, 37, 39, 40, 42, 43, 44, 95 | open |
| 42 | `parts/10-tracked-picks/04-pull-worker-picks-02.js` | 31 | pullWorkerPicks, __afPullFailed | 5, 10, 35, 37, 40, 41, 43, 44, 49, 95 | open |
| 43 | `parts/10-tracked-picks/04-pull-worker-picks.js` | 87 | scheduleLiveClockPoll, pollLiveGameClocks, afLivePull, afLiveRow, afLiveBlockHtml, raidLog, afReconcileBuckets, afPurgeZombieKeys and 1 more | 5, 10, 37, 40, 41, 42, 44, 48, 49, 95 | open |
| 44 | `parts/10-tracked-picks/05-render-tracker.js` | 86 | afRestorePicks, afResolveRenderedPick, renderTracker, g_trackerRendered, __afAutoFilter, __trackerRenderLimit | 5, 40, 41, 42, 43, 56, 95, 96, 147, 164 | open |
| 45 | `parts/10-tracked-picks/06-tracker-text.js` | 34 | trackerText, copyText, saveTrackerTextFile, openTrackerExportChooser, g_scrollLockY | 5, 37, 40, 50, 85, 95 | open |
| 46 | `parts/10-tracked-picks/07-tracker-fullscreen-02.js` | 48 | check, consider, queue, install, __v4Fullscreen | 47, 152, 153 | open |
| 47 | `parts/10-tracked-picks/07-tracker-fullscreen.js` | 101 | cs, alphaOf, isOpenStyle, stillOpen, sheetOf, opaque, isFullOverlay, lockedY and 11 more | 46, 152, 215 | open |

## 11. Settling picks: win, loss, push

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 48 | `parts/11-settle-picks/01-actual-of.js` | 31 | afActualOf, afScoreOf, afResultText, settlePick, afScoreOk | 42, 43, 44, 49, 90, 95, 164 | open |
| 49 | `parts/11-settle-picks/02-auto-settle.js` | 88 | afResultStatusForActual, afCountNow, afSettleLive, afDecidedStands, afFinalizeEarly, autoSettle, afOnNow, g_afSettleConflictSeen and 4 more | 5, 10, 37, 40, 42, 43, 44, 48, 95, 146 | open |
| 50 | `parts/11-settle-picks/03-open-manual-settle.js` | 34 | openManualSettle, reportText | 5, 35, 37, 40, 41, 44, 45, 49, 95, 143 | open |

## 12. Learner

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 51 | `parts/12-learner/01-take-thresholds.js` | 47 | noPlay, readTeam, computeModel, afShutWhy, afSoon, afTakeThresholds, loadWorkerThresholds, AF_MODEL_VERSION and 6 more | 5, 21, 22, 36, 37, 52, 54, 55, 56, 95 | open |
| 52 | `parts/12-learner/02-learn-record.js` | 64 | afEdgeBase, afLearnLoad, afLearnRecord, afSavedMap, afNewestSaved, afDqOf, afSavedPut, pullSavedPredictions and 4 more | 5, 8, 10, 22, 39, 51, 54, 63, 95, 148 | open |
| 53 | `parts/12-learner/03-league-trust-html-02.js` | 15 | afLearnFlush | 10, 22, 51, 52, 54, 162 | open |
| 54 | `parts/12-learner/03-league-trust-html.js` | 98 | afIdsOf, afSavedRowsFor, afFinalOf, loadLeagueTrust, afTrustReady, afHoldOver, afTrustCame, afLeaguePausedWhy and 9 more | 5, 10, 20, 21, 22, 51, 52, 56, 95, 164 | open |
| 55 | `parts/12-learner/04-change-log-html.js` | 26 | configText, changeLogHtml, brainHtml, ownGamesHtml, AF_MK_NAME | 5, 19, 22, 51, 56, 90, 95, 96, 144, 164 | open |
| 56 | `parts/12-learner/05-config-page-html.js` | 82 | debugHtml, healthHtml, afLearnRefresh, configPageHtml, g_afLearn | 6, 44, 51, 54, 55, 95, 96, 143, 147, 164 | open |

## 14. Auto Parlay

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 57 | `parts/14-auto-parlay/01-page-ap-modal-02.html` | 51 | #apMultiPanel, #apMultiTitle, #apMultiX, #apMultiLbl, #apMultiMinus, #apMultiN, #apMultiPlus, #apMultiGo and 23 more | 61 | open |
| 58 | `parts/14-auto-parlay/01-page-ap-modal.html` | 85 | #apModal, #apHead, #apClose, #apToolbar, #apLegsMinus, #apLegs, #apLegsPlus, #apDayWrap and 21 more | 143 | open |
| 59 | `parts/14-auto-parlay/02-load-02.js` | 63 | idbPut, idbGet, idbFlush, save, hydrateFromIdb, gradeRank, abGrade, autoBookOk and 4 more | 60, 62, 63, 64, 65, 68, 71, 78, 86, 95 | open |
| 60 | `parts/14-auto-parlay/02-load.js` | 92 | $, sleep, esc, fin, clampInt, withTimeout, dayKeyOf, keyToOffset and 11 more | 59, 66, 68, 75, 76, 78, 79, 81, 84, 87 | open |
| 61 | `parts/14-auto-parlay/03-draw-leagues-all-02.js` | 79 | drawLeaguesAll, leagueLabel, discoveryCoverageWarning, apToDay, byName, letter | 10, 43, 57, 60, 62, 64, 65, 66, 70, 93 | open |
| 62 | `parts/14-auto-parlay/03-draw-leagues-all.js` | 94 | candFromPick, bestOfGame, dirOfCand, leagueTier, candKey, pickLabel, marketLabel, fmtPct and 10 more | 9, 59, 61, 65, 70, 77, 79, 85, 86, 95 | open |
| 63 | `parts/14-auto-parlay/04-discover-02.js` | 47 | afSavedAtOf, afTrackedResult, afLinesOfState, afSavedResult | 37, 52, 54, 59, 62, 64, 65, 66, 69, 95 | open |
| 64 | `parts/14-auto-parlay/04-discover.js` | 80 | discover, afDiagnostic, setErr, afPaidAt, afBookAt, afPublishLegs | 1, 25, 59, 60, 61, 63, 65, 66, 68, 73 | open |
| 65 | `parts/14-auto-parlay/05-predict-one-once-02.js` 🔒 | 61 | fillReady, fillSoon, normGrade, candidateKey, edgePct, h2hPass, afSelectLock, pruneAutoMarketCache and 6 more | 36, 37, 39, 59, 62, 66, 68, 71, 86, 95 | open |
| 66 | `parts/14-auto-parlay/05-predict-one-once.js` | 92 | predictOneOnce, apWaitAgain, predictOne, fillTurn | 60, 61, 62, 63, 64, 65, 68, 71, 73, 75 | open |
| 67 | `parts/14-auto-parlay/06-scan-day-02.js` | 52 | scanDay, lane, marketLane, __afScanOrder | 60, 62, 65, 68, 70, 86, 95, 157 | open |
| 68 | `parts/14-auto-parlay/06-scan-day.js` | 99 | leagueCacheFresh, autoMarketCacheKey, autoFixtureFromGame, startAutoMarketPreflight, takeAutoMarketPreflight, prefetchAutoMarketsAhead, autoTotalMarketStatus, filterTotalMarketFixtures and 2 more | 9, 12, 13, 15, 16, 60, 65, 66, 67, 71 | open |
| 69 | `parts/14-auto-parlay/07-seed-available-games-02.js` 🔒 | 66 | afMatchIdentity, getLines, histFor, guard, trackIt, afH2HRequiredHits, afH2HLatest | 13, 15, 17, 22, 35, 37, 40, 71, 72, 95 | open |
| 70 | `parts/14-auto-parlay/07-seed-available-games.js` 🔒 | 77 | seedAvailableGames, afLeaguesForDay, fetchFixtures, afSamePlayer | 9, 10, 11, 12, 14, 61, 62, 64, 65, 95 | open |
| 71 | `parts/14-auto-parlay/08-predict-core-02.js` 🔒 | 93 | afPredictCore, afAvail, afMarketLines, autoAvailableMarketLabel, afSameBookSelection, afFreshBookPick, pendingFor, scopeGames | 59, 65, 66, 68, 69, 73, 75, 78, 86, 95 | open |
| 72 | `parts/14-auto-parlay/08-predict-core.js` | 49 | afH2HEvidence, afH2HGateReason, afFormEvidence, afDecideLeg, __afEngineBridge | 13, 21, 22, 36, 37, 65, 69, 88, 95, 155 | open |
| 73 | `parts/14-auto-parlay/09-render-02.js` | 57 | runLoop, pauseRun, counts | 52, 60, 61, 64, 66, 71, 75, 84, 86, 87 | open |
| 74 | `parts/14-auto-parlay/09-render-03.js` | 80 | render, markSeg | 60, 61, 77, 79, 150, 163 | open |
| 75 | `parts/14-auto-parlay/09-render.js` | 73 | acquireWake, releaseWake, sigOfData, sigChanged, recheckSaved, lane, _wakeGen, AP_RECHECK_MS | 60, 66, 69, 71, 73, 86, 95, 150 | open |
| 76 | `parts/14-auto-parlay/10-render-all-games-02.js` | 83 | availableMarketRows, isLocked, row, makeSlipSnapshot | 15, 60, 61, 62, 71, 77, 79, 81, 95, 152 | open |
| 77 | `parts/14-auto-parlay/10-render-all-games.js` | 80 | lineOf, renderAllGames, _moved, candidates, addCandidate | 12, 13, 60, 62, 65, 71, 74, 76, 78, 95 | open |
| 78 | `parts/14-auto-parlay/11-render-book-02.js` | 54 | preflightLegs, poolMap, worker, afPriceNow, afBookRows, afOwnSide, validateLegs | 1, 2, 60, 71, 79, 81, 82, 85, 86, 162 | open |
| 79 | `parts/14-auto-parlay/11-render-book.js` | 91 | slipSnapshotKey, slipSel, renderBook, afParlayGroupCounts, slipStats, parlayText, bookBaseUrl, legName and 6 more | 60, 62, 76, 78, 80, 81, 83, 85, 86, 164 | open |
| 80 | `parts/14-auto-parlay/12-book-slip-now-02.js` | 49 | bkLoad, codesLostHtml, bkSave, bkKeep, bkCut, bkAdd, bkReset, openGames and 2 more | 61, 79, 81, 83, 85, 156, 164 | open |
| 81 | `parts/14-auto-parlay/12-book-slip-now.js` | 110 | bookSafe, bangCode, bangHtml, postBook, sortByKickoff, splitIsCorrect, legLine, bindCopyBox and 4 more | 60, 62, 78, 79, 80, 82, 83, 85, 86, 162 | open |
| 82 | `parts/14-auto-parlay/13-run-split-02.js` | 33 | runSplit | 60, 77, 78, 79, 81, 83, 85, 147, 150, 162 | open |
| 83 | `parts/14-auto-parlay/13-run-split.js` | 85 | rndLoad, rndSave, rndReset, multiKey, multiN, askGone, setMultiN, updateMultiHint and 11 more | 61, 76, 77, 78, 79, 80, 81, 82, 85, 164 | open |
| 84 | `parts/14-auto-parlay/14-run-random-02.js` | 45 | apIntentSet, apIntentClear, apIntentGet, apAutoResume, apAutoResumeSoon, AF_AP_INTENT_MAX_MS, AF_AP_NOTIFY_ASKED_KEY | 13, 54, 60, 64, 65, 66, 73, 85, 86, 87 | open |
| 85 | `parts/14-auto-parlay/14-run-random.js` | 102 | runRandom, bindMulti, copyText, fallback, availableMap, openLeagues, closeLeagues, drawLeagues and 2 more | 10, 45, 52, 62, 78, 79, 80, 81, 83, 86 | open |
| 86 | `parts/14-auto-parlay/15-bind-02.js` | 88 | bindLeagueAZ, jump, go, init, TTAutoParlay, TTAP | 59, 62, 65, 71, 73, 75, 79, 84, 85, 87 | open |
| 87 | `parts/14-auto-parlay/15-bind.js` | 99 | apAskNotifyOnce, apNotifyDone, openPanel, closePanel, clearAll, forgetAll, bind, setLegs and 3 more | 44, 60, 62, 65, 73, 84, 85, 86, 102, 152 | open |
| 88 | `parts/14-auto-parlay/16-lock-rank-02.js` | 46 | decide, choose, describe, LockRankV1 | 25, 37, 52, 72, 89, 152, 155 | open |
| 89 | `parts/14-auto-parlay/16-lock-rank.js` | 101 | gradeRank, outcome, prob, newStats, slot, addRow, buildStats, score and 4 more | 30, 64, 88, 143, 147, 148, 152, 158 | open |

## 15. Results by match and reports

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 90 | `parts/15-results-and-reports/01-report-html.js` | 52 | reportHtml, _sevClass | 25, 35, 40, 44, 48, 51, 55, 95, 96, 164 | open |
| 91 | `parts/15-results-and-reports/02-results-by-match-1-02.js` | 53 | allRows, oneEach, build, put, render | 61, 92, 93, 152, 157, 164 | open |
| 92 | `parts/15-results-and-reports/02-results-by-match-1-03.js` | 53 | save, open, close, addButton, __rvRepaint, ResultsView, installResultsView | 5, 61, 91, 93, 94, 152, 164 | open |
| 93 | `parts/15-results-and-reports/02-results-by-match-1.js` | 56 | gradeScore, winOf, cmpPick, dayKey, dayLabel, badge, install | 60, 61, 64, 66, 70, 71, 91, 92, 143, 152 | open |
| 94 | `parts/15-results-and-reports/03-results-by-match-2.js` | 39 | actualText, winPct, rows | 37, 44, 49, 56, 61, 90, 92, 95, 96, 164 | open |

## 16. Debug

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 95 | `parts/16-debug/01-engine-debug.js` 🔒 | 91 | isFiniteVal, afIsHcp, afHcpText, afLineText, afTableText, afPickText, afSideOfPick, trackerDebug and 37 more | 5, 14, 22, 36, 40, 44, 51, 52, 56, 62 | open |
| 96 | `parts/16-debug/02-debug-panel.js` | 81 | configHtml, log, clear, toggleFilter, copy, _render, open, close and 21 more | 1, 5, 10, 44, 56, 90, 95, 143, 152, 164 | open |

## 17. Phone app: messages, storage, refresh, cloud copy

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 97 | `parts/17-phone-app/01-refresh-fab.js` | 94 | clamp, vw, vh, place, saved, save, wait, refreshToNewest and 2 more | 153, 156, 164 | open |
| 98 | `parts/17-phone-app/02-app-notify-02.js` | 31 | appNotifyPanel | 96, 99, 147, 152, 164 | open |
| 99 | `parts/17-phone-app/02-app-notify.js` | 101 | cfg, saveCfg, txt, perm, swReg, show, api, keyBytes and 13 more | 37, 62, 78, 98, 150, 159, 162, 164 | open |
| 100 | `parts/17-phone-app/03-app-fullbleed.js` | 32 | solid, bgOf, overlayAt, check, soon, start | 153 | open |
| 101 | `parts/17-phone-app/04-refresh-on-open-02.js` | 15 | __refreshOnOpen | 102 | open |
| 102 | `parts/17-phone-app/04-refresh-on-open.js` | 101 | touched, busy, held, offer, typing, reloadOnce, askWorker, check | 60, 87, 101, 150, 152, 156, 215 | open |

## 18. Look: colours, sizes, places

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 103 | `parts/18-look/01-engine-1-ffffff-dark-mode-02.css` | 85 |  | 164 | open |
| 104 | `parts/18-look/01-engine-1-ffffff-dark-mode-03.css` | 71 |  | 61, 164 | open |
| 105 | `parts/18-look/01-engine-1-ffffff-dark-mode-04.css` | 101 |  | 61, 164 | open |
| 106 | `parts/18-look/01-engine-1-ffffff-dark-mode-05.css` | 7 |  | 164 | open |
| 107 | `parts/18-look/01-engine-1-ffffff-dark-mode.css` | 63 |  | 164 | open |
| 108 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-02.css` | 88 |  | 164 | open |
| 109 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-03.css` | 76 |  | 153, 164 | open |
| 110 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-04.css` | 68 |  | 164 | open |
| 111 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list.css` | 97 |  | 164 | open |
| 112 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-02.css` | 64 |  | 61, 164 | open |
| 113 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-03.css` | 95 |  | 162, 164 | open |
| 114 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-04.css` | 101 |  | 153, 164, 215 | open |
| 115 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-05.css` | 12 |  |  | open |
| 116 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table.css` | 59 |  |  | open |
| 117 | `parts/18-look/04-engine-4-engine-alert-dark-mode-02.css` | 93 |  | 164 | open |
| 118 | `parts/18-look/04-engine-4-engine-alert-dark-mode-03.css` | 96 |  | 61, 164 | open |
| 119 | `parts/18-look/04-engine-4-engine-alert-dark-mode-04.css` | 46 |  | 162, 164 | open |
| 120 | `parts/18-look/04-engine-4-engine-alert-dark-mode.css` | 101 |  |  | open |
| 121 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-02.css` | 96 |  | 61 | open |
| 122 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-03.css` | 82 |  | 61, 162 | open |
| 123 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-04.css` | 100 |  |  | open |
| 124 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye.css` | 53 |  |  | open |
| 125 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-02.css` | 68 |  | 61, 162 | open |
| 126 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-03.css` | 68 |  | 61, 162 | open |
| 127 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-04.css` | 80 |  | 162, 164 | open |
| 128 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel.css` | 100 |  | 61, 164 | open |
| 129 | `parts/18-look/07-theme.js` | 12 |  | 152, 164 | open |
| 130 | `parts/18-look/08-league-picker.css` | 18 |  | 162 | open |
| 131 | `parts/18-look/09-auto-parlay-02.css` | 98 |  | 61, 164 | open |
| 132 | `parts/18-look/09-auto-parlay-03.css` | 100 |  | 164 | open |
| 133 | `parts/18-look/09-auto-parlay-04.css` | 74 |  | 61, 162, 164 | open |
| 134 | `parts/18-look/09-auto-parlay.css` | 88 |  | 61, 164 | open |
| 135 | `parts/18-look/10-learn-style.css` | 70 |  | 61, 162, 164 | open |
| 136 | `parts/18-look/11-settle-style.css` | 86 |  | 153, 162, 164, 215 | open |
| 137 | `parts/18-look/12-phone-chrome-style.css` | 10 |  |  | open |
| 138 | `parts/18-look/13-bottom-gap-of-the-phone.js` | 26 | isStandalone, measureBottomGap, measureTopRed, toggleTop, all, init | 152, 153, 164 | open |
| 139 | `parts/18-look/14-copy-confirm.js` | 12 |  |  | open |
| 140 | `parts/18-look/15-tracker-fullscreen.css` | 30 |  | 164 | open |
| 141 | `parts/18-look/16-touch-area.css` | 27 |  | 152 | open |

## 20. Files that all six engines share

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 142 | `shared/absences.js` | 38 | pull, ready, id, find, ABSENCES_CFG, engineAbsences | 1, 17, 19, 147, 150, 156, 164 | open |
| 143 | `shared/af-formula.js` | 119 | fin, mean, sd, weights, spread, scores, part, halfOf and 16 more | 22, 30, 40, 51, 56, 207, 210, 228, 238, 240 | open |
| 144 | `shared/brain-watch.js` | 36 | pull, rows, BRAIN_WATCH_CFG, engineBrain | 1, 55, 56, 143, 149, 150 | open |
| 145 | `shared/data-quality.js` | 25 | make, count, pack, level, why, html, DataQuality | 21, 44, 62, 76, 147, 148 | open |
| 146 | `shared/decided.js` | 65 | num, grade, sure, forget, again, wait, game, Decided | 43, 49, 96, 143, 147, 162 | open |
| 147 | `shared/edge-lab.js` | 150 | num, miss, pct, sgn, time, played, tally, clv and 30 more | 15, 22, 24, 44, 56, 143, 148, 150, 152, 164 | open |
| 148 | `shared/games-used.js` | 51 | day, last, apart, rest, playedSince, season, recent, label and 7 more | 17, 18, 19, 30, 31, 52, 66, 89, 90, 147 | open |
| 149 | `shared/learner-honest.js` | 22 | last, lines, html, brain, LearnerHonest | 56, 143, 144, 164 | open |
| 150 | `shared/line-watch.js` | 209 | hard, half, noWhole, judge, open, stand, text, firstOf and 31 more | 2, 5, 8, 39, 44, 147, 156, 162, 164, 215 | open |
| 151 | `shared/look.css` | 87 |  | 61, 162, 164 | open |
| 152 | `shared/look.js` | 253 | $, esc, get, put, chosen, phoneDark, isDark, mark and 42 more | 1, 14, 20, 76, 91, 96, 102, 147, 153, 154 | open |
| 153 | `shared/match-list.js` | 60 | games, head, loading, known, row, draw, settle, choose and 4 more | 1, 4, 5, 7, 8, 14, 18, 20, 152, 164 | open |
| 154 | `shared/match-open.js` | 64 | name, link, say, wait, open, choose, dayOf, start and 1 more | 44, 76, 86, 152 | open |
| 155 | `shared/one-rule.js` | 58 | num, need, count, form, agree, reach, hard, paint and 2 more | 39, 41, 52, 54, 56, 60, 62, 63, 65, 66 | open |
| 156 | `shared/phone-room.js` | 169 | open, rows, missing, noted, read, newest, mark, write and 11 more | 20, 34, 39, 40, 42, 43, 44, 51, 52, 150 | open |
| 157 | `shared/price-receipt.js` | 50 | num, price, text, has, book, scope, side, why and 12 more | 1, 22, 28, 41, 42, 44, 67, 69, 91, 194 | open |
| 158 | `shared/price-rule.js` | 30 | price, shut, least, stops, key, list, of, PriceRule | 15, 21, 42, 54, 62, 64, 78, 89, 143 | open |
| 159 | `shared/push-all.js` | 51 | get, put, bytes, pathOf, own, awake, note, ask and 4 more | 78, 99, 152 | open |
| 160 | `shared/raid.js` | 75 | watch, end, say, wait, run, each, fetch, __fetchLimit and 1 more | 43, 164 | open |
| 161 | `shared/slip-bangbet.js` | 76 | id, bare, lines, find, ask, pool, rowsForBook, keyOf and 2 more | 81, 147, 162, 164 | open |
| 162 | `shared/slip-book.js` | 159 | refused, no, say, why, noAnswer, keyOf, idOf, lineIn and 13 more | 30, 41, 50, 53, 76, 78, 81, 82, 150, 164 | open |
| 163 | `shared/slip-mix.js` | 54 | num, ev, allows, worth, pick, table, take, said and 5 more | 60, 74, 76, 77, 87, 143, 147, 152 | open |
| 164 | `shared/table-view.js` | 88 | shown, num, edge, hcp, team, hcpPick, side, margin and 15 more | 5, 14, 37, 44, 48, 54, 55, 56, 79, 96 | open |

## 21. Server: its other files

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 165 | `worker/af-worker-01.js` | 98 | ownPagesOnly, ratingsRoute, TT_LOCK, TT_PUSH_CFG, BUILD, CORS, json, OWN_PAGE and 3 more | 166, 167, 176, 181, 182, 183, 185, 190, 191, 193 | open |
| 166 | `worker/af-worker-02.js` | 24 | appMirrorRoute | 165, 167 | open |
| 167 | `worker/af-worker.js` | 5 |  | 165, 166 | open |
| 168 | `worker/book-lines.js` | 61 | sportyCopy, mainKey, market, joinLines, joinGames, TIE_MS, boxOf, group and 1 more | 169, 175, 176 | open |
| 169 | `worker/book-list.js` | 34 | withFair, eventOf, bookEvents, bookEvent, num, sportyOf, inList | 168, 175, 176, 191 | open |
| 170 | `worker/book-log.js` | 23 | bookEntry, bookNote, bookTell, KEEP, text | 171, 241 | open |
| 171 | `worker/book.js` | 58 | cleanSelections, bookReason, bookSelections, askSporty, bookingLookup, MAX_BOOK_SELECTIONS, gateRefusal | 170, 185, 191 | open |
| 172 | `worker/books-01.js` | 97 | keep, bangbetPrices, bangbetGames, superbetPrices, superbetGames, ask, nextGames, MIN and 14 more | 173, 174, 175, 176 | open |
| 173 | `worker/books-02.js` | 103 | round, store, booksMeta, booksNow, booksTick, booksLast, booksRead, booksHealth and 4 more | 172, 174, 175, 176 | open |
| 174 | `worker/books-03.js` | 29 | shadowPrice, shadowPrices, shadowTell | 172, 173, 175, 176 | open |
| 175 | `worker/books-sport.js` | 16 | OU, PREFIX, AHEAD_H, MARKETS, NAMES, SPORT_NAME, FULL, SUPER and 1 more | 168, 169, 172, 173, 174, 219 | open |
| 176 | `worker/books.js` | 5 |  | 165, 168, 169, 172, 173, 174, 187, 191, 221, 223 | open |
| 177 | `worker/closing.js` | 14 | closingSlots, dueSlots, RECORDED_ONLY |  | open |
| 178 | `worker/config-lab.js` | 14 | configLab, LAB, range, ruleName | 189 | open |
| 179 | `worker/engine-lock-01.js` | 26 | sha256Hex, hmacHex, sameHex, shortText, callerOf, soundCount, TTL_MS, enc and 1 more | 180, 181 | open |
| 180 | `worker/engine-lock-02.js` | 85 | createEngineLock, key, makeToken, valid, route, gate | 179, 181 | open |
| 181 | `worker/engine-lock.js` | 4 |  | 165, 179, 180 | open |
| 182 | `worker/espn.js` 🔒 | 221 | normTeam, teamNames, rowsOf, validFinal, espnJson, fetchDay, fetchWeek, mergeRows and 35 more | 165, 191, 202, 203, 224, 240, 245 | open |
| 183 | `worker/evidence-route.js` | 34 | evidenceRoute | 165, 184 | open |
| 184 | `worker/evidence.js` | 16 | validateRecord, appendOnly, compareAndSwap | 183 | open |
| 185 | `worker/gate.js` 🔒 | 175 | ownerOf, turnHolder, limitedAnswer, cleanState, gatePlace, gateStub, gateMode, sbGate and 20 more | 165, 171, 191 | open |
| 186 | `worker/league-trust.js` | 72 | wilson, tally, leagueStats, evaluateLeagues, leaguePaused, LEAGUE_TRUST_RULES, R, r3 | 189 | open |
| 187 | `worker/learn-01.js` | 99 | cleanDq, cleanFinal, cleanLearnRow, learnPost, savedPredictions, playedLine, settleLearn, DAY and 6 more | 176, 188, 189, 190, 202, 203 | open |
| 188 | `worker/learn-02.js` | 104 | scoreAt, pairedGain, erfc, tuneOne, oneEach, playingVersion, tuneThresholds, thresholdsGet and 5 more | 187, 189, 190, 202, 203 | open |
| 189 | `worker/learn-03.js` | 27 | labRows, leagueTrustPass, leagueTrustGet | 178, 186, 187, 188, 190, 203 | open |
| 190 | `worker/learn.js` | 5 |  | 165, 187, 188, 189, 194 | open |
| 191 | `worker/legacy.js` 🔒 | 275 | leagueOfName, leagueOf, linesOnly, compactUpcoming, getText, putText, pageSizeFor, learnPageSize and 35 more | 165, 169, 171, 176, 182, 185, 203 | open |
| 192 | `worker/lines-sport.js` | 15 | PREFIX, BLOCKED, SPORTY, SIDED, ENDED, OLD | 193, 220, 221, 223, 228 | open |
| 193 | `worker/lines.js` | 21 | linesPage, linesBooks, JSON_TYPE, piece, whole, BOOK_SRC | 165, 192 | open |
| 194 | `worker/picks-01.js` | 99 | userOf, sbIdOf, cleanPick, movedOf, picksDelete, byHand, picksPost, DAY and 4 more | 157, 190, 195, 196, 202, 203 | open |
| 195 | `worker/picks-02.js` | 62 | picksGet, settlePicks, goneNow, newerPick, newestOf | 194, 196, 200, 202, 203 | open |
| 196 | `worker/picks.js` | 4 |  | 165, 194, 195 | open |
| 197 | `worker/push-01.js` | 89 | pushBucket, pushB64u, pushUnb64u, pushCat, pushHmac, pushLoad, pushChange, pushKeysOk and 11 more | 198, 200 | open |
| 198 | `worker/push-02.js` | 100 | pushSendAll, pushSettledMessage, pushSettled, pushOut, pushRetry, pushCleanSub, pushRenew, pushRoute and 2 more | 197, 200 | open |
| 199 | `worker/push-03.js` | 8 | pushItemOf | 200 | open |
| 200 | `worker/push.js` | 5 |  | 165, 195, 197, 198, 199 | open |
| 201 | `worker/registry.js` | 7 | identity, RETENTION, TOURNAMENTS, tournament |  | open |
| 202 | `worker/settle.js` | 42 | actualOf, scoreOf, verdict, finalsLookup, AF_MARKETS, MARKET_IDS, SIDES, VOID_WAIT_MS | 182, 187, 188, 194, 195, 228 | open |
| 203 | `worker/store.js` | 42 | hasStore, getJson, putJson, update, list, del, PREFIX | 165, 182, 187, 188, 189, 191, 194, 195, 224 | open |
| 204 | `worker/usage.js` | 41 | readUsage, usageRoute, backgroundAllowed, USAGE_CACHE_S, FREE_DAILY, BACKGROUND_CAP | 165 | open |

## 22. App: service worker and small pages

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 205 | `sw-app.js` | 143 | mine, relPath, keyOf, timed, savedCopy, isHome, sameBytes, roomLeft and 15 more |  | open |

## 23. Jobs and tools that run on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 206 | `tools/audit.mjs` | 70 | files, links, paths, map, front, at, SUBJECTS, PATHS and 4 more | 212 | open |
| 207 | `tools/backtest-core-01.mjs` | 87 | leagueNumbers, rate, lastFive, lists, decideOld, truster, judge, MARKETS and 18 more | 143, 208, 209, 238, 243 | open |
| 208 | `tools/backtest-core-02.mjs` | 36 | replay | 207, 209, 238, 243 | open |
| 209 | `tools/backtest-core.mjs` | 4 |  | 207, 208, 210, 233, 240, 249 | open |
| 210 | `tools/backtest-job.mjs` | 32 | run, day, addBook, share, store | 143, 209, 236, 238, 243, 245, 254 | open |
| 211 | `tools/brain-open.mjs` | 44 | ROOT, odd, store, me, key, ssh, there, closed and 1 more | 236, 255, 256 | open |
| 212 | `tools/build.mjs` | 38 | pieces, lost, where, ROOT, read, targets, bodyOf, build | 206, 254, 255, 256, 257, 258, 259, 260 | open |
| 213 | `tools/clock-jobs.mjs` | 4 | HOUR, JOBS | 214, 254 | open |
| 214 | `tools/clock.mjs` | 23 | late, main | 213, 256, 259 | open |
| 215 | `tools/engine-lock.client.js` | 173 | load, tok, save, clearTok, until, newer, open, css and 24 more | 1, 38, 47, 61, 78, 85, 102, 150, 152, 164 | open |
| 216 | `tools/ev-lab.mjs` | 62 | fairOf, bothPrices, measure, sum, lab, tellLab, LEVELS, BOOK_MARKS and 5 more | 228 | open |
| 217 | `tools/every-ten.mjs` | 19 | loop, EVERY_S, nextAt, run | 259 | open |
| 218 | `tools/honest-core.mjs` | 61 | honestAt, solve, walk, mean, score, report, table, RULE and 7 more | 228 | open |
| 219 | `tools/lines-check.mjs` | 39 | unpacked, gameOf, table, run, num, eventsIn | 175, 254 | open |
| 220 | `tools/lines-core-01.mjs` | 101 | sportyRow, sportyMarkets, packSporty, packBook, packScores, fairLine, look, turn and 12 more | 192, 221, 222 | open |
| 221 | `tools/lines-core-02.mjs` | 62 | loadDay, gameAt, addLines, foldPiece, coverage, pieceCount, countPiece, ENDED | 176, 192, 220, 222 | open |
| 222 | `tools/lines-core.mjs` | 4 |  | 220, 221, 223 | open |
| 223 | `tools/lines-job.mjs` | 52 | trouble, readScores, main, HOUR, scoreDays | 176, 192, 222, 224, 236, 254, 256 | open |
| 224 | `tools/lines-names.mjs` | 22 | sportyHealth, findGame, TOL_MS, like, alike | 182, 203, 223 | open |
| 225 | `tools/lock-inputs.mjs` 🔒 | 30 | read, lockedFiles, unread, check, root, sha, skip |  | open |
| 226 | `tools/locked-notes.mjs` | 63 | check, markdown, ROOT, at, load, bare, bareOf | 253 | open |
| 227 | `tools/money-core.mjs` | 46 | priceAt, moneyOf, priceRule, readDays, MONEY_DAYS, BOOK_MARKS, dayOf, paidFor and 3 more | 228 | open |
| 228 | `tools/own-job.mjs` | 22 | betsOf, run, LEARN | 143, 176, 192, 202, 216, 218, 227, 236, 245, 254 | open |
| 229 | `tools/past-lines-ask.mjs` | 7 | source | 233 | open |
| 230 | `tools/past-lines-job.mjs` | 14 | runLines | 231, 236, 245, 254 | open |
| 231 | `tools/past-lines.mjs` | 60 | side, rowOf, readLines, listed, readGames, joinGames, CORE, num and 8 more | 230, 233 | open |
| 232 | `tools/players-core.mjs` | 56 | squad, missing, absences, fit, judge, tonight, plays, marked and 6 more | 233 | open |
| 233 | `tools/players-job.mjs` | 36 | run, r4, looksOf | 209, 229, 231, 232, 234, 235, 236, 254, 256 | open |
| 234 | `tools/players-read.mjs` | 19 | minutes, readBox, readOut, readBoxes, SITE, column | 233, 235 | open |
| 235 | `tools/players-sport.mjs` | 15 | readTeam, misses, STEP, LEAGUES, appRows | 233, 234, 238, 245 | open |
| 236 | `tools/r2-store.mjs` | 26 | openStore | 210, 211, 223, 228, 230, 233, 237, 239, 240, 241 | open |
| 237 | `tools/ratings-bench.mjs` | 25 | bench, LATER_FROM, all, TRY, HOW, f | 236, 238, 239, 245, 254 | open |
| 238 | `tools/ratings-core.mjs` | 81 | prepare, track, blend, follow, TOTAL, SPORT, LEVEL, RATING and 3 more | 143, 207, 208, 210, 235, 237, 239, 240, 249 | open |
| 239 | `tools/ratings-fit.mjs` | 61 | rowsOf, trust, beside, grid, lossOf, tune, weights, run and 5 more | 236, 237, 238, 245, 254 | open |
| 240 | `tools/ratings-job.mjs` | 63 | openOf, lastGames, rateNext, rateSince, runRatings, beside, ID, day and 4 more | 143, 182, 209, 236, 238, 245, 254 | open |
| 241 | `tools/room.mjs` | 26 | folderOf, folders, requests, run, DAY | 170, 236, 254 | open |
| 242 | `tools/run-end.js` | 25 | runFault, endRun, watchOwn, FEW | 251 | open |
| 243 | `tools/scoreboard.mjs` | 38 | addCells, scoreboard, readCells, call, z, newCells, STEPS, newCalls and 2 more | 207, 208, 210 | open |
| 244 | `tools/season-fill.mjs` | 13 | runFill | 236, 245, 254 | open |
| 245 | `tools/season-store.mjs` | 55 | packGame, source, readWeeks, fillLeague, SEASONS, sum, seasonOf, weeksOf and 3 more | 182, 210, 228, 230, 235, 237, 239, 240, 244, 249 | open |
| 246 | `tools/settings-core-01.mjs` | 101 | solve, fit, miss2, walk, row, sums, choose, holds and 17 more | 247, 248 | open |
| 247 | `tools/settings-core-02.mjs` | 61 | rules, prove, shut, addTo, tellSettings, tellChoice, tellProof, tellRules and 4 more | 246, 248 | open |
| 248 | `tools/settings-core.mjs` | 4 |  | 246, 247, 250 | open |
| 249 | `tools/settings-job.mjs` | 17 | bring, pair, load, plan | 209, 238, 245, 250, 254 | open |
| 250 | `tools/settings-run.mjs` | 24 | thread, main | 236, 248, 249 | open |
| 251 | `tools/shadow-run.js` | 123 | dryOf, serve, http, numberOf, ROOT, HORIZON_H, untilOf, TYPES and 3 more | 242, 259 | open |
| 252 | `tools/slate-report.mjs` | 35 | reasonOf, summary, tell, FAULT, day, list | 259 | open |
| 253 | `tools/split-text.mjs` | 26 | readSplit, ROOT | 226 | open |

## 24. Timers on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 254 | `.github/workflows/backtest.yml` | 84 |  | 210, 212, 213, 219, 223, 228, 230, 233, 237, 239 | open |
| 255 | `.github/workflows/brain.yml` | 38 |  | 211, 212 | open |
| 256 | `.github/workflows/clock.yml` | 83 |  | 211, 212, 214, 223, 233 | open |
| 257 | `.github/workflows/deploy-af-worker.yml` | 134 |  | 212 | open |
| 258 | `.github/workflows/locked-inputs.yml` | 19 |  | 212 | open |
| 259 | `.github/workflows/shadow-run.yml` | 93 |  | 212, 214, 217, 251, 252 | open |
| 260 | `.github/workflows/tests.yml` | 204 |  | 212 | open |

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
