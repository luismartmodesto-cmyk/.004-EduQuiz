(function (root, factory) {
  const timer = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = timer;
  }
  root.EduQuizTimer = timer;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  class Timer {
    constructor(onUpdate, onExpired) {
      this.remaining = 60;
      this.intervalId = null;
      this.paused = false;
      this.expired = false;
      this.defaultDuration = 60;
      this.onUpdate = onUpdate || function () {};
      this.onExpired = onExpired || function () {};
    }

    start(duration = 60) {
      this.stop();
      this.defaultDuration = duration === "off" ? 60 : Number(duration);
      this.remaining = this.defaultDuration;
      this.paused = false;
      this.expired = false;

      if (duration === "off") {
        this.onUpdate(null);
        return;
      }

      this.onUpdate(this.remaining);
      this.intervalId = setInterval(() => {
        if (this.paused) return;
        this.remaining -= 1;
        this.onUpdate(this.remaining);
        if (this.remaining <= 0) {
          this.remaining = 0;
          this.expired = true;
          this.stop();
          this.onExpired();
        }
      }, 1000);
    }

    pause() {
      if (this.intervalId === null) return this.remaining;
      this.paused = true;
      return this.remaining;
    }

    resume() {
      if (this.expired) {
        this.remaining = this.defaultDuration;
        this.expired = false;
      }
      this.paused = false;
      this.stop();
      this.onUpdate(this.remaining);
      this.intervalId = setInterval(() => {
        if (this.paused) return;
        this.remaining -= 1;
        this.onUpdate(this.remaining);
        if (this.remaining <= 0) {
          this.remaining = 0;
          this.expired = true;
          this.stop();
          this.onExpired();
        }
      }, 1000);
      return this.remaining;
    }

    stop() {
      if (this.intervalId !== null) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    }

    getRemaining() {
      return this.remaining;
    }

    isPaused() {
      return this.paused;
    }

    isExpired() {
      return this.expired;
    }
  }

  return Timer;
});
