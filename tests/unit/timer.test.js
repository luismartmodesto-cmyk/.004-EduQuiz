"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const Timer = require("../../js/ui/timer.js");

test("cronômetro inicia em 60 segundos", () => {
  const timer = new Timer(() => {});
  timer.start(60);

  assert.equal(timer.getRemaining(), 60);
  timer.stop();
});

test("cronômetro pode ser desativado", () => {
  let update;
  const timer = new Timer((value) => {
    update = value;
  });
  timer.start("off");

  assert.equal(update, null);
  assert.equal(timer.getRemaining(), 60);
});

test("pausa preserva o tempo restante ao retomar", () => {
  const timer = new Timer(() => {});
  timer.start(60);

  assert.equal(timer.pause(), 60);
  assert.equal(timer.isPaused(), true);
  assert.equal(timer.resume(), 60);
  assert.equal(timer.isPaused(), false);
  timer.stop();
});

test("retomada respeita a duração de 30 segundos", () => {
  const timer = new Timer(() => {});
  timer.start(30);
  timer.remaining = 17;

  assert.equal(timer.pause(), 17);
  assert.equal(timer.resume(), 17);
  timer.stop();
});
