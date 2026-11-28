/*
 * Leasing KM Card for Home Assistant
 * Shows whether your leasing mileage is on plan, within tolerance or above it.
 * https://github.com/RainerZufall00/LeasingKM
 */
(() => {
  const CARD_VERSION = "1.0.1";
  const CARD_TYPE = "leasing-km-card";
  const EDITOR_TYPE = "leasing-km-card-editor";

  const DEFAULTS = {
    name: "",
    icon: "mdi:car",
    km_per_year: 0,
    start_km: 0,
    tolerance: 0,
    price_extra_km: 0,
    price_less_km: 0,
    default_view: "overview",
  };

  // ---------------------------------------------------------------- i18n
  const I18N = {
    de: {
      title: "Leasing",
      tab_overview: "Übersicht",
      tab_months: "Monate",
      st_ok: "Im Plan",
      st_warn: "In Toleranz",
      st_bad: "Über Toleranz",
      st_ended: "Vertrag beendet",
      deviation: "Abweichung vom Soll",
      target_today: "Soll heute {km}",
      of_km: "der km",
      lg_time: "Laufzeit {p}",
      lg_km: "Kilometer {p}",
      budget: "Restbudget",
      per_month: "Pro Monat ab jetzt",
      time_left: "Restlaufzeit",
      months_unit: "Mon.",
      forecast: "Hochrechnung bis {date}: {km} ({delta})",
      result: "Ergebnis zum {date}: {km} ({delta})",
      over_tol: "{km} über der Toleranz",
      under_tol: "{km} unter der Toleranz",
      cost: "× {price} = {cost} Nachzahlung",
      refund: "× {price} = {cost} Erstattung",
      within: "Innerhalb der Toleranz, keine Abrechnung.",
      prices: "Toleranz {tol} · Mehrkilometer {extra} · Minderkilometer {less}",
      state: "Stand",
      this_month: "Diesen Monat",
      month_of: "Monat {i} von {n}",
      year: "Jahr {n}",
      lg_ok: "unter Soll",
      lg_warn: "in Monatstoleranz (bis +{p})",
      lg_bad: "über Monatstoleranz",
      lg_future: "kommt noch",
      lg_est: "geschätzt",
      detail: "{km} gefahren · Soll {soll} · {delta}",
      overall: "Gesamtstand am Monatsende {delta}",
      overall_now: "Gesamtstand heute {delta}",
      so_far: "bisher",
      most: "Meiste km: {month} mit {km}",
      hint: "Wähle einen Monat für Details.",
      no_stats: "Für diese Entität gibt es keine Langzeitstatistik. Die Monatswerte sind geschätzt.",
      partial_stats: "Vor dem {date} gibt es keine Daten. Diese Monate sind geschätzt.",
      need_config: "Bitte Leasingbeginn, Leasingende und Fahrleistung pro Jahr angeben.",
      bad_dates: "Das Leasingende muss nach dem Leasingbeginn liegen.",
      not_found: "Entität nicht gefunden: {entity}",
      unavailable: "Der Kilometerstand ist gerade nicht verfügbar.",
      not_started: "Der Vertrag beginnt am {date}.",
      // editor
      e_entity: "Kilometerstand-Entität",
      e_name: "Name",
      e_icon: "Symbol",
      e_start_date: "Leasingbeginn",
      e_end_date: "Leasingende",
      e_km_per_year: "Fahrleistung pro Jahr",
      e_start_km: "Kilometerstand bei Übernahme",
      e_tolerance: "Toleranz",
      e_price_extra_km: "Preis pro Mehrkilometer",
      e_price_less_km: "Preis pro Minderkilometer",
      e_default_view: "Startansicht",
      e_month_tolerance_percent: "Monatstoleranz",
      h_month_tolerance: "Für die Farben der Monatsansicht. Vorausgefüllt mit Toleranz ÷ Gesamtkilometer des Vertrags ({p}). Feld leeren, um wieder automatisch zu rechnen.",
      h_tolerance: "Kilometer, die laut Vertrag über oder unter dem Soll nicht abgerechnet werden.",
      h_price: "Laut Vertrag, z. B. 0,08. Leer lassen, wenn nicht bekannt.",
    },
    en: {
      title: "Leasing",
      tab_overview: "Overview",
      tab_months: "Months",
      st_ok: "On plan",
      st_warn: "Within tolerance",
      st_bad: "Above tolerance",
      st_ended: "Contract ended",
      deviation: "Deviation from target",
      target_today: "Target today {km}",
      of_km: "of km",
      lg_time: "Term {p}",
      lg_km: "Mileage {p}",
      budget: "Remaining",
      per_month: "Per month from now",
      time_left: "Time left",
      months_unit: "mo.",
      forecast: "Forecast for {date}: {km} ({delta})",
      result: "Result on {date}: {km} ({delta})",
      over_tol: "{km} above tolerance",
      under_tol: "{km} below tolerance",
      cost: "× {price} = {cost} to pay",
      refund: "× {price} = {cost} refund",
      within: "Within tolerance, nothing to settle.",
      prices: "Tolerance {tol} · Excess {extra} · Unused {less}",
      state: "Status",
      this_month: "This month",
      month_of: "Month {i} of {n}",
      year: "Year {n}",
      lg_ok: "at or below target",
      lg_warn: "within monthly tolerance (up to +{p})",
      lg_bad: "above monthly tolerance",
      lg_future: "upcoming",
      lg_est: "estimated",
      detail: "{km} driven · target {soll} · {delta}",
      overall: "Overall at month end {delta}",
      overall_now: "Overall today {delta}",
      so_far: "so far",
      most: "Most driven: {month} with {km}",
      hint: "Select a month for details.",
      no_stats: "This entity has no long-term statistics. Monthly values are estimated.",
      partial_stats: "No data before {date}. Those months are estimated.",
      need_config: "Please set lease start, lease end and mileage per year.",
      bad_dates: "The lease end must be after the lease start.",
      not_found: "Entity not found: {entity}",
      unavailable: "The odometer is currently unavailable.",
      not_started: "The contract starts on {date}.",
      e_entity: "Odometer entity",
      e_name: "Name",
      e_icon: "Icon",
      e_start_date: "Lease start",
      e_end_date: "Lease end",
      e_km_per_year: "Mileage per year",
      e_start_km: "Odometer at handover",
      e_tolerance: "Tolerance",
      e_price_extra_km: "Price per excess km",
      e_price_less_km: "Price per unused km",
      e_default_view: "Start view",
      e_month_tolerance_percent: "Monthly tolerance",
      h_month_tolerance: "Used for the colours in the months view. Prefilled with tolerance ÷ total contract mileage ({p}). Clear the field to calculate it automatically again.",
      h_tolerance: "Kilometres above or below target that the contract does not charge or refund.",
      h_price: "From your contract, e.g. 0.08. Leave empty if unknown.",
    },
  };

  const langOf = (hass) => {
    const l = (hass && ((hass.locale && hass.locale.language) || hass.language)) || navigator.language || "en";
    return String(l).toLowerCase().startsWith("de") ? "de" : "en";
  };
  const localeOf = (hass) =>
    (hass && ((hass.locale && hass.locale.language) || hass.language)) || navigator.language || "en";

  const translator = (lang) => (key, vars) => {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (vars) for (const k of Object.keys(vars)) s = s.split("{" + k + "}").join(vars[k]);
    return s;
  };

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------------------------------------------------------------- dates
  const parseDate = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || ""));
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  };
  // Same day-of-month n months later, clamped to the month's last day.
  const addMonths = (d, n) => {
    const y = d.getFullYear(), mo = d.getMonth() + n, day = d.getDate();
    const last = new Date(y, mo + 1, 0).getDate();
    return new Date(y, mo, Math.min(day, last));
  };
  // Fractional number of lease months between start and t.
  const monthPos = (start, t) => {
    if (t <= start) return 0;
    let i = 0;
    while (i < 1200 && addMonths(start, i + 1) <= t) i++;
    const a = addMonths(start, i), b = addMonths(start, i + 1);
    return i + (t - a) / (b - a);
  };

  // ---------------------------------------------------------------- model
  const statusOf = (delta, tol) => (delta <= 0 ? "ok" : delta <= tol ? "warn" : "bad");
  // A single month is judged against its own target: at/below, within the monthly tolerance, above.
  const monthStatusOf = (km, target, pct) =>
    km <= target ? "ok" : km <= target * (1 + pct / 100) ? "warn" : "bad";
  // Contract length in (fractional) months; null if the dates are missing or invalid.
  const contractMonthsOf = (start, end) => {
    if (!start || !end) return null;
    const endExcl = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
    if (endExcl <= start) return null;
    let full = 0;
    while (full < 1200 && addMonths(start, full + 1) <= endExcl) full++;
    const fa = addMonths(start, full), fb = addMonths(start, full + 1);
    return full + (endExcl - fa) / (fb - fa);
  };
  // Total mileage allowed over the whole contract.
  const contractKmOf = (cfg) => {
    const months = contractMonthsOf(parseDate(cfg && cfg.start_date), parseDate(cfg && cfg.end_date));
    const kmYear = Number(cfg && cfg.km_per_year) || 0;
    return months && kmYear > 0 ? (kmYear / 12) * months : 0;
  };
  // Default monthly tolerance: the contract tolerance as a share of the contract's total mileage.
  const autoMonthTolerance = (cfg) => {
    const total = contractKmOf(cfg);
    const tol = Math.max(0, Number(cfg && cfg.tolerance) || 0);
    return total > 0 ? Math.round((tol / total) * 10000) / 100 : 0;
  };
  const monthToleranceOf = (cfg) => {
    const v = cfg.month_tolerance_percent;
    return v != null && v !== "" && Number.isFinite(Number(v)) ? Math.max(0, Number(v)) : autoMonthTolerance(cfg);
  };

  /**
   * Builds an odometer lookup from daily statistics.
   * points: [{t: Date (end of period), v: number}] ascending.
   */
  function makeOdometer(start, startKm, points, now, current) {
    const pts = points.filter((p) => p.t > start && p.t <= now && Number.isFinite(p.v));
    pts.push({ t: now, v: current });
    const first = pts[0];
    const gapDays = (first.t - start) / 864e5;
    const at = (t) => {
      if (t <= start) return { v: startKm, est: false };
      if (t >= now) return { v: current, est: false };
      if (t < first.t) {
        const f = (t - start) / (first.t - start);
        return { v: startKm + (first.v - startKm) * f, est: gapDays > 2 };
      }
      let lo = 0, hi = pts.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (pts[mid].t <= t) lo = mid; else hi = mid - 1;
      }
      return { v: pts[lo].v, est: false };
    };
    return { at, dataFrom: gapDays > 2 ? first.t : null, hasStats: points.length > 0 };
  }

  function computeModel(cfg, current, points, now) {
    const start = parseDate(cfg.start_date);
    const end = parseDate(cfg.end_date);
    const kmYear = Number(cfg.km_per_year) || 0;
    if (!start || !end || kmYear <= 0) return { error: "need_config" };
    const endExcl = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
    if (endExcl <= start) return { error: "bad_dates" };

    const startKm = Number(cfg.start_km) || 0;
    const tol = Math.max(0, Number(cfg.tolerance) || 0);
    const pExtra = Math.max(0, Number(cfg.price_extra_km) || 0);
    const pLess = Math.max(0, Number(cfg.price_less_km) || 0);
    const monthTolPct = monthToleranceOf(cfg);

    const contractMonths = contractMonthsOf(start, end);
    const tiles = Math.max(1, Math.ceil(contractMonths - 1e-9));
    const perMonth = kmYear / 12;
    const allowed = perMonth * contractMonths;

    if (now <= start) return { notStarted: true, start, end };

    const ended = now >= endExcl;
    const refNow = ended ? endExcl : now;
    const nowPos = Math.min(monthPos(start, refNow), contractMonths);
    const odo = makeOdometer(start, startKm, points, refNow, ended ? lastValueBefore(points, endExcl, current) : current);

    const months = [];
    for (let i = 0; i < tiles; i++) {
      const ms = addMonths(start, i);
      const me = i === tiles - 1 ? endExcl : addMonths(start, i + 1);
      if (ms >= refNow) { months.push({ i, ms, future: true }); continue; }
      const partial = me > refNow;
      const a = odo.at(ms), b = odo.at(partial ? refNow : me);
      const posEnd = partial ? nowPos : Math.min(i + 1, contractMonths);
      const cum = b.v - startKm;
      const delta = cum - perMonth * posEnd;
      const km = b.v - a.v;
      const mTarget = perMonth * (posEnd - i);
      months.push({
        i, ms, partial, km,
        target: mTarget,
        mDelta: km - mTarget,
        mSt: monthStatusOf(km, mTarget, monthTolPct),
        delta,
        st: statusOf(delta, tol),
        est: a.est || b.est,
      });
    }

    const odoNow = odo.at(refNow).v;
    const driven = odoNow - startKm;
    const target = perMonth * nowPos;
    const delta = driven - target;
    const forecast = ended ? driven : nowPos > 0 ? (driven / nowPos) * contractMonths : 0;
    const fDelta = forecast - allowed;

    let settle = { kind: "none", km: 0, money: 0 };
    if (fDelta - tol > 0) settle = { kind: "extra", km: fDelta - tol, money: (fDelta - tol) * pExtra };
    else if (-fDelta - tol > 0) settle = { kind: "less", km: -fDelta - tol, money: (-fDelta - tol) * pLess };

    const monthsLeft = Math.max(0, contractMonths - nowPos);
    const remaining = allowed - driven;
    const curIdx = months.findIndex((m) => m.partial);
    return {
      start, end, ended, now: refNow, startKm, tol, pExtra, pLess,
      contractMonths, perMonth, allowed, nowPos,
      odoNow, driven, target, delta, st: statusOf(delta, tol),
      forecast, fDelta, fSt: statusOf(fDelta, tol), settle,
      monthsLeft, remaining,
      monthTolPct,
      perMonthNow: monthsLeft > 0 ? Math.max(0, remaining) / monthsLeft : 0,
      timePct: nowPos / contractMonths,
      kmPct: allowed > 0 ? driven / allowed : 0,
      months,
      curIdx: curIdx >= 0 ? curIdx : months.filter((m) => !m.future).length - 1,
      dataFrom: odo.dataFrom,
      hasStats: odo.hasStats,
    };
  }

  function lastValueBefore(points, t, fallback) {
    let v = fallback;
    for (const p of points) if (p.t <= t && Number.isFinite(p.v)) v = p.v;
    return v;
  }

  // ---------------------------------------------------------------- styles
  const STYLE = `
    :host {
      --lk-ok: var(--success-color, #43a047);
      --lk-warn: var(--warning-color, #ffa600);
      --lk-bad: var(--error-color, #db4437);
      --lk-fg: var(--primary-text-color, #212121);
      --lk-muted: var(--secondary-text-color, #727272);
      --lk-line: var(--divider-color, rgba(127,127,127,.25));
      --lk-track: rgba(127,127,127,.18);
      --lk-future: rgba(127,127,127,.22);
      --lk-ok-soft: color-mix(in srgb, var(--lk-ok) 16%, transparent);
      --lk-warn-soft: color-mix(in srgb, var(--lk-warn) 18%, transparent);
      --lk-bad-soft: color-mix(in srgb, var(--lk-bad) 16%, transparent);
      display: block;
    }
    ha-card { height: 100%; box-sizing: border-box; }
    .wrap { padding: 16px; display: flex; flex-direction: column; gap: 14px; color: var(--lk-fg); }
    .num { font-variant-numeric: tabular-nums; }
    .muted { color: var(--lk-muted); }
    .head { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
    .title { display: flex; align-items: center; gap: 8px; font-size: 1.15rem; cursor: pointer; min-width: 0; }
    .title ha-icon { color: var(--state-icon-color, var(--lk-muted)); --mdc-icon-size: 22px; }
    .chip { font-size: 12px; font-weight: 500; padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
    .chip.ok { background: var(--lk-ok-soft); color: var(--lk-ok); }
    .chip.warn { background: var(--lk-warn-soft); color: var(--lk-warn); }
    .chip.bad { background: var(--lk-bad-soft); color: var(--lk-bad); }
    .chip.ended { background: var(--lk-track); color: var(--lk-muted); }
    .seg { display: grid; grid-template-columns: 1fr 1fr; background: var(--lk-track); border-radius: 8px; padding: 3px; gap: 3px; }
    .seg button { font: inherit; font-size: 13px; border: 0; border-radius: 6px; padding: 5px 8px; background: transparent; color: var(--lk-muted); cursor: pointer; }
    .seg button[aria-selected="true"] { background: var(--card-background-color, #fff); color: var(--lk-fg); font-weight: 500; box-shadow: 0 1px 2px rgba(0,0,0,.15); }
    .seg button:focus-visible, .m:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 1px; }
    .top { display: flex; gap: 18px; align-items: center; }
    .top svg { flex: none; }
    .big { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .big .val { font-size: 2rem; font-weight: 500; line-height: 1.1; }
    .legend { display: flex; gap: 6px 14px; flex-wrap: wrap; font-size: 12px; color: var(--lk-muted); }
    .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 5px; vertical-align: -1px; }
    .kv { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .kv div { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .kv small { color: var(--lk-muted); font-size: 11px; text-transform: uppercase; letter-spacing: .04em; }
    .kv strong { font-size: 1.05rem; font-weight: 500; }
    .note { font-size: 13px; border-radius: 8px; padding: 9px 11px; background: var(--lk-track); display: flex; flex-direction: column; gap: 3px; }
    .note.extra { background: var(--lk-bad-soft); }
    .note.less { background: var(--lk-ok-soft); }
    .note .prices { font-size: 11.5px; color: var(--lk-muted); }
    .grid { display: flex; flex-direction: column; gap: 6px; }
    .mrow { display: grid; grid-template-columns: 48px minmax(0, 1fr); gap: 8px; align-items: center; }
    .mrow > span { font-size: 11px; color: var(--lk-muted); }
    .months { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 4px; }
    .m { aspect-ratio: 1; border-radius: 5px; border: 0; padding: 0; display: grid; place-items: center; font: inherit; font-size: 10px; font-weight: 500; color: #fff; cursor: pointer; }
    .m.ok { background-color: var(--lk-ok); }
    .m.warn { background-color: var(--lk-warn); color: rgba(0,0,0,.72); }
    .m.bad { background-color: var(--lk-bad); }
    .m.future { background-color: var(--lk-future); color: var(--lk-muted); cursor: default; }
    .m.est { background-image: repeating-linear-gradient(45deg, rgba(255,255,255,.38) 0 3px, transparent 3px 6px); }
    .m.sel { outline: 2px solid var(--lk-fg); outline-offset: 1px; }
    .detail { font-size: 13px; display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; border-radius: 8px; padding: 8px 10px; background: var(--lk-track); }
    .detail .overall { flex-basis: 100%; font-size: 12px; }
    .dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; flex: none; }
    .dot.ok { background: var(--lk-ok); } .dot.warn { background: var(--lk-warn); } .dot.bad { background: var(--lk-bad); }
    .foot { font-size: 12px; color: var(--lk-muted); border-top: 1px solid var(--lk-line); padding-top: 10px; display: flex; flex-direction: column; gap: 2px; }
    .msg { color: var(--lk-muted); }
    .warn-text { color: var(--lk-warn); font-size: 12px; }
    .c-ok { color: var(--lk-ok); } .c-warn { color: var(--lk-warn); } .c-bad { color: var(--lk-bad); }
  `;

  // ---------------------------------------------------------------- card
  class LeasingKmCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._points = [];
      this._statsKey = null;
      this._view = "overview";
      this._selected = null;
      this.shadowRoot.addEventListener("click", (e) => this._onClick(e));
    }

    static getConfigElement() {
      return document.createElement(EDITOR_TYPE);
    }

    static getStubConfig(hass) {
      const states = (hass && hass.states) || {};
      const ids = Object.keys(states).filter((id) => id.startsWith("sensor."));
      const entity =
        ids.find((id) => /odometer|mileage|kilometer|km_stand|kilometerstand/i.test(id)) ||
        ids.find((id) => /^(km|mi)$/i.test((states[id].attributes || {}).unit_of_measurement || "")) ||
        "";
      const d = new Date();
      const s = new Date(d.getFullYear() - 1, d.getMonth(), 1);
      const e = new Date(s.getFullYear() + 3, s.getMonth(), 0);
      const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
      return {
        entity,
        start_date: iso(s),
        end_date: iso(e),
        km_per_year: 15000,
        start_km: 0,
        tolerance: 2500,
        price_extra_km: 0,
        price_less_km: 0,
      };
    }

    setConfig(config) {
      if (!config || !config.entity) throw new Error("entity is required / Entität fehlt");
      const prevView = this._config && this._config.default_view;
      this._config = { ...DEFAULTS, ...config };
      if (!this._config.icon) this._config.icon = DEFAULTS.icon;
      if (prevView !== this._config.default_view || !this._viewTouched) {
        this._view = this._config.default_view === "months" ? "months" : "overview";
      }
      this._statsKey = null;
      this._render();
      this._maybeFetch();
    }

    set hass(hass) {
      const prev = this._hass;
      this._hass = hass;
      const so = this._config && hass.states[this._config.entity];
      if (!prev || so !== this._lastState || langOf(prev) !== langOf(hass)) {
        this._lastState = so;
        this._render();
      }
      this._maybeFetch();
    }

    getCardSize() {
      return this._view === "months" ? 7 : 6;
    }

    getGridOptions() {
      return { columns: 12, min_columns: 6, min_rows: 5 };
    }

    // Fetch daily long-term statistics, at most once per hour per config.
    async _maybeFetch() {
      if (!this._hass || !this._config || this._fetching) return;
      const start = parseDate(this._config.start_date);
      if (!start) return;
      const key = `${this._config.entity}|${this._config.start_date}|${this._config.end_date}|${Math.floor(Date.now() / 36e5)}`;
      if (key === this._statsKey) return;
      this._statsKey = key;
      this._fetching = true;
      try {
        const from = new Date(start.getTime() - 2 * 864e5);
        const res = await this._hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: from.toISOString(),
          end_time: new Date().toISOString(),
          statistic_ids: [this._config.entity],
          period: "day",
          types: ["state", "max", "mean"],
        });
        const rows = (res && res[this._config.entity]) || [];
        this._points = rows
          .map((r) => {
            const v = r.state != null ? r.state : r.max != null ? r.max : r.mean;
            const t = r.end != null ? new Date(r.end) : new Date(new Date(r.start).getTime() + 864e5);
            return { t, v: Number(v) };
          })
          .filter((p) => Number.isFinite(p.v) && !isNaN(p.t))
          .sort((a, b) => a.t - b.t);
      } catch (err) {
        console.warn("leasing-km-card: statistics unavailable", err);
        this._points = [];
      } finally {
        this._fetching = false;
      }
      this._render();
    }

    _onClick(e) {
      const tab = e.target.closest("[data-view]");
      if (tab) {
        this._view = tab.dataset.view;
        this._viewTouched = true;
        this._render();
        return;
      }
      const tile = e.target.closest("[data-month]");
      if (tile) {
        this._selected = Number(tile.dataset.month);
        this._render();
        return;
      }
      if (e.target.closest("[data-more-info]")) {
        this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId: this._config.entity }, bubbles: true, composed: true }));
      }
    }

    _render() {
      if (!this._config || !this._hass) return;
      const hass = this._hass;
      const lang = langOf(hass);
      const t = translator(lang);
      const locale = localeOf(hass);
      const cfg = this._config;
      const so = hass.states[cfg.entity];
      const unit = (so && so.attributes && so.attributes.unit_of_measurement) || "km";
      const nf = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
      const currency = (hass.config && hass.config.currency) || "EUR";
      const money = new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 });
      const priceFmt = new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: 2, maximumFractionDigits: 3 });
      const df = new Intl.DateTimeFormat(locale, { day: "2-digit", month: "2-digit", year: "numeric" });
      const f = {
        km: (n) => `${nf.format(Math.round(n))} ${unit}`,
        skm: (n) => {
          const r = Math.round(n);
          return `${r > 0 ? "+" : r < 0 ? "−" : "±"}${nf.format(Math.abs(r))} ${unit}`;
        },
        pctExact: (p) => {
          const s = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(p);
          return lang === "de" ? `${s} %` : `${s}%`;
        },
        pct: (p) => (lang === "de" ? `${Math.round(p * 100)} %` : `${Math.round(p * 100)}%`),
        date: (d) => df.format(d),
        money: (n) => money.format(n),
        price: (n) => `${priceFmt.format(n)}/${unit}`,
        monthShort: (d) => new Intl.DateTimeFormat(locale, { month: "short", year: "numeric" }).format(d),
        monthNarrow: (d) => new Intl.DateTimeFormat(locale, { month: "narrow" }).format(d),
      };

      const title = esc(cfg.name || t("title"));
      const icon = esc(cfg.icon || DEFAULTS.icon);
      const titleHtml = `<div class="title" data-more-info><ha-icon icon="${icon}"></ha-icon><span>${title}</span></div>`;

      let body;
      if (!so) {
        body = `<div class="head">${titleHtml}</div><div class="msg">${esc(t("not_found", { entity: cfg.entity }))}</div>`;
      } else {
        const current = Number(so.state);
        if (!Number.isFinite(current)) {
          body = `<div class="head">${titleHtml}</div><div class="msg">${t("unavailable")}</div>`;
        } else {
          const m = computeModel(cfg, current, this._points, new Date());
          if (m.error) body = `<div class="head">${titleHtml}</div><div class="msg">${t(m.error)}</div>`;
          else if (m.notStarted) body = `<div class="head">${titleHtml}</div><div class="msg">${t("not_started", { date: f.date(m.start) })}</div>`;
          else {
            const chip = m.ended
              ? `<span class="chip ended">${t("st_ended")}</span>`
              : `<span class="chip ${m.st}">${t("st_" + m.st)}</span>`;
            const tabs = `<div class="seg" role="tablist">
                <button role="tab" data-view="overview" aria-selected="${this._view === "overview"}">${t("tab_overview")}</button>
                <button role="tab" data-view="months" aria-selected="${this._view === "months"}">${t("tab_months")}</button>
              </div>`;
            body = `<div class="head">${titleHtml}${chip}</div>${tabs}` +
              (this._view === "months" ? this._monthsHtml(m, t, f) : this._overviewHtml(m, t, f));
          }
        }
      }
      this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card><div class="wrap">${body}</div></ha-card>`;
    }

    _overviewHtml(m, t, f) {
      const ring = (r, pct, color, w) => {
        const c = 2 * Math.PI * r;
        const len = c * Math.max(0, Math.min(pct, 1));
        return `<circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--lk-track)" stroke-width="${w}"/>` +
          (len > 0.5 ? `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${len.toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 60 60)"/>` : "");
      };
      const stColor = `var(--lk-${m.st})`;
      const svg = `<svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="${t("lg_time", { p: f.pct(m.timePct) })}, ${t("lg_km", { p: f.pct(m.kmPct) })}">
          ${ring(52, m.timePct, "var(--lk-muted)", 8)}${ring(38, m.kmPct, stColor, 10)}
          <text x="60" y="60" text-anchor="middle" font-size="20" font-weight="500" fill="var(--lk-fg)">${Math.round(m.kmPct * 100)}%</text>
          <text x="60" y="76" text-anchor="middle" font-size="10" fill="var(--lk-muted)">${t("of_km")}</text>
        </svg>`;

      const fLine = t(m.ended ? "result" : "forecast", {
        date: f.date(m.end),
        km: `<b class="num">${f.km(m.startKm + m.forecast)}</b>`,
        delta: `<span class="num">${f.skm(m.fDelta)}</span>`,
      });
      let sLine;
      const s = m.settle;
      if (s.kind === "extra") {
        sLine = `<b class="num c-bad">${t("over_tol", { km: f.km(s.km) })}</b>` +
          (m.pExtra > 0 ? ` <span class="num">${t("cost", { price: f.price(m.pExtra), cost: `<b>${f.money(s.money)}</b>` })}</span>` : "");
      } else if (s.kind === "less") {
        sLine = `<b class="num c-ok">${t("under_tol", { km: f.km(s.km) })}</b>` +
          (m.pLess > 0 ? ` <span class="num">${t("refund", { price: f.price(m.pLess), cost: `<b>${f.money(s.money)}</b>` })}</span>` : "");
      } else {
        sLine = t("within");
      }
      const prices = t("prices", {
        tol: f.km(m.tol),
        extra: m.pExtra > 0 ? f.price(m.pExtra) : "–",
        less: m.pLess > 0 ? f.price(m.pLess) : "–",
      });

      return `
        <div class="top">
          ${svg}
          <div class="big">
            <span class="muted">${t("deviation")}</span>
            <span class="val num" style="color:${stColor}">${f.skm(m.delta)}</span>
            <span class="muted num" data-more-info>${f.km(m.odoNow)} · ${t("target_today", { km: f.km(m.startKm + m.target) })}</span>
          </div>
        </div>
        <div class="legend">
          <span><i style="background:var(--lk-muted)"></i>${t("lg_time", { p: f.pct(m.timePct) })}</span>
          <span><i style="background:${stColor}"></i>${t("lg_km", { p: f.pct(m.kmPct) })}</span>
        </div>
        <div class="kv">
          <div><small>${t("budget")}</small><strong class="num${m.remaining < 0 ? " c-bad" : ""}">${f.km(m.remaining)}</strong></div>
          <div><small>${t("per_month")}</small><strong class="num">${f.km(m.perMonthNow)}</strong></div>
          <div><small>${t("time_left")}</small><strong class="num">${Math.round(m.monthsLeft)} ${t("months_unit")}</strong></div>
        </div>
        <div class="note ${s.kind}">
          <span>${fLine}</span>
          <span>${sLine}</span>
          <span class="prices num">${prices}</span>
        </div>`;
    }

    _monthsHtml(m, t, f) {
      const past = m.months.filter((x) => !x.future);
      const sel = this._selected != null && m.months[this._selected] && !m.months[this._selected].future
        ? this._selected : m.curIdx;
      const cur = m.months[m.curIdx];
      let rows = "";
      for (let y = 0; y * 12 < m.months.length; y++) {
        let tiles = "";
        for (const mo of m.months.slice(y * 12, y * 12 + 12)) {
          const label = esc(f.monthNarrow(mo.ms));
          const full = esc(f.monthShort(mo.ms));
          if (mo.future) {
            tiles += `<div class="m future" title="${full}">${label}</div>`;
          } else {
            const cls = `m ${mo.mSt}${mo.est ? " est" : ""}${mo.i === sel ? " sel" : ""}`;
            const tip = `${full}: ${esc(f.km(mo.km))} (${esc(f.skm(mo.mDelta))})`;
            tiles += `<button class="${cls}" data-month="${mo.i}" title="${tip}" aria-label="${tip}">${label}</button>`;
          }
        }
        rows += `<div class="mrow"><span>${t("year", { n: y + 1 })}</span><div class="months">${tiles}</div></div>`;
      }

      const s = m.months[sel];
      const detail = s ? `<div class="detail">
          <span class="dot ${s.mSt}"></span>
          <b>${esc(f.monthShort(s.ms))}${s.partial ? ` (${t("so_far")})` : ""}</b>
          <span class="num">${t("detail", { km: f.km(s.km), soll: f.km(s.target), delta: `<b class="c-${s.mSt}">${f.skm(s.mDelta)}</b>` })}${s.est ? ` · ${t("lg_est")}` : ""}</span>
          <span class="num muted overall">${t(s.partial ? "overall_now" : "overall", { delta: `<b class="c-${s.st}">${f.skm(s.delta)}</b>` })}</span>
        </div>` : "";

      const complete = past.filter((x) => !x.partial && !x.est);
      const best = complete.length ? complete.reduce((a, b) => (b.km > a.km ? b : a)) : null;
      const anyEst = past.some((x) => x.est);
      let dataNote = "";
      if (!m.hasStats) dataNote = `<span class="warn-text">${t("no_stats")}</span>`;
      else if (anyEst && m.dataFrom) dataNote = `<span class="warn-text">${t("partial_stats", { date: f.date(m.dataFrom) })}</span>`;

      return `
        <div class="kv">
          <div><small>${t("state")}</small><strong class="num c-${m.st}">${f.skm(m.delta)}</strong></div>
          <div><small>${t("this_month")}</small><strong class="num">${cur ? f.km(cur.km) : "–"}</strong></div>
          <div><small>${t("month_of", { i: Math.min(m.curIdx + 1, m.months.length), n: m.months.length })}</small><strong class="num" data-more-info>${f.km(m.odoNow)}</strong></div>
        </div>
        <div class="grid">${rows}</div>
        <div class="legend">
          <span><i style="background:var(--lk-ok)"></i>${t("lg_ok")}</span>
          <span><i style="background:var(--lk-warn)"></i>${t("lg_warn", { p: f.pctExact(m.monthTolPct) })}</span>
          <span><i style="background:var(--lk-bad)"></i>${t("lg_bad")}</span>
          <span><i style="background:var(--lk-future)"></i>${t("lg_future")}</span>
          ${anyEst ? `<span><i style="background:var(--lk-muted);background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.45) 0 2px,transparent 2px 4px)"></i>${t("lg_est")}</span>` : ""}
        </div>
        ${detail}
        <div class="foot">
          ${best ? `<span class="num">${t("most", { month: esc(f.monthShort(best.ms)), km: f.km(best.km) })}</span>` : ""}
          <span>${t("hint")}</span>
          ${dataNote}
        </div>`;
    }
  }

  // ---------------------------------------------------------------- editor
  class LeasingKmCardEditor extends HTMLElement {
    setConfig(config) {
      this._config = config;
      this._render();
    }

    set hass(hass) {
      this._hass = hass;
      this._render();
    }

    _schema(t) {
      const km = { number: { min: 0, step: 1, mode: "box", unit_of_measurement: "km" } };
      const price = { number: { min: 0, step: 0.001, mode: "box", unit_of_measurement: "€/km" } };
      return [
        { name: "entity", required: true, selector: { entity: { domain: ["sensor", "input_number", "number"] } } },
        { type: "grid", name: "", schema: [
          { name: "name", selector: { text: {} } },
          { name: "icon", selector: { icon: {} } },
        ] },
        { type: "grid", name: "", schema: [
          { name: "start_date", required: true, selector: { date: {} } },
          { name: "end_date", required: true, selector: { date: {} } },
        ] },
        { type: "grid", name: "", schema: [
          { name: "km_per_year", required: true, selector: { number: { min: 0, step: 500, mode: "box", unit_of_measurement: "km" } } },
          { name: "start_km", selector: km },
        ] },
        { type: "grid", name: "", schema: [
          { name: "tolerance", selector: km },
          { name: "month_tolerance_percent", selector: { number: { min: 0, max: 100, step: 0.5, mode: "box", unit_of_measurement: "%" } } },
        ] },
        { type: "grid", name: "", schema: [
          { name: "price_extra_km", selector: price },
          { name: "price_less_km", selector: price },
        ] },
        { name: "default_view", selector: { select: { mode: "dropdown", options: [
          { value: "overview", label: t("tab_overview") },
          { value: "months", label: t("tab_months") },
        ] } } },
      ];
    }

    _render() {
      if (!this._hass || !this._config) return;
      const t = translator(langOf(this._hass));
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => {
          const config = { ...e.detail.value };
          for (const k of Object.keys(config)) if (config[k] === "" || config[k] == null) delete config[k];
          // The prefilled monthly tolerance stays automatic until the user actually changes it.
          const prev = this._config || {};
          if (prev.month_tolerance_percent == null && config.month_tolerance_percent === autoMonthTolerance(prev)) {
            delete config.month_tolerance_percent;
          }
          this._config = config;
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      this._form.hass = this._hass;
      const data = { ...this._config };
      if (data.month_tolerance_percent == null) data.month_tolerance_percent = autoMonthTolerance(this._config);
      this._form.data = data;
      this._form.schema = this._schema(t);
      this._form.computeLabel = (s) => t("e_" + s.name);
      const autoPct = autoMonthTolerance(this._config);
      this._form.computeHelper = (s) =>
        s.name === "tolerance" ? t("h_tolerance")
          : s.name === "month_tolerance_percent"
            ? t("h_month_tolerance", { p: `${new Intl.NumberFormat(localeOf(this._hass), { maximumFractionDigits: 2 }).format(autoPct)} %` })
          : s.name.startsWith("price_") ? t("h_price") : undefined;
    }
  }

  if (!customElements.get(CARD_TYPE)) customElements.define(CARD_TYPE, LeasingKmCard);
  if (!customElements.get(EDITOR_TYPE)) customElements.define(EDITOR_TYPE, LeasingKmCardEditor);

  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === CARD_TYPE)) {
    window.customCards.push({
      type: CARD_TYPE,
      name: "Leasing KM Card",
      description: "Leasing-Kilometer im Blick: Soll, Toleranz und Monatsverlauf.",
      preview: true,
      documentationURL: "https://github.com/RainerZufall00/LeasingKM",
    });
  }

  // Exposed for tests and the dev page.
  window.__leasingKmCard = { computeModel, addMonths, monthPos, version: CARD_VERSION };

  console.info(`%c LEASING-KM-CARD %c ${CARD_VERSION} `, "color:#fff;background:#03a9f4;font-weight:700", "color:#03a9f4;background:#fff");
})();
