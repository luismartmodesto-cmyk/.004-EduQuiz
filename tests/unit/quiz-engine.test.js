"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const QuizEngine = require("../../js/engine/quiz-engine.js");

const questions = [
  {
    id: "test-1",
    statement: "1 + 1",
    options: ["1", "2"],
    correctAnswerIndex: 1,
    explanation: "Um mais um é dois."
  },
  {
    id: "test-2",
    statement: "2 + 2",
    options: ["3", "4"],
    correctAnswerIndex: 1,
    explanation: "Dois mais dois é quatro."
  }
];

test("motor identifica resposta correta", () => {
  const engine = new QuizEngine([questions[0]]);
  const result = engine.submitAnswer(1);

  assert.equal(result.isCorrect, true);
  assert.equal(result.correctAnswerIndex, 1);
});

test("motor identifica resposta incorreta e explica", () => {
  const engine = new QuizEngine([questions[0]]);
  const result = engine.submitAnswer(0);

  assert.equal(result.isCorrect, false);
  assert.equal(result.explanation, "Um mais um é dois.");
});

test("motor avança somente após resposta e chega ao fim", () => {
  const engine = new QuizEngine(questions);

  assert.equal(engine.submitAnswer(1).isCorrect, true);
  assert.equal(engine.submitAnswer(0), null);
  assert.equal(engine.next(), true);
  assert.equal(engine.getPosition(), 1);
  assert.equal(engine.hasNext(), false);
  assert.equal(engine.next(), false);
});

test("resposta inválida não consome a questão nem permite avanço", () => {
  const engine = new QuizEngine(questions);

  assert.equal(engine.submitAnswer(-1), null);
  assert.equal(engine.submitAnswer(questions[0].options.length), null);
  assert.equal(engine.next(), false);
  assert.equal(engine.getPosition(), 0);
  assert.equal(engine.submitAnswer(1).isCorrect, true);
  assert.equal(engine.next(), true);
});
