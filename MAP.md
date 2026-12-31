# Map of this engine

Written by `node tools/audit.mjs --write`. Do not change it by hand.

The audit goes from number 1 to the last number. A file is finished after two clean audits in a row. When the file is changed, it opens again by itself.

257 files, 0 finished.

- **Works with**: the numbers of the files it shares names with, the closest first. Look at them when a fault leaves the file.
- 🔒: it holds a LOCKED INPUT part, which is changed only when the owner asks for it.

The big files `index.html` are joined from the parts by `node tools/build.mjs`; they are not in this list.

## 01. Start of the page: first safety, addresses, storage, buttons

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 1 | `parts/ORDER-index.html` | 341 | #time-limit-v1, #phone-room-v1, #af-formula-v1, #af-ratings-v1, #line-watch-v1, #slip-book-v1, #engine-one-rule-v1, #look-css and 29 more | 10, 25, 63, 77, 95, 141, 142, 143, 151, 212 | open |
| 2 | `parts/01-start/01-addresses.js` | 6 |  | 77, 149 | open |
| 3 | `parts/01-start/02-boot-errors-02.js` | 24 |  | 4, 35 | open |
| 4 | `parts/01-start/02-boot-errors.js` | 95 | spawnFatalTerminal, __betceoWatchdogError, __betceoWatchdogRejection, whenLoaded, __BETCEO_WATCHDOG_LOADED, __BETCEO_ENGINE_BOOT_SEEN, __BETCEO_FATAL_SHOWN, fetch | 3, 94, 152, 162 | open |
| 5 | `parts/01-start/03-boot.js` | 87 | afSyncBodyScrollLock, closeTrackerExportChooser, boot, __afOpenTracker, triggerTrackerMilitaryRaid, __BETCEO_ENGINE_BOOT_SEEN, TT | 14, 20, 34, 39, 40, 41, 44, 94, 95, 162 | open |
| 6 | `parts/01-start/04-on-click.js` | 14 |  | 55 | open |

## 03. Leagues and teams

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 7 | `parts/03-leagues-and-teams/01-league-picker.js` | 64 | init, opts, letterOf, label, render, measure, jump, open and 4 more | 151, 152 | open |

## 04. Where games, results and statistics come from

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 8 | `parts/04-data-sources/01-fetch-stats.js` 🔒 | 50 | fetchStats | 5, 14, 17, 20, 34, 35, 51, 77, 94, 149 | open |

## 05. Games of the day and betting lines

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 9 | `parts/05-games-and-lines/01-fetch-json-02.js` 🔒 | 30 | afTimestampMs, afUpcomingFixture, afSportyPrematchStatus | 12, 13, 25, 61, 67, 69, 149 | open |
| 10 | `parts/05-games-and-lines/01-fetch-json.js` 🔒 | 82 | fetchJson, afUsageFmt, afUsageBadgeHtml, afUsageRefresh, afAddSportyId, afSportyIdCandidates, afSportyBookEventRef, _cache and 3 more | 1, 12, 13, 14, 17, 19, 25, 48, 94, 95 | open |
| 11 | `parts/05-games-and-lines/02-same-team-names.js` 🔒 | 36 | afTokenEditDistanceOne, afVerifiedSamePlayer | 34, 69 | open |
| 12 | `parts/05-games-and-lines/03-fetch-verified-prematch-event-02.js` 🔒 | 80 | afFixtureFromEvent, afSportyListRows, afVerifiedEventFromRawListMarkets, afVerifiedEventFromFixtureSnapshot, afLineBookable, afBucket, AF_HIST_TTL_MS | 9, 10, 13, 14, 15, 17, 34, 67, 69, 76 | open |
| 13 | `parts/05-games-and-lines/03-fetch-verified-prematch-event.js` 🔒 | 101 | afSportyParticipants, afSportyParticipantIds, afFetchVerifiedPrematchEvent | 9, 10, 12, 16, 25, 67, 68, 71, 76, 83 | open |
| 14 | `parts/05-games-and-lines/04-load-fixtures.js` 🔒 | 95 | afFreshRestore, afHistoryEdited, clearInputs, onLeagueChange, watDayBounds, loadFixtures, onFixtureSelect, AF_LINE_IDS and 4 more | 5, 8, 10, 12, 16, 20, 34, 94, 151, 162 | open |
| 15 | `parts/05-games-and-lines/05-pick-main-line.js` 🔒 | 70 | afOutcomeActive, afIsQuarterLine, afOutcomeSide, afSpecLine, pickMainLine, afLinesFromMarkets, afLineBoxValue, afFillLineBoxes and 3 more | 12, 14, 16, 21, 23, 34, 35, 39, 53, 94 | open |
| 16 | `parts/05-games-and-lines/06-fetch-lines.js` 🔒 | 39 | afListYoung, fetchLines, afShowLines, AF_LIST_YOUNG_MS | 5, 13, 14, 15, 22, 34, 67, 94, 149 | open |

## 06. Last matches (form) and head to head

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 17 | `parts/06-form-and-meetings/01-load-match-data.js` 🔒 | 60 | afFetchHistory, afTeamGames, afMeetingRow, afFetchH2H, afLoadMatchData | 8, 10, 12, 19, 68, 77, 94, 141, 147, 151 | open |
| 18 | `parts/06-form-and-meetings/02-the-same-reading-as-the-engine.js` | 43 | parseCount, badCount, updateLabels, updateAll, afUpdateSampleCountLabels | 51, 147, 151, 152 | open |

