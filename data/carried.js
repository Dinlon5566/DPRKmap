/*
 * data/carried.js — 沿用的單位（契約見 data/_schema.md §15）。必須排在所有時代檔之後。
 *
 * 各時代檔只列該時代有來源的單位。此處登錄的機關在較早的時代有來源，其後未見撤銷或改編的報導，
 * 但較晚的時代沒有來源提及。DPRK.config.carried 為 true（預設）時，finalize() 將其加入該時代，
 * 信心等級一律為「推測」。已撤銷、合併或改名為其他節點的單位不在此列。
 */
(function () {
  'use strict';

  var NOTE = {
    zh: '本時期未見公開來源提及此單位。較早時期的來源列有此單位，其後亦未見撤銷或改編的報導，此處沿用先前的記載。',
    en: 'No public source mentions this unit in this period. Earlier sources show it and none reports that it was dissolved or reorganised, so the earlier record is carried over here.'
  };

  DPRK.addCarried('2009-2015', [
    // 作戰部 2009 年併入偵察總局，牡丹峰大學改列於偵察總局之下
    { id: 'moranbong', from: 'rgb', reverse: true,
      note: {
        zh: '本時期未見公開來源描述牡丹峰大學。該校原由勞動黨作戰部管理，作戰部 2009 年併入偵察總局，2025 年的來源亦將該校列於偵察總局之下，此處據以沿用。',
        en: 'No public source describes Moranbong University in this period. It was run by the KWP Operations Department, which was merged into the Reconnaissance General Bureau in 2009, and sources from 2025 also place it under the bureau. The record is carried over on that basis.'
      } }
  ], { note: NOTE });

  // 總參謀部的軍事網路與心理戰單位：2015 年以後未見獨立來源，亦未見撤銷的報導
  DPRK.addCarried('2016-2023', [
    { id: 'command-automation-bureau' },
    { id: 'enemy-collapse-bureau' },
    { id: 'unit-204' }
  ], { note: NOTE });

  DPRK.addCarried('2025', [
    { id: 'command-automation-bureau', extra: true },
    { id: 'enemy-collapse-bureau', extra: true },
    { id: 'unit-204', extra: true },
    { id: 'ew-bureau', extra: true },
    { id: 'gsd-operations-bureau', extra: true },
    { id: 'bureau-225', extra: true },
    { id: 'liaison-128', extra: true }
  ], { note: NOTE });
})();
