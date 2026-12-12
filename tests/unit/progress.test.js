"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const XpEngine = require("../../js/progress/xp-engine.js");
const LevelEngine = require("../../js/progress/level-engine.js");
const UnlockEngine = require("../../js/progress/unlock-engine.js");

test("XP não duplica evento repetido", () => {
  const xp = new XpEngine();

  xp.addMainQuestionCorrect("q1");
  xp.addMainQuestionCorrect("q1");

  assert.equal(xp.getTotal(), 5);
  assert.equal(xp.getEvents().length, 1);
});

test("XP de prática e avaliação compartilha identificador da questão principal", () => {
  const xp = new XpEngine();

  xp.addMainQuestionCorrect("demo-mat-1");
  xp.addMainQuestionCorrect("demo-mat-1");

  assert.equal(xp.getTotal(), 5);
  assert.equal(xp.getEvents().length, 1);
});

test("XP de recuperação é único por questão alternativa", () => {
  const xp = new XpEngine();

  xp.addAlternativeQuestionCorrect("demo-mat-1-alternative");
  xp.addAlternativeQuestionCorrect("demo-mat-1-alternative");

  assert.equal(xp.getTotal(), 5);
  assert.equal(xp.getEvents().length, 1);
});

test("bônus de capítulo é concedido uma vez", () => {
  const xp = new XpEngine();

  xp.addChapterBonus("matematica", 1);
  xp.addChapterBonus("matematica", 1);

  assert.equal(xp.getTotal(), 20);
});

test("limites pendentes não inventam nível", () => {
  const levels = new LevelEngine();
  const result = levels.getLevel(100);

  assert.equal(result.pending, true);
  assert.equal(result.label, "Pendente");
});

test("desbloqueio exige capítulo anterior aprovado", () => {
  const unlock = new UnlockEngine();

  assert.equal(unlock.isChapterUnlocked("matematica", 1), true);
  assert.equal(unlock.isChapterUnlocked("matematica", 2), false);

  unlock.approveChapter("matematica", 1);
  assert.equal(unlock.isChapterUnlocked("matematica", 2), true);
});

test("medalha final exige seis capítulos", () => {
  const unlock = new UnlockEngine();

  for (let index = 1; index <= 5; index += 1) {
    unlock.approveChapter("matematica", index);
  }
  assert.equal(unlock.isFinalMedalEarned(), false);

  unlock.approveChapter("ciencias", 1);
  assert.equal(unlock.isFinalMedalEarned(), true);
});