## 08. The engine: the numbers behind a prediction

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 19 | `parts/08-engine/01-ratings.js` | 62 | afRatingsInstall, pull, ready, later, take, fresh, row, find and 4 more | 10, 17, 21, 35, 50, 51, 54, 70, 95, 141 | open |
| 20 | `parts/08-engine/02-request-run.js` | 61 | afHomeEligible, afOnlyShown, afShowPredicted, afRunPressed, afRequestRun, relabel, afBoundNames, afInvalidateMatchup and 6 more | 5, 8, 14, 34, 35, 36, 39, 53, 94, 151 | open |
| 21 | `parts/08-engine/03-predict-legs-02.js` | 47 | afPredictLegs | 15, 19, 22, 23, 24, 25, 26, 50, 53, 94 | open |
| 22 | `parts/08-engine/03-predict-legs.js` 🔒 | 86 | effectiveEdge, afEdgeText, afProjText, afGradeOf, evaluate, afExpectedOpenTotalMarketIssues, afRunBlockReason, afRefreshLinesBeside and 5 more | 14, 16, 21, 35, 38, 50, 51, 53, 94, 142 | open |
| 23 | `parts/08-engine/04-sportybet-first.js` | 88 | catalogue, legState, filterRows, guard, AF_SPORTY_FIRST | 15, 21, 77, 94, 149, 151 | open |
| 24 | `parts/08-engine/05-af-batch1.js` | 56 | freshness, verifiedGate, apply, AFBatch1 | 21, 26, 70, 146 | open |
| 25 | `parts/08-engine/06-af-evidence.js` | 35 | identity, record, closingSlots, send, AFEvidence | 1, 9, 10, 13, 21, 29, 63, 87, 89, 146 | open |
| 26 | `parts/08-engine/07-af-intervals.js` | 28 | interval, bestAlternate, apply, AFBatch3 | 21, 22, 24, 28 | open |
| 27 | `parts/08-engine/08-af-core.js` | 30 | devig, partTrust, demoteJudge, apply, AFBatch4 | 21, 162 | open |
| 28 | `parts/08-engine/09-af-context.js` | 42 | terms, adapters, guard, apply, AFBatch5 | 21, 26, 156 | open |
| 29 | `parts/08-engine/10-af-learning.js` | 48 | fitCalibration, withPrior, evMargin, leagueMonitor, joint, drift, apply, AFBatch6 | 21, 25, 146, 162 | open |

## 09. Predict page: from the numbers to the pick

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 30 | `parts/09-predict/01-page-league-section-02.html` | 63 | #marketSection, #mAutoTag, #marketAutoStatus, #marketCoreGrid, #ftMarketCell, #ftMarketLabel, #ftMarket, #h1MarketCell and 37 more | 147, 162 | open |
| 31 | `parts/09-predict/01-page-league-section.html` | 73 | #leagueSection, #leagueSelect, #fixtureSection, #fixtureToolbar, #fixturesTodayBtn, #fixturesTomorrowBtn, #fixtureSelectLabel, #fixtureSelect and 8 more | 162 | open |
| 32 | `parts/09-predict/02-page-h2h-1-h-section-02.html` | 66 | #trackerModal, #trackerHeadTitle, #trackerStatusLabel, #trackerAutoParlayBtn, #trackerMilitaryRaidBtn, #trackerConfigBtn, #trackerCopyDataBtn, #engineHealthBatteryWrap and 4 more |  | open |
| 33 | `parts/09-predict/02-page-h2h-1-h-section.html` | 67 | #useFTH2HLabel, #aFTH2H, #useFTH2HAllowedLabel, #bFTH2H, #h2h1HSection, #use1HH2HLabel, #a1HH2H, #use1HH2HAllowedLabel and 5 more | 151, 155, 162 | open |
| 34 | `parts/09-predict/03-make-sections-collapsible.js` | 57 | normName, afTok, afFoldTok, statsSig, wilson, setVal, setTag, fmtDT and 15 more | 5, 8, 14, 15, 16, 20, 35, 39, 40, 94 | open |
| 35 | `parts/09-predict/04-run-engine.js` | 67 | runEngine, afH2HFromInputs, __afLastModel, __afHeld, afRatingsCame | 3, 5, 8, 15, 19, 20, 22, 34, 50, 94 | open |
| 36 | `parts/09-predict/05-render-rows.js` | 65 | explainDetails, afLockHistory, afLockOldChoose, afLockRankChoose, renderRows, g_tracker | 5, 20, 22, 34, 35, 40, 50, 87, 94, 162 | open |

## 10. Tracked Picks page

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 37 | `parts/10-tracked-picks/01-page-tracker-analytics-panel.html` | 100 | #trackedPicksWrap, #trackerAnalyticsPanel, #trackerEmpty, #trackedPicksTable, #trackedPicksBody, #trackerDeleteConfirm, #trackerDeleteConfirmText, #trackerDeleteCancelBtn and 21 more | 152, 162, 212 | open |
| 38 | `parts/10-tracked-picks/02-one-pick-02.js` | 47 | afOnePick | 22, 36, 39, 40, 43, 50, 51, 53, 94, 149 | open |
| 39 | `parts/10-tracked-picks/02-one-pick.js` | 59 | afMainLineOnly, trackerParse, trackerJoinUnread, trackerLoad, afEventTimeMs, archiveOldTrackedPicks, trackerSave, watDayKey and 4 more | 5, 34, 40, 41, 42, 43, 44, 68, 89, 94 | open |
| 40 | `parts/10-tracked-picks/03-track-picks.js` | 53 | trackPicks, afPickFingerprint, afAckSyncedPicks, afDelOut, afSendDeleted, afNoteDeleted, afSyncRetrySoon, syncPicksToWorker and 5 more | 5, 10, 34, 36, 38, 39, 41, 42, 43, 94 | open |
| 41 | `parts/10-tracked-picks/04-pull-worker-picks-02.js` | 31 | pullWorkerPicks, __afPullFailed | 5, 10, 34, 36, 39, 40, 42, 43, 48, 94 | open |
| 42 | `parts/10-tracked-picks/04-pull-worker-picks.js` | 87 | scheduleLiveClockPoll, pollLiveGameClocks, afLivePull, afLiveRow, afLiveBlockHtml, raidLog, afReconcileBuckets, afPurgeZombieKeys and 1 more | 5, 10, 36, 39, 40, 41, 43, 47, 48, 94 | open |
| 43 | `parts/10-tracked-picks/05-render-tracker.js` | 86 | afRestorePicks, afResolveRenderedPick, renderTracker, g_trackerRendered, __afAutoFilter, __trackerRenderLimit | 5, 39, 40, 41, 42, 55, 94, 95, 146, 162 | open |
| 44 | `parts/10-tracked-picks/06-tracker-text.js` | 34 | trackerText, copyText, saveTrackerTextFile, openTrackerExportChooser, g_scrollLockY | 5, 36, 39, 49, 84, 94 | open |
| 45 | `parts/10-tracked-picks/07-tracker-fullscreen-02.js` | 48 | check, consider, queue, install, __v4Fullscreen | 46, 151, 152 | open |
| 46 | `parts/10-tracked-picks/07-tracker-fullscreen.js` | 101 | cs, alphaOf, isOpenStyle, stillOpen, sheetOf, opaque, isFullOverlay, lockedY and 11 more | 45, 151, 212 | open |

