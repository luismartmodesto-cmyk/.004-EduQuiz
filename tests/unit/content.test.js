"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const data = require("../../js/data/questions.js");

test("catálogo provisório contém 129 questões", () => {
  assert.equal(data.questions.length, 60);
  assert.equal(data.alternatives.length, 60);
  assert.equal(data.diagnostics.length, 9);
  assert.equal(
    data.questions.length +
      data.alternatives.length +
      data.diagnostics.length,
    129
  );
});

test("há três disciplinas e dois capítulos por disciplina", () => {
  for (const disciplineId of ["portugues", "matematica", "ciencias"]) {
    for (const chapterNumber of [1, 2]) {
      const principal = data.questions.filter(
        (item) =>
          item.disciplineId === disciplineId &&
          item.chapterNumber === chapterNumber
      );
      const alternative = data.alternatives.filter(
        (item) =>
          item.disciplineId === disciplineId &&
          item.chapterNumber === chapterNumber
      );
      assert.equal(principal.length, 10);
      assert.equal(alternative.length, 10);
    }
  }
});

test("identificadores principais são únicos", () => {
  const allIds = [
    ...data.questions.map((item) => item.id),
    ...data.alternatives.map((item) => item.id),
    ...data.diagnostics.map((item) => item.id),
    ...data.assessments.map((item) => item.id),
    ...data.recoveryAssessments.map((item) => item.id)
  ];
  assert.equal(new Set(allIds).size, allIds.length);
});

test("avaliações e recuperações mantêm referência estável ao conteúdo original", () => {
  for (const question of data.questions) {
    const assessment = data.assessments.find(
      (item) =>
        item.disciplineId === question.disciplineId &&
        item.chapterNumber === question.chapterNumber &&
        item.objective === question.objective
    );
    assert.equal(assessment?.sourceQuestionId, question.id);
  }

  for (const alternative of data.alternatives) {
    const recovery = data.recoveryAssessments.find(
      (item) =>
        item.disciplineId === alternative.disciplineId &&
        item.chapterNumber === alternative.chapterNumber &&
        item.objective === alternative.objective
    );
    assert.equal(recovery?.sourceQuestionId, alternative.id);
  }
});

test("cada questão possui resposta interna válida", () => {
  const allQuestions = [
    ...data.questions,
    ...data.alternatives,
    ...data.diagnostics,
    ...data.assessments,
    ...data.recoveryAssessments
  ];

  allQuestions.forEach((item) => {
    assert.equal(Array.isArray(item.options), true);
    assert.equal(item.options.length >= 2, true);
    assert.equal(
      Number.isInteger(item.correctAnswerIndex),
      true
    );
    assert.equal(
      item.correctAnswerIndex >= 0 &&
        item.correctAnswerIndex < item.options.length,
      true
    );
  });
});

test("principais e alternativas possuem objetivo e dificuldade", () => {
  for (const item of data.questions) {
    assert.equal(typeof item.objective, "string");
    assert.equal(["easy", "medium", "hard"].includes(item.difficulty), true);
  }
  for (const item of data.alternatives) {
    assert.equal(typeof item.objective, "string");
    assert.equal(["easy", "medium", "hard"].includes(item.difficulty), true);
  }
});

test("conteúdo permanece marcado como aguardando revisão", () => {
  const allQuestions = [
    ...data.questions,
    ...data.alternatives,
    ...data.diagnostics
  ];
  allQuestions.forEach((item) => {
    assert.equal(item.status, "provisional");
    assert.equal(item.reviewStatus, "pending-professor");
  });
});
