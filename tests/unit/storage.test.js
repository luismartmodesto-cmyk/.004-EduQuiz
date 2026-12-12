"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const Storage = require("../../js/storage/storage.js");

function createMemoryStorage() {
  const values = new Map();
  return {
    getItem(key) {
      return values.has(key) ? values.get(key) : null;
    },
    setItem(key, value) {
      values.set(key, value);
    }
  };
}

test("estado inicial possui versão atual", () => {
  const memory = createMemoryStorage();
  const loaded = Storage.load(memory);

  assert.equal(loaded.ok, true);
  assert.equal(loaded.state.version, 1);
  assert.equal(loaded.state.gamificationEnabled, true);
});

test("salva e restaura progresso válido", () => {
  const memory = createMemoryStorage();
  const state = Storage.createEmptyState();
  state.diagnostics.push({
    disciplineId: "matematica",
    difficulty: "medium",
    correctCount: 2
  });
  state.xpEvents.push({
    id: "diagnostic:matematica:q1:correct",
    value: 5,
    rule: "diagnostic-question-correct"
  });

  assert.equal(Storage.save(memory, state).ok, true);
  const loaded = Storage.load(memory);
  assert.equal(loaded.ok, true);
  assert.equal(loaded.state.diagnostics[0].difficulty, "medium");
  assert.equal(loaded.state.xpEvents[0].value, 5);
});

test("JSON corrompido é rejeitado sem substituir dados", () => {
  const memory = createMemoryStorage();
  memory.setItem(Storage.STORAGE_KEY, "{corrompido");

  const loaded = Storage.load(memory);

  assert.equal(loaded.ok, false);
  assert.match(loaded.reason, /corrompidos/);
  assert.equal(memory.getItem(Storage.STORAGE_KEY), "{corrompido");
});

test("versão incompatível é rejeitada", () => {
  const memory = createMemoryStorage();
  memory.setItem(
    Storage.STORAGE_KEY,
    JSON.stringify({ version: 999 })
  );

  const loaded = Storage.load(memory);

  assert.equal(loaded.ok, false);
  assert.match(loaded.reason, /Versão/);
});

test("evento XP duplicado é inválido ao carregar", () => {
  const memory = createMemoryStorage();
  const state = Storage.createEmptyState();
  state.xpEvents.push(
    { id: "q1", value: 5, rule: "main-question-correct" },
    { id: "q1", value: 5, rule: "main-question-correct" }
  );
  memory.setItem(Storage.STORAGE_KEY, JSON.stringify(state));

  assert.equal(Storage.load(memory).ok, false);
});

test("rejeita histórico de avaliação inconsistente sem sobrescrever dados", () => {
  const memory = createMemoryStorage();
  const state = Storage.createEmptyState();
  state.chapters.push({
    key: "matematica:chapter:1",
    initialAttemptUsed: true,
    recoveryAttemptUsed: false,
    approved: false,
    history: {
      initial: { category: "assessment", approved: true },
      recovery: null
    }
  });
  memory.setItem(Storage.STORAGE_KEY, JSON.stringify(state));

  const loaded = Storage.load(memory);

  assert.equal(loaded.ok, false);
  assert.match(loaded.reason, /capítulo/i);
  assert.equal(memory.getItem(Storage.STORAGE_KEY), JSON.stringify(state));
});

test("preferências de uso são salvas e restauradas", () => {
  const memory = createMemoryStorage();
  const state = Storage.createEmptyState();
  state.preferences.timerDuration = "off";
  state.preferences.textSize = "large";
  state.preferences.reduceMotion = true;
  state.preferences.theme = "dark";

  assert.equal(Storage.save(memory, state).ok, true);
  const loaded = Storage.load(memory);
  assert.equal(loaded.state.preferences.timerDuration, "off");
  assert.equal(loaded.state.preferences.textSize, "large");
  assert.equal(loaded.state.preferences.reduceMotion, true);
  assert.equal(loaded.state.preferences.theme, "dark");
});