## 11. Settling picks: win, loss, push

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 47 | `parts/11-settle-picks/01-actual-of.js` | 31 | afActualOf, afScoreOf, afResultText, settlePick, afScoreOk | 41, 42, 43, 48, 89, 94, 162 | open |
| 48 | `parts/11-settle-picks/02-auto-settle.js` | 88 | afResultStatusForActual, afCountNow, afSettleLive, afDecidedStands, afFinalizeEarly, autoSettle, afOnNow, g_afSettleConflictSeen and 4 more | 5, 10, 36, 39, 41, 42, 43, 47, 94, 145 | open |
| 49 | `parts/11-settle-picks/03-open-manual-settle.js` | 34 | openManualSettle, reportText | 5, 34, 36, 39, 40, 43, 44, 48, 94, 142 | open |

## 12. Learner

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 50 | `parts/12-learner/01-take-thresholds.js` | 47 | noPlay, readTeam, computeModel, afShutWhy, afSoon, afTakeThresholds, loadWorkerThresholds, AF_MODEL_VERSION and 6 more | 5, 21, 22, 35, 36, 51, 53, 54, 55, 94 | open |
| 51 | `parts/12-learner/02-learn-record.js` | 64 | afEdgeBase, afLearnLoad, afLearnRecord, afSavedMap, afNewestSaved, afDqOf, afSavedPut, pullSavedPredictions and 4 more | 5, 8, 10, 22, 38, 50, 53, 62, 94, 147 | open |
| 52 | `parts/12-learner/03-league-trust-html-02.js` | 15 | afLearnFlush | 10, 22, 50, 51, 53, 160 | open |
| 53 | `parts/12-learner/03-league-trust-html.js` | 98 | afIdsOf, afSavedRowsFor, afFinalOf, loadLeagueTrust, afTrustReady, afHoldOver, afTrustCame, afLeaguePausedWhy and 9 more | 5, 10, 20, 21, 22, 50, 51, 55, 94, 162 | open |
| 54 | `parts/12-learner/04-change-log-html.js` | 26 | configText, changeLogHtml, brainHtml, ownGamesHtml, AF_MK_NAME | 5, 19, 22, 50, 55, 89, 94, 95, 143, 162 | open |
| 55 | `parts/12-learner/05-config-page-html.js` | 82 | debugHtml, healthHtml, afLearnRefresh, configPageHtml, g_afLearn | 6, 43, 50, 53, 54, 94, 95, 142, 146, 162 | open |

