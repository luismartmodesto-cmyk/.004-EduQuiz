"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const AssessmentEngine = require("../../js/engine/assessment-engine.js");

const initialQuestions = Array.from({ length: 10 }, (_, index) => ({
  id: `assessment-${index}`,
  options: ["incorreta", "correta"],
  correctAnswerIndex: 1
}));

const recoveryQuestions = Array.from({ length: 10 }, (_, index) => ({
  id: `recovery-${index}`,
  options: ["correta", "incorreta"],
  correctAnswerIndex: 0
}));

test("aprova com exatamente 70 por cento", () => {
  const engine = new AssessmentEngine(initialQuestions, recoveryQuestions);
  const result = engine.evaluateInitial([
    1, 1, 1, 1, 1, 1, 1, 0, 0, 0
  ]);

  assert.equal(result.percentage, 70);
  assert.equal(result.approved, true);
  assert.equal(engine.isChapterApproved(), true);
});

test("abaixo de 70 por cento oferece recuperação", () => {
  const engine = new AssessmentEngine(initialQuestions, recoveryQuestions);
  const result = engine.evaluateInitial([
    1, 1, 1, 1, 1, 1, 0, 0, 0, 0
  ]);

  assert.equal(result.approved, false);
  assert.equal(engine.canAttemptRecovery(), true);
});

test("recuperação aprovada libera o capítulo", () => {
  const engine = new AssessmentEngine(initialQuestions, recoveryQuestions);
  engine.evaluateInitial(Array(10).fill(0));
  const result = engine.evaluateRecovery([
    0, 0, 0, 0, 0, 0, 0, 1, 1, 1
  ]);

  assert.equal(result.percentage, 70);
  assert.equal(result.approved, true);
  assert.equal(engine.isChapterApproved(), true);
});

test("recuperação permanece pendente abaixo de 70 por cento", () => {
  const engine = new AssessmentEngine(initialQuestions, recoveryQuestions);
  engine.evaluateInitial(Array(10).fill(0));
  const result = engine.evaluateRecovery(Array(10).fill(1));

  assert.equal(result.approved, false);
  assert.equal(engine.canAttemptRecovery(), false);
  assert.equal(engine.isChapterApproved(), false);
});

test("não permite segunda recuperação", () => {
  const engine = new AssessmentEngine(initialQuestions, recoveryQuestions);
  engine.evaluateInitial(Array(10).fill(0));
  engine.evaluateRecovery(Array(10).fill(1));

  assert.throws(
    () => engine.evaluateRecovery(Array(10).fill(0)),
    /já foi utilizada/
  );
});

test("histórico mantém avaliação inicial e recuperação separadas", () => {
  const engine = new AssessmentEngine(initialQuestions, recoveryQuestions);
  const initial = engine.evaluateInitial(Array(10).fill(0));
  const recovery = engine.evaluateRecovery(Array(10).fill(0));
  const history = engine.getHistory();

  assert.equal(history.initial.category, "assessment");
  assert.equal(history.recovery.category, "recovery");
  assert.equal(initial.percentage, 0);
  assert.equal(recovery.percentage, 100);
});
