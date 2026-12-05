import test from 'node:test';
import assert from 'node:assert/strict';
import {
  POINTS,
  MAX_POSSIBLE_SCORE,
  createInitialProgress,
  recordPageRead,
  recordAmbassadeurPageRead,
  recordAmbassadeurRoleQuizSolved,
  recordEcoutePageRead,
  recordEcouteQuizSolved,
  recordEcouteCertSigned,
  recordPhysiquePageRead,
  recordPhysiqueQuizSolved,
  recordPhysiquePledgeSigned,
  recordVerbalPageRead,
  recordVerbalQuizSolved,
  recordVerbalMissionSigned,
  recordMoralPageRead,
  recordMoralQuizSolved,
  recordMoralAllianceSigned,
  recordCyberPageRead,
  recordCyberQuizSolved,
  recordCyberShieldSigned,
  recordChacalQuizSolved,
  recordIcebergMatched,
  recordSimulatorSolved,
  recordListeningSolved,
  recordPledgeSigned,
  recordRolePlayCompleted,
  computeScore,
  getCurrentLevel,
  getLevelProgressPercent,
  evaluateBadges,
  findNewlyUnlockedBadges,
  deserializeProgress,
} from './rewards.ts';

test('initial progress starts at 0 points, Graine d’Ambassadeur level, and 27 locked badges', () => {
  const state = createInitialProgress();
  assert.equal(computeScore(state), 0);
  assert.equal(getCurrentLevel(0).id, 'graine');
  assert.equal(getLevelProgressPercent(0), 0);
  const badges = evaluateBadges(state);
  assert.equal(badges.length, 27);
  assert.equal(badges.filter((b) => b.unlocked).length, 0);
});