## 14. Auto Parlay

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 56 | `parts/14-auto-parlay/01-page-ap-modal-02.html` | 51 | #apMultiPanel, #apMultiTitle, #apMultiX, #apMultiLbl, #apMultiMinus, #apMultiN, #apMultiPlus, #apMultiGo and 23 more | 60 | open |
| 57 | `parts/14-auto-parlay/01-page-ap-modal.html` | 85 | #apModal, #apHead, #apClose, #apToolbar, #apLegsMinus, #apLegs, #apLegsPlus, #apDayWrap and 21 more | 142 | open |
| 58 | `parts/14-auto-parlay/02-load-02.js` | 63 | idbPut, idbGet, idbFlush, save, hydrateFromIdb, gradeRank, abGrade, autoBookOk and 4 more | 59, 61, 62, 63, 64, 67, 70, 77, 85, 94 | open |
| 59 | `parts/14-auto-parlay/02-load.js` | 92 | $, sleep, esc, fin, clampInt, withTimeout, dayKeyOf, keyToOffset and 11 more | 58, 65, 67, 74, 75, 77, 78, 80, 83, 86 | open |
| 60 | `parts/14-auto-parlay/03-draw-leagues-all-02.js` | 79 | drawLeaguesAll, leagueLabel, discoveryCoverageWarning, apToDay, byName, letter | 10, 42, 56, 59, 61, 63, 64, 65, 69, 92 | open |
| 61 | `parts/14-auto-parlay/03-draw-leagues-all.js` | 94 | candFromPick, bestOfGame, dirOfCand, leagueTier, candKey, pickLabel, marketLabel, fmtPct and 10 more | 9, 58, 60, 64, 69, 76, 78, 84, 85, 94 | open |
| 62 | `parts/14-auto-parlay/04-discover-02.js` | 47 | afSavedAtOf, afTrackedResult, afLinesOfState, afSavedResult | 36, 51, 53, 58, 61, 63, 64, 65, 68, 94 | open |
| 63 | `parts/14-auto-parlay/04-discover.js` | 80 | discover, afDiagnostic, setErr, afPaidAt, afBookAt, afPublishLegs | 1, 25, 58, 59, 60, 62, 64, 65, 67, 72 | open |
| 64 | `parts/14-auto-parlay/05-predict-one-once-02.js` 🔒 | 61 | fillReady, fillSoon, normGrade, candidateKey, edgePct, h2hPass, afSelectLock, pruneAutoMarketCache and 6 more | 35, 36, 38, 58, 61, 65, 67, 70, 85, 94 | open |
| 65 | `parts/14-auto-parlay/05-predict-one-once.js` | 92 | predictOneOnce, apWaitAgain, predictOne, fillTurn | 59, 60, 61, 62, 63, 64, 67, 70, 72, 74 | open |
| 66 | `parts/14-auto-parlay/06-scan-day-02.js` | 52 | scanDay, lane, marketLane, __afScanOrder | 59, 61, 64, 67, 69, 85, 94, 156 | open |
| 67 | `parts/14-auto-parlay/06-scan-day.js` | 99 | leagueCacheFresh, autoMarketCacheKey, autoFixtureFromGame, startAutoMarketPreflight, takeAutoMarketPreflight, prefetchAutoMarketsAhead, autoTotalMarketStatus, filterTotalMarketFixtures and 2 more | 9, 12, 13, 15, 16, 59, 64, 65, 66, 70 | open |
| 68 | `parts/14-auto-parlay/07-seed-available-games-02.js` 🔒 | 66 | afMatchIdentity, getLines, histFor, guard, trackIt, afH2HRequiredHits, afH2HLatest | 13, 15, 17, 22, 34, 36, 39, 70, 71, 94 | open |
| 69 | `parts/14-auto-parlay/07-seed-available-games.js` 🔒 | 77 | seedAvailableGames, afLeaguesForDay, fetchFixtures, afSamePlayer | 9, 10, 11, 12, 14, 60, 61, 63, 64, 94 | open |
| 70 | `parts/14-auto-parlay/08-predict-core-02.js` 🔒 | 93 | afPredictCore, afAvail, afMarketLines, autoAvailableMarketLabel, afSameBookSelection, afFreshBookPick, pendingFor, scopeGames | 58, 64, 65, 67, 68, 72, 74, 77, 85, 94 | open |
| 71 | `parts/14-auto-parlay/08-predict-core.js` | 49 | afH2HEvidence, afH2HGateReason, afFormEvidence, afDecideLeg, __afEngineBridge | 13, 21, 22, 35, 36, 64, 68, 87, 94, 154 | open |
| 72 | `parts/14-auto-parlay/09-render-02.js` | 57 | runLoop, pauseRun, counts | 51, 59, 60, 63, 65, 70, 74, 83, 85, 86 | open |
| 73 | `parts/14-auto-parlay/09-render-03.js` | 80 | render, markSeg | 59, 60, 76, 78, 149, 161 | open |
| 74 | `parts/14-auto-parlay/09-render.js` | 73 | acquireWake, releaseWake, sigOfData, sigChanged, recheckSaved, lane, _wakeGen, AP_RECHECK_MS | 59, 65, 68, 70, 72, 85, 94, 149 | open |
| 75 | `parts/14-auto-parlay/10-render-all-games-02.js` | 83 | availableMarketRows, isLocked, row, makeSlipSnapshot | 15, 59, 60, 61, 70, 76, 78, 80, 94, 151 | open |
| 76 | `parts/14-auto-parlay/10-render-all-games.js` | 80 | lineOf, renderAllGames, _moved, candidates, addCandidate | 12, 13, 59, 61, 64, 70, 73, 75, 77, 94 | open |
| 77 | `parts/14-auto-parlay/11-render-book-02.js` | 54 | preflightLegs, poolMap, worker, afPriceNow, afBookRows, afOwnSide, validateLegs | 1, 2, 59, 70, 78, 80, 81, 84, 85, 160 | open |
| 78 | `parts/14-auto-parlay/11-render-book.js` | 91 | slipSnapshotKey, slipSel, renderBook, afParlayGroupCounts, slipStats, parlayText, bookBaseUrl, legName and 6 more | 59, 61, 75, 77, 79, 80, 82, 84, 85, 162 | open |
| 79 | `parts/14-auto-parlay/12-book-slip-now-02.js` | 49 | bkLoad, codesLostHtml, bkSave, bkKeep, bkCut, bkAdd, bkReset, openGames and 2 more | 60, 78, 80, 82, 84, 155, 162 | open |
| 80 | `parts/14-auto-parlay/12-book-slip-now.js` | 97 | bookSafe, postBook, sortByKickoff, splitIsCorrect, legLine, bindCopyBox, bookSlip, bookSlipNow and 2 more | 59, 61, 77, 78, 79, 81, 82, 84, 85, 160 | open |
| 81 | `parts/14-auto-parlay/13-run-split-02.js` | 31 | runSplit | 59, 76, 77, 78, 80, 82, 84, 149, 160 | open |
| 82 | `parts/14-auto-parlay/13-run-split.js` | 85 | rndLoad, rndSave, rndReset, multiKey, multiN, askGone, setMultiN, updateMultiHint and 11 more | 60, 75, 76, 77, 78, 79, 80, 81, 84, 162 | open |
| 83 | `parts/14-auto-parlay/14-run-random-02.js` | 45 | apIntentSet, apIntentClear, apIntentGet, apAutoResume, apAutoResumeSoon, AF_AP_INTENT_MAX_MS, AF_AP_NOTIFY_ASKED_KEY | 13, 53, 59, 63, 64, 65, 72, 84, 85, 86 | open |
| 84 | `parts/14-auto-parlay/14-run-random.js` | 101 | runRandom, bindMulti, copyText, fallback, availableMap, openLeagues, closeLeagues, drawLeagues and 2 more | 10, 44, 51, 61, 77, 78, 79, 80, 82, 85 | open |
| 85 | `parts/14-auto-parlay/15-bind-02.js` | 88 | bindLeagueAZ, jump, go, init, TTAutoParlay, TTAP | 58, 61, 64, 70, 72, 74, 78, 83, 84, 86 | open |
| 86 | `parts/14-auto-parlay/15-bind.js` | 99 | apAskNotifyOnce, apNotifyDone, openPanel, closePanel, clearAll, forgetAll, bind, setLegs and 3 more | 43, 59, 61, 64, 72, 83, 84, 85, 101, 151 | open |
| 87 | `parts/14-auto-parlay/16-lock-rank-02.js` | 46 | decide, choose, describe, LockRankV1 | 25, 36, 51, 71, 88, 151, 154 | open |
| 88 | `parts/14-auto-parlay/16-lock-rank.js` | 101 | gradeRank, outcome, prob, newStats, slot, addRow, buildStats, score and 4 more | 63, 87, 142, 146, 147, 151, 157 | open |

## 15. Results by match and reports

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 89 | `parts/15-results-and-reports/01-report-html.js` | 52 | reportHtml, _sevClass | 25, 34, 39, 43, 47, 50, 54, 94, 95, 162 | open |
| 90 | `parts/15-results-and-reports/02-results-by-match-1-02.js` | 53 | allRows, oneEach, build, put, render | 60, 91, 92, 151, 156, 162 | open |
| 91 | `parts/15-results-and-reports/02-results-by-match-1-03.js` | 53 | save, open, close, addButton, __rvRepaint, ResultsView, installResultsView | 5, 60, 90, 92, 93, 151, 162 | open |
| 92 | `parts/15-results-and-reports/02-results-by-match-1.js` | 56 | gradeScore, winOf, cmpPick, dayKey, dayLabel, badge, install | 59, 60, 63, 65, 69, 70, 90, 91, 142, 151 | open |
| 93 | `parts/15-results-and-reports/03-results-by-match-2.js` | 39 | actualText, winPct, rows | 36, 43, 48, 55, 60, 89, 91, 94, 95, 162 | open |

