(() => {
  const PROMO_END = "2026-12-31T23:59:59+02:00";
  const BAR_DISMISS_KEY = "logitruck_promo_bar_dismissed";

  const promoNowParam = new URLSearchParams(window.location.search).get("promo_now");
  const promoNowOverride = promoNowParam ? new Date(promoNowParam).getTime() : NaN;
  const now = () => (Number.isNaN(promoNowOverride) ? Date.now() : promoNowOverride);

  const countdownTarget = document.querySelector("[data-countdown]");
  const target = new Date(countdownTarget?.dataset.countdownTarget || PROMO_END).getTime();
  const remaining = () => target - now();

  const isDismissed = () => {
    try { return window.localStorage.getItem(BAR_DISMISS_KEY) === "1"; } catch { return false; }
  };

  // Expired state must be correct at first paint.
  const applyExpiredTexts = () => {
    document.documentElement.classList.add("is-expired");
    document.querySelectorAll("[data-expired-text]").forEach((element) => {
      element.textContent = element.dataset.expiredText;
    });
  };

  if (remaining() <= 0) {
    applyExpiredTexts();
  }

  // --- Sticky promo bar ---------------------------------------------------
  const bar = document.querySelector("[data-promo-bar]");
  const root = document.documentElement;
  let offsetFrame = 0;

  const updateHeaderOffset = () => {
    offsetFrame = 0;
    if (!bar || bar.hidden || root.classList.contains("is-expired")) {
      root.classList.remove("promo-bar-visible");
      root.style.removeProperty("--promo-bar-offset");
      return;
    }
    const offset = Math.max(0, bar.offsetHeight - window.scrollY);
    root.classList.add("promo-bar-visible");
    root.style.setProperty("--promo-bar-offset", `${offset}px`);
  };

  const requestOffsetUpdate = () => {
    if (offsetFrame) return;
    offsetFrame = window.requestAnimationFrame(updateHeaderOffset);
  };

  if (bar && remaining() > 0 && !isDismissed()) {
    bar.hidden = false;
    const barDays = bar.querySelector("[data-promo-bar-days]");
    if (barDays) {
      const days = Math.floor(remaining() / 86400000);
      barDays.textContent = days === 0 ? " · последен ден" : days === 1 ? " · остава 1 ден" : ` · остават ${days} дни`;
    }
    updateHeaderOffset();
    window.addEventListener("scroll", requestOffsetUpdate, { passive: true });
    window.addEventListener("resize", requestOffsetUpdate);
  }

  bar?.querySelector("[data-promo-bar-close]")?.addEventListener("click", () => {
    try { window.localStorage.setItem(BAR_DISMISS_KEY, "1"); } catch { /* Storage may be unavailable. */ }
    bar.hidden = true;
    updateHeaderOffset();
  });

  // --- Hero countdown -----------------------------------------------------
  if (!countdownTarget) return;

  const titleEl = countdownTarget.querySelector(".countdown-title");
  const fallbackEl = countdownTarget.querySelector(".countdown-fallback");
  const summaryEl = countdownTarget.querySelector("[data-countdown-summary]");

  const pad = (value) => String(value).padStart(2, "0");

  const labelForms = {
    days: { one: "ден", many: "дни" },
    hours: { one: "час", many: "часа" },
    minutes: { one: "минута", many: "минути" },
    seconds: { one: "секунда", many: "секунди" },
  };
  const countedForm = (unit, value) => labelForms[unit][value === 1 ? "one" : "many"];

  const labelEls = {};
  countdownTarget.querySelectorAll("[data-countdown-label]").forEach((element) => {
    labelEls[element.dataset.countdownLabel] = element;
  });

  const setUnit = (unit, value, formatted) => {
    const valueEl = countdownTarget.querySelector(`[data-countdown-${unit}]`);
    if (valueEl) valueEl.textContent = formatted;
    const labelEl = labelEls[unit];
    if (labelEl) {
      labelEl.textContent = countedForm(unit, value).replace(/^./, (c) => c.toUpperCase());
    }
  };

  let timer = null;
  let lastSummaryMinute = -1;

  const expire = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
    applyExpiredTexts();
    countdownTarget.classList.remove("is-ready");
    if (titleEl) titleEl.textContent = "Офертата приключи";
    if (fallbackEl) {
      fallbackEl.textContent = "Благодарим за интереса. Редовните планове и безплатният тест остават на разположение.";
    }
    if (summaryEl) summaryEl.textContent = "Офертата приключи.";
    if (bar) bar.hidden = true;
    updateHeaderOffset();
  };

  const tick = () => {
    const ms = remaining();
    if (ms <= 0) {
      expire();
      return;
    }

    const totalSeconds = Math.floor(ms / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor(totalSeconds / 3600) % 24;
    const minutes = Math.floor(totalSeconds / 60) % 60;
    const seconds = totalSeconds % 60;

    setUnit("days", days, String(days));
    setUnit("hours", hours, pad(hours));
    setUnit("minutes", minutes, pad(minutes));
    setUnit("seconds", seconds, pad(seconds));

    const currentMinute = Math.floor(totalSeconds / 60);
    if (summaryEl && currentMinute !== lastSummaryMinute) {
      lastSummaryMinute = currentMinute;
      const verb = days === 1 ? "Остава" : "Остават";
      summaryEl.textContent = `${verb} ${days} ${countedForm("days", days)} и ${hours} ${countedForm("hours", hours)} до края на офертата`;
    }
  };

  tick();
  if (remaining() > 0) {
    countdownTarget.classList.add("is-ready");
    // Align the first interval to the next full second.
    window.setTimeout(() => {
      tick();
      if (!timer) timer = window.setInterval(tick, 1000);
    }, 1000 - (now() % 1000));
  }
})();