test('recording ambassador, ecoute, physique, verbal, and moral progress prevents duplicate point farming and unlocks badges', () => {
  let state = createInitialProgress();
  const r1 = recordAmbassadeurPageRead(state, 1);
  assert.equal(r1.addedPoints, POINTS.AMBASSADEUR_PAGE_READ);
  state = r1.next;

  const dup = recordAmbassadeurPageRead(state, 1);
  assert.equal(dup.addedPoints, 0);

  state = recordAmbassadeurPageRead(state, 2).next;
  const beforeAmb = state;
  const afterAmb = recordAmbassadeurPageRead(state, 3).next;
  const unlockedAmb = findNewlyUnlockedBadges(beforeAmb, afterAmb);
  assert.equal(unlockedAmb.length, 1);
  assert.equal(unlockedAmb[0].id, 'pont-confiance');

  state = afterAmb;
  const e1 = recordEcoutePageRead(state, 1);
  assert.equal(e1.addedPoints, POINTS.ECOUTE_PAGE_READ);
  state = e1.next;
  assert.equal(recordEcoutePageRead(state, 1).addedPoints, 0);
  state = recordEcoutePageRead(state, 2).next;
  const beforeEcoute = state;
  const afterEcoute = recordEcoutePageRead(state, 3).next;
  const unlockedEcoute = findNewlyUnlockedBadges(beforeEcoute, afterEcoute);
  assert.equal(unlockedEcoute.length, 1);
  assert.equal(unlockedEcoute[0].id, 'super-ecouteur-debutant');

  // Certificate signing grants points once and updates name cleanly
  const cert1 = recordEcouteCertSigned(afterEcoute, 'Noa');
  assert.equal(cert1.addedPoints, POINTS.ECOUTE_CERT_SIGNED);
  assert.equal(cert1.next.ecouteCertName, 'Noa');
  const cert2 = recordEcouteCertSigned(cert1.next, 'Noa M.');
  assert.equal(cert2.addedPoints, 0);
  assert.equal(cert2.next.ecouteCertName, 'Noa M.');

  // Physique progress + pledge
  state = cert2.next;
  const p1 = recordPhysiquePageRead(state, 1);
  assert.equal(p1.addedPoints, POINTS.PHYSIQUE_PAGE_READ);
  state = p1.next;
  assert.equal(recordPhysiquePageRead(state, 1).addedPoints, 0);
  state = recordPhysiquePageRead(state, 2).next;
  const beforePhys = state;
  const afterPhys = recordPhysiquePageRead(state, 3).next;
  const unlockedPhys = findNewlyUnlockedBadges(beforePhys, afterPhys);
  assert.equal(unlockedPhys.length, 1);
  assert.equal(unlockedPhys[0].id, 'vigie-radar');

  const pl1 = recordPhysiquePledgeSigned(afterPhys, 'Inès');
  assert.equal(pl1.addedPoints, POINTS.PHYSIQUE_PLEDGE_SIGNED);
  assert.equal(pl1.next.physiquePledgeName, 'Inès');
  assert.equal(recordPhysiquePledgeSigned(pl1.next, 'Inès B.').addedPoints, 0);

  // Verbal progress + mission signing
  state = pl1.next;
  const v1 = recordVerbalPageRead(state, 1);
  assert.equal(v1.addedPoints, POINTS.VERBAL_PAGE_READ);
  state = v1.next;
  assert.equal(recordVerbalPageRead(state, 1).addedPoints, 0);
  state = recordVerbalPageRead(state, 2).next;
  const beforeVerbal = state;
  const afterVerbal = recordVerbalPageRead(state, 3).next;
  const unlockedVerbal = findNewlyUnlockedBadges(beforeVerbal, afterVerbal);
  assert.equal(unlockedVerbal.length, 1);
  assert.equal(unlockedVerbal[0].id, 'detecteur-mots');

  const vm1 = recordVerbalMissionSigned(afterVerbal, 'Maya');
  assert.equal(vm1.addedPoints, POINTS.VERBAL_MISSION_SIGNED);
  assert.equal(vm1.next.verbalMissionName, 'Maya');
  assert.equal(recordVerbalMissionSigned(vm1.next, 'Maya L.').addedPoints, 0);

  // Moral progress + alliance signing
  state = vm1.next;
  const m1 = recordMoralPageRead(state, 1);
  assert.equal(m1.addedPoints, POINTS.MORAL_PAGE_READ);
  state = m1.next;
  assert.equal(recordMoralPageRead(state, 1).addedPoints, 0);
  state = recordMoralPageRead(state, 2).next;
  const beforeMoral = state;
  const afterMoral = recordMoralPageRead(state, 3).next;
  const unlockedMoral = findNewlyUnlockedBadges(beforeMoral, afterMoral);
  assert.equal(unlockedMoral.length, 1);
  assert.equal(unlockedMoral[0].id, 'detective-invisible');

  const ma1 = recordMoralAllianceSigned(afterMoral, 'Bilal');
  assert.equal(ma1.addedPoints, POINTS.MORAL_ALLIANCE_SIGNED);
  assert.equal(ma1.next.moralAllianceName, 'Bilal');
  assert.equal(recordMoralAllianceSigned(ma1.next, 'Bilal K.').addedPoints, 0);

  // Cyber progress + collective shield signing
  state = ma1.next;
  const c1 = recordCyberPageRead(state, 1);
  assert.equal(c1.addedPoints, POINTS.CYBER_PAGE_READ);
  state = c1.next;
  assert.equal(recordCyberPageRead(state, 1).addedPoints, 0);
  state = recordCyberPageRead(state, 2).next;
  const beforeCyber = state;
  const afterCyber = recordCyberPageRead(state, 3).next;
  const unlockedCyber = findNewlyUnlockedBadges(beforeCyber, afterCyber);
  assert.equal(unlockedCyber.length, 1);
  assert.equal(unlockedCyber[0].id, 'vigie-web');

  const cs1 = recordCyberShieldSigned(afterCyber, 'Nino');
  assert.equal(cs1.addedPoints, POINTS.CYBER_SHIELD_SIGNED);
  assert.equal(cs1.next.cyberShieldName, 'Nino');
  assert.equal(recordCyberShieldSigned(cs1.next, 'Nino R.').addedPoints, 0);
});