## 16. Debug

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 94 | `parts/16-debug/01-engine-debug.js` 🔒 | 91 | isFiniteVal, afIsHcp, afHcpText, afLineText, afTableText, afPickText, afSideOfPick, trackerDebug and 37 more | 5, 14, 22, 35, 39, 43, 50, 51, 55, 61 | open |
| 95 | `parts/16-debug/02-debug-panel.js` | 81 | configHtml, log, clear, toggleFilter, copy, _render, open, close and 21 more | 1, 5, 10, 43, 55, 89, 94, 142, 151, 162 | open |

## 17. Phone app: messages, storage, refresh, cloud copy

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 96 | `parts/17-phone-app/01-refresh-fab.js` | 94 | clamp, vw, vh, place, saved, save, wait, refreshToNewest and 2 more | 152, 155, 162 | open |
| 97 | `parts/17-phone-app/02-app-notify-02.js` | 31 | appNotifyPanel | 95, 98, 146, 151, 162 | open |
| 98 | `parts/17-phone-app/02-app-notify.js` | 101 | cfg, saveCfg, txt, perm, swReg, show, api, keyBytes and 13 more | 36, 61, 77, 97, 149, 158, 160, 162 | open |
| 99 | `parts/17-phone-app/03-app-fullbleed.js` | 32 | solid, bgOf, overlayAt, check, soon, start | 152 | open |
| 100 | `parts/17-phone-app/04-refresh-on-open-02.js` | 15 | __refreshOnOpen | 101 | open |
| 101 | `parts/17-phone-app/04-refresh-on-open.js` | 101 | touched, busy, held, offer, typing, reloadOnce, askWorker, check | 59, 86, 100, 149, 151, 155, 212 | open |

