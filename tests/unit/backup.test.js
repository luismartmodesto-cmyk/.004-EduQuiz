"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const BackupExport = require("../../js/storage/backup-export.js");
const BackupImport = require("../../js/storage/backup-import.js");
const Storage = require("../../js/storage/storage.js");

test("exportação cria JSON com versão", () => {
  const state = Storage.createEmptyState();
  const json = BackupExport.createJson(state);
  const parsed = JSON.parse(json);

  assert.equal(parsed.version, 1);
  assert.equal(parsed.gamificationEnabled, true);
});

test("exportação cria o link e libera o endereço temporário depois do clique", async () => {
  const calls = [];
  const link = {
    click: () => calls.push("click"),
    remove: () => calls.push("remove")
  };
  const documentObject = {
    body: {
      append: (element) => {
        assert.equal(element, link);
        calls.push("append");
      }
    },
    createElement: (tagName) => {
      assert.equal(tagName, "a");
      return link;
    }
  };
  const URLObject = {
    createObjectURL: (blob) => {
      assert.equal(blob.type, "application/json");
      return "blob:test-backup";
    },
    revokeObjectURL: (url) => calls.push(`revoke:${url}`)
  };

  BackupExport.downloadJson(
    { version: 1 },
    "backup.json",
    documentObject,
    URLObject
  );

  assert.equal(link.href, "blob:test-backup");
  assert.equal(link.download, "backup.json");
  assert.deepEqual(calls, ["append", "click", "remove"]);
  await new Promise((resolve) => setTimeout(resolve, 1100));
  assert.deepEqual(calls, [
    "append",
    "click",
    "remove",
    "revoke:blob:test-backup"
  ]);
});

test("importação aceita backup válido e recalcula XP", () => {
  const state = Storage.createEmptyState();
  state.preferences.theme = "dark";
  state.xpEvents.push({
    id: "main-question:q1:correct",
    value: 5,
    rule: "main-question-correct"
  });

  const result = BackupImport.parseJson(JSON.stringify(state));

  assert.equal(result.ok, true);
  assert.equal(result.totalXp, 5);
  assert.equal(result.state.preferences.theme, "dark");
});

test("importação rejeita tema inválido nas preferências", () => {
  const state = Storage.createEmptyState();
  state.preferences.theme = "neon";

  const result = BackupImport.parseJson(JSON.stringify(state));

  assert.equal(result.ok, false);
  assert.match(result.reason, /Preferências/);
});

test("importação rejeita JSON inválido", () => {
  const result = BackupImport.parseJson("{invalido");

  assert.equal(result.ok, false);
  assert.match(result.reason, /JSON válido/);
});

test("importação rejeita versão incompatível", () => {
  const state = Storage.createEmptyState();
  state.version = 999;

  const result = BackupImport.parseJson(JSON.stringify(state));

  assert.equal(result.ok, false);
  assert.match(result.reason, /Versão/);
});

test("importação rejeita evento duplicado", () => {
  const state = Storage.createEmptyState();
  state.xpEvents.push(
    { id: "q1", value: 5, rule: "main-question-correct" },
    { id: "q1", value: 5, rule: "main-question-correct" }
  );

  const result = BackupImport.parseJson(JSON.stringify(state));

  assert.equal(result.ok, false);
  assert.match(result.reason, /duplicado/);
});

test("importação rejeita referência de disciplina inválida", () => {
  const state = Storage.createEmptyState();
  state.diagnostics.push({
    disciplineId: "disciplina-invalida",
    difficulty: "easy",
    correctCount: 1
  });

  const result = BackupImport.parseJson(JSON.stringify(state));

  assert.equal(result.ok, false);
  assert.match(result.reason, /Diagnóstico/);
});

test("importação rejeita histórico de avaliação inconsistente", () => {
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

  const result = BackupImport.parseJson(JSON.stringify(state));

  assert.equal(result.ok, false);
  assert.match(result.reason, /Histórico de avaliação inválido/);
});