test('full completion reaches MAX_POSSIBLE_SCORE, Ambassadeur Bouclier level, and unlocks all 27 badges', () => {
  let state = createInitialProgress();
  for (let p = 1; p <= 10; p++) state = recordPageRead(state, p).next;
  for (let p = 1; p <= 10; p++) state = recordAmbassadeurPageRead(state, p).next;
  for (let i = 1; i <= 6; i++) state = recordAmbassadeurRoleQuizSolved(state, `rt-${i}`).next;
  for (let p = 1; p <= 10; p++) state = recordEcoutePageRead(state, p).next;
  for (let i = 1; i <= 4; i++) state = recordEcouteQuizSolved(state, `porte-${i}`).next;
  for (let i = 1; i <= 4; i++) state = recordEcouteQuizSolved(state, `emp-${i}`).next;
  state = recordEcouteCertSigned(state, 'Lina').next;
  for (let p = 1; p <= 10; p++) state = recordPhysiquePageRead(state, p).next;
  for (let i = 1; i <= 4; i++) state = recordPhysiqueQuizSolved(state, `rad-${i}`).next;
  for (let i = 1; i <= 4; i++) state = recordPhysiqueQuizSolved(state, `ally-${i}`).next;
  state = recordPhysiquePledgeSigned(state, 'Lina').next;
  for (let p = 1; p <= 10; p++) state = recordVerbalPageRead(state, p).next;
  for (let i = 1; i <= 4; i++) state = recordVerbalQuizSolved(state, `vfb-${i}`).next;
  for (let i = 1; i <= 4; i++) state = recordVerbalQuizSolved(state, `vsb-${i}`).next;
  state = recordVerbalMissionSigned(state, 'Lina').next;
  for (let p = 1; p <= 10; p++) state = recordMoralPageRead(state, p).next;
  for (let i = 1; i <= 4; i++) state = recordMoralQuizSolved(state, `mtd-${i}`).next;
  for (let i = 1; i <= 4; i++) state = recordMoralQuizSolved(state, `mec-${i}`).next;
  state = recordMoralAllianceSigned(state, 'Lina').next;
  for (let p = 1; p <= 10; p++) state = recordCyberPageRead(state, p).next;
  for (let i = 1; i <= 4; i++) state = recordCyberQuizSolved(state, `cr${i}`).next;
  for (let i = 1; i <= 4; i++) state = recordCyberQuizSolved(state, `cp${i}`).next;
  state = recordCyberShieldSigned(state, 'Lina').next;
  for (let i = 1; i <= 6; i++) state = recordChacalQuizSolved(state, `q${i}`).next;
  for (const e of ['colere', 'tristesse', 'peur', 'joie']) state = recordIcebergMatched(state, e).next;
  for (let i = 1; i <= 3; i++) state = recordSimulatorSolved(state, `s${i}`).next;
  for (let i = 1; i <= 3; i++) state = recordListeningSolved(state, `l${i}`).next;
  state = recordPledgeSigned(state, 'Lina').next;
  for (let i = 1; i <= 4; i++) state = recordRolePlayCompleted(state, `rp${i}`).next;

  const total = computeScore(state);
  assert.equal(total, MAX_POSSIBLE_SCORE);
  assert.equal(getCurrentLevel(total).id, 'ambassadeur');
  assert.equal(getLevelProgressPercent(total), 100);
  const badges = evaluateBadges(state);
  assert.equal(badges.every((b) => b.unlocked), true);
});

test('deserializeProgress stays backward-compatible with older progress missing newer minisite fields', () => {
  assert.deepEqual(deserializeProgress('not-json'), createInitialProgress());
  assert.deepEqual(deserializeProgress(null), createInitialProgress());

  const restored = deserializeProgress(
    JSON.stringify({
      pagesRead: [1, 1, 12, -2, 5],
      chacalQuizSolved: ['a', 'a', ''],
      pledgeSigned: true,
      pledgeName: '  Camille  ',
      rolePlaysCompleted: ['sc1', 'sc1'],
    })
  );
  assert.deepEqual(restored.pagesRead, [1, 5]);
  assert.deepEqual(restored.ambassadeurPagesRead, []);
  assert.deepEqual(restored.ecoutePagesRead, []);
  assert.deepEqual(restored.physiquePagesRead, []);
  assert.deepEqual(restored.verbalPagesRead, []);
  assert.deepEqual(restored.moralPagesRead, []);
  assert.deepEqual(restored.moralQuizSolved, []);
  assert.equal(restored.moralAllianceSigned, false);
  assert.equal(restored.moralAllianceName, '');
  assert.deepEqual(restored.cyberPagesRead, []);
  assert.deepEqual(restored.cyberQuizSolved, []);
  assert.equal(restored.cyberShieldSigned, false);
  assert.equal(restored.cyberShieldName, '');
  assert.deepEqual(restored.chacalQuizSolved, ['a']);
  assert.equal(restored.pledgeSigned, true);
  assert.deepEqual(restored.rolePlaysCompleted, ['sc1']);
});