## 18. Look: colours, sizes, places

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 102 | `parts/18-look/01-engine-1-ffffff-dark-mode-02.css` | 85 |  | 162 | open |
| 103 | `parts/18-look/01-engine-1-ffffff-dark-mode-03.css` | 71 |  | 60, 162 | open |
| 104 | `parts/18-look/01-engine-1-ffffff-dark-mode-04.css` | 101 |  | 60, 162 | open |
| 105 | `parts/18-look/01-engine-1-ffffff-dark-mode-05.css` | 7 |  | 162 | open |
| 106 | `parts/18-look/01-engine-1-ffffff-dark-mode.css` | 63 |  | 162 | open |
| 107 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-02.css` | 88 |  | 162 | open |
| 108 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-03.css` | 76 |  | 152, 162 | open |
| 109 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list-04.css` | 68 |  | 162 | open |
| 110 | `parts/18-look/02-engine-2-dark-mode-autocomplete-list.css` | 97 |  | 162 | open |
| 111 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-02.css` | 64 |  | 60, 162 | open |
| 112 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-03.css` | 95 |  | 160, 162 | open |
| 113 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-04.css` | 101 |  | 152, 162, 212 | open |
| 114 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table-05.css` | 12 |  |  | open |
| 115 | `parts/18-look/03-engine-3-edge-lab-tracked-picks-table.css` | 59 |  |  | open |
| 116 | `parts/18-look/04-engine-4-engine-alert-dark-mode-02.css` | 93 |  | 162 | open |
| 117 | `parts/18-look/04-engine-4-engine-alert-dark-mode-03.css` | 96 |  | 60, 162 | open |
| 118 | `parts/18-look/04-engine-4-engine-alert-dark-mode-04.css` | 46 |  | 160, 162 | open |
| 119 | `parts/18-look/04-engine-4-engine-alert-dark-mode.css` | 101 |  |  | open |
| 120 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-02.css` | 96 |  | 60 | open |
| 121 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-03.css` | 82 |  | 60, 160 | open |
| 122 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye-04.css` | 100 |  |  | open |
| 123 | `parts/18-look/05-engine-5-tracker-analytics-table-tracker-gods-eye.css` | 53 |  |  | open |
| 124 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-02.css` | 68 |  | 60, 160 | open |
| 125 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-03.css` | 68 |  | 60, 160 | open |
| 126 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel-04.css` | 80 |  | 160, 162 | open |
| 127 | `parts/18-look/06-engine-6-tracked-picks-table-tracker-panel.css` | 100 |  | 60, 162 | open |
| 128 | `parts/18-look/07-theme.js` | 12 |  | 151, 162 | open |
| 129 | `parts/18-look/08-league-picker.css` | 18 |  | 160 | open |
| 130 | `parts/18-look/09-auto-parlay-02.css` | 98 |  | 60, 162 | open |
| 131 | `parts/18-look/09-auto-parlay-03.css` | 100 |  | 162 | open |
| 132 | `parts/18-look/09-auto-parlay-04.css` | 74 |  | 60, 160, 162 | open |
| 133 | `parts/18-look/09-auto-parlay.css` | 88 |  | 60, 162 | open |
| 134 | `parts/18-look/10-learn-style.css` | 70 |  | 60, 160, 162 | open |
| 135 | `parts/18-look/11-settle-style.css` | 86 |  | 152, 160, 162, 212 | open |
| 136 | `parts/18-look/12-phone-chrome-style.css` | 10 |  |  | open |
| 137 | `parts/18-look/13-bottom-gap-of-the-phone.js` | 26 | isStandalone, measureBottomGap, measureTopRed, toggleTop, all, init | 151, 152, 162 | open |
| 138 | `parts/18-look/14-copy-confirm.js` | 12 |  |  | open |
| 139 | `parts/18-look/15-tracker-fullscreen.css` | 30 |  | 162 | open |
| 140 | `parts/18-look/16-touch-area.css` | 27 |  | 151 | open |

## 20. Files that all six engines share

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 141 | `shared/absences.js` | 38 | pull, ready, id, find, ABSENCES_CFG, engineAbsences | 1, 17, 19, 146, 149, 155, 162 | open |
| 142 | `shared/af-formula.js` | 119 | fin, mean, sd, weights, spread, scores, part, halfOf and 16 more | 22, 39, 50, 55, 59, 204, 207, 225, 235, 237 | open |
| 143 | `shared/brain-watch.js` | 36 | pull, rows, BRAIN_WATCH_CFG, engineBrain | 1, 54, 55, 142, 148, 149 | open |
| 144 | `shared/data-quality.js` | 25 | make, count, pack, level, why, html, DataQuality | 21, 43, 61, 75, 146, 147 | open |
| 145 | `shared/decided.js` | 65 | num, grade, sure, forget, again, wait, game, Decided | 42, 48, 95, 142, 146, 160 | open |
| 146 | `shared/edge-lab.js` | 150 | num, miss, pct, sgn, time, played, tally, clv and 30 more | 15, 22, 24, 43, 55, 142, 147, 149, 151, 162 | open |
| 147 | `shared/games-used.js` | 51 | day, last, apart, rest, playedSince, season, recent, label and 7 more | 17, 18, 19, 30, 51, 65, 88, 89, 142, 146 | open |
| 148 | `shared/learner-honest.js` | 22 | last, lines, html, brain, LearnerHonest | 55, 142, 143, 162 | open |
| 149 | `shared/line-watch.js` | 209 | hard, half, noWhole, judge, open, stand, text, firstOf and 31 more | 2, 5, 8, 38, 43, 146, 155, 160, 162, 212 | open |
| 150 | `shared/look.css` | 87 |  | 60, 160, 162 | open |
| 151 | `shared/look.js` | 253 | $, esc, get, put, chosen, phoneDark, isDark, mark and 42 more | 1, 14, 20, 75, 90, 95, 101, 146, 152, 153 | open |
| 152 | `shared/match-list.js` | 60 | games, head, loading, known, row, draw, settle, choose and 4 more | 1, 4, 5, 7, 8, 14, 18, 20, 151, 162 | open |
| 153 | `shared/match-open.js` | 64 | name, link, say, wait, open, choose, dayOf, start and 1 more | 43, 75, 85, 151 | open |
| 154 | `shared/one-rule.js` | 58 | num, need, count, form, agree, reach, hard, paint and 2 more | 38, 40, 51, 53, 55, 59, 61, 62, 64, 65 | open |
| 155 | `shared/phone-room.js` | 169 | open, rows, missing, noted, read, newest, mark, write and 11 more | 20, 33, 38, 39, 41, 42, 43, 50, 51, 149 | open |
| 156 | `shared/price-receipt.js` | 50 | num, price, text, has, book, scope, side, why and 12 more | 1, 22, 28, 40, 41, 43, 66, 68, 90, 191 | open |
| 157 | `shared/price-rule.js` | 30 | price, shut, least, stops, key, list, of, PriceRule | 15, 21, 41, 53, 61, 63, 77, 88, 142 | open |
| 158 | `shared/push-all.js` | 51 | get, put, bytes, pathOf, own, awake, note, ask and 4 more | 77, 98, 151 | open |
| 159 | `shared/raid.js` | 75 | watch, end, say, wait, run, each, fetch, __fetchLimit and 1 more | 42, 162 | open |
| 160 | `shared/slip-book.js` | 159 | refused, no, say, why, noAnswer, keyOf, idOf, lineIn and 13 more | 40, 49, 52, 75, 77, 80, 81, 84, 149, 162 | open |
| 161 | `shared/slip-mix.js` | 54 | num, ev, allows, worth, pick, table, take, said and 5 more | 59, 73, 75, 76, 86, 142, 146, 151 | open |
| 162 | `shared/table-view.js` | 88 | shown, num, edge, hcp, team, hcpPick, side, margin and 15 more | 5, 14, 36, 43, 47, 53, 54, 55, 78, 95 | open |

## 21. Server: its other files

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 163 | `worker/af-worker-01.js` | 98 | ownPagesOnly, ratingsRoute, TT_LOCK, TT_PUSH_CFG, BUILD, CORS, json, OWN_PAGE and 3 more | 164, 165, 173, 178, 179, 180, 182, 187, 188, 190 | open |
| 164 | `worker/af-worker-02.js` | 24 | appMirrorRoute | 163, 165 | open |
| 165 | `worker/af-worker.js` | 5 |  | 163, 164 | open |
| 166 | `worker/book-lines.js` | 61 | sportyCopy, mainKey, market, joinLines, joinGames, TIE_MS, boxOf, group and 1 more | 167, 172, 173 | open |
| 167 | `worker/book-list.js` | 34 | withFair, eventOf, bookEvents, bookEvent, num, sportyOf, inList | 166, 172, 173, 188 | open |
| 168 | `worker/book.js` | 56 | cleanSelections, bookReason, bookSelections, bookingLookup, MAX_BOOK_SELECTIONS, gateRefusal | 182, 188 | open |
| 169 | `worker/books-01.js` | 97 | keep, bangbetPrices, bangbetGames, superbetPrices, superbetGames, ask, nextGames, MIN and 14 more | 170, 171, 172, 173 | open |
| 170 | `worker/books-02.js` | 103 | round, store, booksMeta, booksNow, booksTick, booksLast, booksRead, booksHealth and 4 more | 169, 171, 172, 173 | open |
| 171 | `worker/books-03.js` | 29 | shadowPrice, shadowPrices, shadowTell | 169, 170, 172, 173 | open |
| 172 | `worker/books-sport.js` | 16 | OU, PREFIX, AHEAD_H, MARKETS, NAMES, SPORT_NAME, FULL, SUPER and 1 more | 166, 167, 169, 170, 171, 216 | open |
| 173 | `worker/books.js` | 5 |  | 163, 166, 167, 169, 170, 171, 184, 188, 218, 220 | open |
| 174 | `worker/closing.js` | 9 | closingSlots, RECORDED_ONLY |  | open |
| 175 | `worker/config-lab.js` | 14 | configLab, LAB, range, ruleName | 186 | open |
| 176 | `worker/engine-lock-01.js` | 26 | sha256Hex, hmacHex, sameHex, shortText, callerOf, soundCount, TTL_MS, enc and 1 more | 177, 178 | open |
| 177 | `worker/engine-lock-02.js` | 85 | createEngineLock, key, makeToken, valid, route, gate | 176, 178 | open |
| 178 | `worker/engine-lock.js` | 4 |  | 163, 176, 177 | open |
| 179 | `worker/espn.js` 🔒 | 221 | normTeam, teamNames, rowsOf, validFinal, espnJson, fetchDay, fetchWeek, mergeRows and 35 more | 163, 188, 199, 200, 221, 237, 242 | open |
| 180 | `worker/evidence-route.js` | 22 | evidenceRoute | 163, 181 | open |
| 181 | `worker/evidence.js` | 16 | validateRecord, appendOnly, compareAndSwap | 180 | open |
| 182 | `worker/gate.js` 🔒 | 175 | ownerOf, turnHolder, limitedAnswer, cleanState, gatePlace, gateStub, gateMode, sbGate and 20 more | 163, 168, 188 | open |
| 183 | `worker/league-trust.js` | 72 | wilson, tally, leagueStats, evaluateLeagues, leaguePaused, LEAGUE_TRUST_RULES, R, r3 | 186 | open |
| 184 | `worker/learn-01.js` | 99 | cleanDq, cleanFinal, cleanLearnRow, learnPost, savedPredictions, playedLine, settleLearn, DAY and 6 more | 173, 185, 186, 187, 199, 200 | open |
| 185 | `worker/learn-02.js` | 104 | scoreAt, pairedGain, erfc, tuneOne, oneEach, playingVersion, tuneThresholds, thresholdsGet and 5 more | 184, 186, 187, 199, 200 | open |
| 186 | `worker/learn-03.js` | 27 | labRows, leagueTrustPass, leagueTrustGet | 175, 183, 184, 185, 187, 200 | open |
| 187 | `worker/learn.js` | 5 |  | 163, 184, 185, 186, 191 | open |
| 188 | `worker/legacy.js` 🔒 | 275 | leagueOfName, leagueOf, linesOnly, compactUpcoming, getText, putText, pageSizeFor, learnPageSize and 35 more | 163, 167, 168, 173, 179, 182, 200 | open |
| 189 | `worker/lines-sport.js` | 15 | PREFIX, BLOCKED, SPORTY, SIDED, ENDED, OLD | 190, 217, 218, 220, 225 | open |
| 190 | `worker/lines.js` | 21 | linesPage, linesBooks, JSON_TYPE, piece, whole, BOOK_SRC | 163, 189 | open |
| 191 | `worker/picks-01.js` | 99 | userOf, sbIdOf, cleanPick, movedOf, picksDelete, byHand, picksPost, DAY and 4 more | 156, 187, 192, 193, 199, 200 | open |
| 192 | `worker/picks-02.js` | 62 | picksGet, settlePicks, goneNow, newerPick, newestOf | 191, 193, 197, 199, 200 | open |
| 193 | `worker/picks.js` | 4 |  | 163, 191, 192 | open |
| 194 | `worker/push-01.js` | 89 | pushBucket, pushB64u, pushUnb64u, pushCat, pushHmac, pushLoad, pushChange, pushKeysOk and 11 more | 195, 197 | open |
| 195 | `worker/push-02.js` | 100 | pushSendAll, pushSettledMessage, pushSettled, pushOut, pushRetry, pushCleanSub, pushRenew, pushRoute and 2 more | 194, 197 | open |
| 196 | `worker/push-03.js` | 8 | pushItemOf | 197 | open |
| 197 | `worker/push.js` | 5 |  | 163, 192, 194, 195, 196 | open |
| 198 | `worker/registry.js` | 7 | identity, RETENTION, TOURNAMENTS, tournament |  | open |
| 199 | `worker/settle.js` | 42 | actualOf, scoreOf, verdict, finalsLookup, AF_MARKETS, MARKET_IDS, SIDES, VOID_WAIT_MS | 179, 184, 185, 191, 192, 225 | open |
| 200 | `worker/store.js` | 42 | hasStore, getJson, putJson, update, list, del, PREFIX | 163, 179, 184, 185, 186, 188, 191, 192, 221 | open |
| 201 | `worker/usage.js` | 41 | readUsage, usageRoute, backgroundAllowed, USAGE_CACHE_S, FREE_DAILY, BACKGROUND_CAP | 163 | open |

## 22. App: service worker and small pages

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 202 | `sw-app.js` | 143 | mine, relPath, keyOf, timed, savedCopy, isHome, sameBytes, roomLeft and 15 more |  | open |

## 23. Jobs and tools that run on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 203 | `tools/audit.mjs` | 70 | files, links, paths, map, front, at, SUBJECTS, PATHS and 4 more | 209 | open |
| 204 | `tools/backtest-core-01.mjs` | 87 | leagueNumbers, rate, lastFive, lists, decideOld, truster, judge, MARKETS and 18 more | 142, 205, 206, 235, 240 | open |
| 205 | `tools/backtest-core-02.mjs` | 36 | replay | 204, 206, 235, 240 | open |
| 206 | `tools/backtest-core.mjs` | 4 |  | 204, 205, 207, 230, 237, 246 | open |
| 207 | `tools/backtest-job.mjs` | 32 | run, day, addBook, share, store | 142, 206, 233, 235, 240, 242, 251 | open |
| 208 | `tools/brain-open.mjs` | 44 | ROOT, odd, store, me, key, ssh, there, closed and 1 more | 233, 252, 253 | open |
| 209 | `tools/build.mjs` | 38 | pieces, lost, where, ROOT, read, targets, bodyOf, build | 203, 251, 252, 253, 254, 255, 256, 257 | open |
| 210 | `tools/clock-jobs.mjs` | 4 | HOUR, JOBS | 211, 251 | open |
| 211 | `tools/clock.mjs` | 23 | late, main | 210, 253, 256 | open |
| 212 | `tools/engine-lock.client.js` | 173 | load, tok, save, clearTok, until, newer, open, css and 24 more | 1, 37, 46, 60, 77, 84, 101, 149, 151, 162 | open |
| 213 | `tools/ev-lab.mjs` | 62 | fairOf, bothPrices, measure, sum, lab, tellLab, LEVELS, BOOK_MARKS and 5 more | 225 | open |
| 214 | `tools/every-ten.mjs` | 19 | loop, EVERY_S, nextAt, run | 256 | open |
| 215 | `tools/honest-core.mjs` | 61 | honestAt, solve, walk, mean, score, report, table, RULE and 7 more | 225 | open |
| 216 | `tools/lines-check.mjs` | 39 | unpacked, gameOf, table, run, num, eventsIn | 172, 251 | open |
| 217 | `tools/lines-core-01.mjs` | 101 | sportyRow, sportyMarkets, packSporty, packBook, packScores, fairLine, look, turn and 12 more | 189, 218, 219 | open |
| 218 | `tools/lines-core-02.mjs` | 62 | loadDay, gameAt, addLines, foldPiece, coverage, pieceCount, countPiece, ENDED | 173, 189, 217, 219 | open |
| 219 | `tools/lines-core.mjs` | 4 |  | 217, 218, 220 | open |
| 220 | `tools/lines-job.mjs` | 52 | trouble, readScores, main, HOUR, scoreDays | 173, 189, 219, 221, 233, 251, 253 | open |
| 221 | `tools/lines-names.mjs` | 22 | sportyHealth, findGame, TOL_MS, like, alike | 179, 200, 220 | open |
| 222 | `tools/lock-inputs.mjs` 🔒 | 30 | read, lockedFiles, unread, check, root, sha, skip |  | open |
| 223 | `tools/locked-notes.mjs` | 63 | check, markdown, ROOT, at, load, bare, bareOf | 250 | open |
| 224 | `tools/money-core.mjs` | 46 | priceAt, moneyOf, priceRule, readDays, MONEY_DAYS, BOOK_MARKS, dayOf, paidFor and 3 more | 225 | open |
| 225 | `tools/own-job.mjs` | 22 | betsOf, run, LEARN | 142, 173, 189, 199, 213, 215, 224, 233, 242, 251 | open |
| 226 | `tools/past-lines-ask.mjs` | 7 | source | 230 | open |
| 227 | `tools/past-lines-job.mjs` | 14 | runLines | 228, 233, 242, 251 | open |
| 228 | `tools/past-lines.mjs` | 60 | side, rowOf, readLines, listed, readGames, joinGames, CORE, num and 8 more | 227, 230 | open |
| 229 | `tools/players-core.mjs` | 56 | squad, missing, absences, fit, judge, tonight, plays, marked and 6 more | 230 | open |
| 230 | `tools/players-job.mjs` | 36 | run, r4, looksOf | 206, 226, 228, 229, 231, 232, 233, 251, 253 | open |
| 231 | `tools/players-read.mjs` | 19 | minutes, readBox, readOut, readBoxes, SITE, column | 230, 232 | open |
| 232 | `tools/players-sport.mjs` | 15 | readTeam, misses, STEP, LEAGUES, appRows | 230, 231, 235, 242 | open |
| 233 | `tools/r2-store.mjs` | 26 | openStore | 207, 208, 220, 225, 227, 230, 234, 236, 237, 238 | open |
| 234 | `tools/ratings-bench.mjs` | 25 | bench, LATER_FROM, all, TRY, HOW, f | 233, 235, 236, 242, 251 | open |
| 235 | `tools/ratings-core.mjs` | 81 | prepare, track, blend, follow, TOTAL, SPORT, LEVEL, RATING and 3 more | 142, 204, 205, 207, 232, 234, 236, 237, 246 | open |
| 236 | `tools/ratings-fit.mjs` | 61 | rowsOf, trust, beside, grid, lossOf, tune, weights, run and 5 more | 233, 234, 235, 242, 251 | open |
| 237 | `tools/ratings-job.mjs` | 63 | openOf, lastGames, rateNext, rateSince, runRatings, beside, ID, day and 4 more | 142, 179, 206, 233, 235, 242, 251 | open |
| 238 | `tools/room.mjs` | 25 | folderOf, folders, requests, run, DAY | 233, 251 | open |
| 239 | `tools/run-end.js` | 25 | runFault, endRun, watchOwn, FEW | 248 | open |
| 240 | `tools/scoreboard.mjs` | 38 | addCells, scoreboard, readCells, call, z, newCells, STEPS, newCalls and 2 more | 204, 205, 207 | open |
| 241 | `tools/season-fill.mjs` | 13 | runFill | 233, 242, 251 | open |
| 242 | `tools/season-store.mjs` | 55 | packGame, source, readWeeks, fillLeague, SEASONS, sum, seasonOf, weeksOf and 3 more | 179, 207, 225, 227, 232, 234, 236, 237, 241, 246 | open |
| 243 | `tools/settings-core-01.mjs` | 101 | solve, fit, miss2, walk, row, sums, choose, holds and 17 more | 244, 245 | open |
| 244 | `tools/settings-core-02.mjs` | 61 | rules, prove, shut, addTo, tellSettings, tellChoice, tellProof, tellRules and 4 more | 243, 245 | open |
| 245 | `tools/settings-core.mjs` | 4 |  | 243, 244, 247 | open |
| 246 | `tools/settings-job.mjs` | 17 | bring, pair, load, plan | 206, 235, 242, 247, 251 | open |
| 247 | `tools/settings-run.mjs` | 24 | thread, main | 233, 245, 246 | open |
| 248 | `tools/shadow-run.js` | 123 | dryOf, serve, http, numberOf, ROOT, HORIZON_H, untilOf, TYPES and 3 more | 239, 256 | open |
| 249 | `tools/slate-report.mjs` | 35 | reasonOf, summary, tell, FAULT, day, list | 256 | open |
| 250 | `tools/split-text.mjs` | 26 | readSplit, ROOT | 223 | open |

## 24. Timers on GitHub

| No. | File | Lines | What stands in it | Works with | Audit |
|---|---|---|---|---|---|
| 251 | `.github/workflows/backtest.yml` | 84 |  | 207, 209, 210, 216, 220, 225, 227, 230, 234, 236 | open |
| 252 | `.github/workflows/brain.yml` | 38 |  | 208, 209 | open |
| 253 | `.github/workflows/clock.yml` | 83 |  | 208, 209, 211, 220, 230 | open |
| 254 | `.github/workflows/deploy-af-worker.yml` | 134 |  | 209 | open |
| 255 | `.github/workflows/locked-inputs.yml` | 19 |  | 209 | open |
| 256 | `.github/workflows/shadow-run.yml` | 93 |  | 209, 211, 214, 248, 249 | open |
| 257 | `.github/workflows/tests.yml` | 181 |  | 209 | open |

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
