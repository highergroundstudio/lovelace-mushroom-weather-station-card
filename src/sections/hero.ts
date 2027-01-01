import { batteryList, healthReport } from "../health";
import { esc, fmtNum, historyAreaSpark, iconColorVar } from "../helpers";
import { hasKey } from "../i18n";
import type { StationStatus } from "../status";
import type { HassEntity } from "../types";
import type { RenderCtx, View } from "../view";
import { weatherIcon } from "../weather-icon";
import { renderStatusPanel, sinceText } from "./status";

export interface HeroStatus {
  name: string;
  /** Relative time of the last reading; null hides the chip. */
  updated: string | null;
  stale: boolean;
  station: StationStatus;
  showUpdated: boolean;
}

const degrees = (n: number | null) => (n == null ? "—" : `${Math.round(n)}°`);

function statusChip(v: View, s: HeroStatus): string {
  const { t } = v;
  if (s.showUpdated && !s.updated && s.station.state === "offline") {
    return `<div class="status-chip off"><span class="status-dot" aria-hidden="true"></span>${esc(t("health.offline"))}</div>`;
  }
  if (!s.updated) return "";
  return `<div class="status-chip ${s.stale ? "warn" : ""}" role="status" title="${esc(s.stale ? t("status.stale_title") : t("status.updated_title"))}">
    <span class="status-dot" aria-hidden="true"></span>
    ${esc(s.stale ? t("status.stale", { when: s.updated }) : s.updated)}
  </div>`;
}

/** What it is like outside, in words. */
function caption(v: View, ctx: RenderCtx): string {
  const slug = ctx.sky.condition;
  const key = `condition.${slug}`;
  const words = slug && hasKey(key) ? v.t(key) : "";
  if (ctx.raining) {
    const rate = `${fmtNum(ctx.rr.value, 2)} ${v.unitStr("rain_rate", ctx.rate, ctx.rr.unit || "in/h")}`;
    return slug === "rainy" ? v.t("header.raining", { rate }) : `${words} · ${rate}`;
  }
  return words || v.t("header.live");
}

/** "Feels like 71°", "High 74°", "Low 51°": each one opens its own sensor. */
function detail(v: View, key: string, label: string, st: HassEntity | null, value: number | null, derived = false): string {
  if (!st && !v.config.show_empty) return "";
  const shown = derived ? v.t("derived.suffix", { label }) : label;
  return `<button class="hero-detail${derived ? " derived" : ""}" data-key="${key}" data-entity="${esc(st?.entity_id || "")}"${derived ? ` data-derived="1" title="${esc(v.t("derived.title"))}"` : ""} ${st ? "" : "disabled"} aria-label="${esc(`${shown}: ${degrees(value)}`)}">
    <span aria-hidden="true">${esc(label)} <b>${degrees(value)}</b></span>
  </button>`;
}

interface Glance {
  key: string;
  label: string;
  st: HassEntity | null;
  value: string;
  icon: string;
  color: string;
  show: boolean;
  derived?: boolean;
}

/** The four readings people check next, after the temperature. */
function glance(v: View, ctx: RenderCtx): string {
  const { t } = v;
  const pressureDigits = /inhg/i.test(v.conv(ctx.pressure, "inHg").unit) ? 2 : 0;
  const humidity: Glance = {
    key: "humidity", label: t("tile.humidity"), st: ctx.humidity, icon: "mdi:water-percent", color: v.color("humidity", ctx.h, "blue"), show: true,
    value: ctx.h == null ? "—" : `${Math.round(ctx.h)}${v.unitStr("humidity", ctx.humidity, "%")}`,
  };
  const dew: Glance = {
    key: "dew_point", label: t("tile.dew_point"), st: ctx.dew, icon: "mdi:thermometer-water", color: v.color("dew_point", ctx.d.raw, "blue", ctx.d.src), show: ctx.showConditions,
    value: ctx.d.value == null ? "—" : `${fmtNum(ctx.d.value, 1)}°`, derived: ctx.dewDerived,
  };
  const wind: Glance = {
    key: "wind_speed", label: `${t("section.wind")}${ctx.card ? ` · ${ctx.card}` : ""}`, st: ctx.wind, icon: "mdi:weather-windy", color: v.color("wind_speed", ctx.ws.raw, "teal", ctx.ws.src || "mph"), show: ctx.showWind,
    value: v.fmt("wind_speed", ctx.wind, (ctx.ws.value ?? 0) < 10 ? 1 : 0, "mph"),
  };
  const rain: Glance = {
    key: "rain_today", label: t("glance.rain_today"), st: ctx.today, icon: "mdi:weather-rainy", color: (v.conv(ctx.today).raw ?? 0) > 0 ? "cyan" : "grey", show: ctx.showRain,
    value: v.fmt("rain_today", ctx.today, 2, "in"),
  };
  const uv: Glance = {
    key: "uv", label: t("tile.uv"), st: ctx.uv, icon: "mdi:weather-sunny-alert", color: ctx.uvm.color, show: ctx.showSun,
    value: ctx.uvn == null ? "—" : fmtNum(ctx.uvn, 0),
  };
  const pressure: Glance = {
    key: "pressure", label: t("tile.pressure"), st: ctx.pressure, icon: "mdi:gauge", color: "teal", show: ctx.showMore,
    value: v.fmt("pressure", ctx.pressure, pressureDigits, "inHg"),
  };
  // Dew point has no section of its own, so the full card always keeps it here.
  const order = ctx.compact
    ? [humidity, wind, rain, ...((ctx.uvn ?? 0) >= 1 ? [uv, pressure] : [pressure, uv]), dew]
    : [humidity, dew, wind, rain, uv, pressure];
  const cells = order.filter((g) => g.show && (g.st || v.config.show_empty)).slice(0, 4);
  if (!cells.length) return "";
  return `<div class="glance" role="group" aria-label="${esc(t("chips.region"))}">${cells
    .map((g) => {
      const label = v.label(g.key, g.label);
      const shown = g.derived ? t("derived.suffix", { label }) : label;
      return `<button class="glance-item${g.derived ? " derived" : ""}" data-key="${g.key}" data-entity="${esc(g.st?.entity_id || "")}"${g.derived ? ` data-derived="1" title="${esc(t("derived.title"))}"` : ""} ${g.st ? "" : "disabled"} aria-label="${esc(`${shown}: ${g.value}`)}">
        <ha-icon icon="${g.icon}" style="color:${iconColorVar(g.color)}" aria-hidden="true"></ha-icon>
        <span class="glance-value" aria-hidden="true">${esc(g.value)}</span>
        <span class="glance-label" aria-hidden="true">${esc(label)}</span>
      </button>`;
    })
    .join("")}</div>`;
}

export function renderHero(v: View, ctx: RenderCtx, status: HeroStatus): string {
  const { t } = v;
  const header = `<div class="header">
      <h2 class="title">${esc(status.name)}</h2>
      ${statusChip(v, status)}
    </div>`;
  if (status.station.state !== "live") {
    const since = status.station.state === "offline" ? sinceText(v, status.station.since) : "";
    return `${header}
      ${since ? `<div class="subtitle">${esc(since)}</div>` : ""}
      ${renderStatusPanel(v, status.station)}`;
  }
  const [whole, tenth] = ctx.t.value == null ? ["—", ""] : (Math.round(ctx.t.value * 10) / 10 || 0).toFixed(1).split(".");
  const separator = fmtNum(0.5, 1).charAt(1);
  const unit = ctx.tempUnit || "°";
  const said = ctx.t.value == null ? "—" : `${fmtNum(ctx.t.value, 1)}${unit}`;
  const words = caption(v, ctx);
  const custom = v.config.labels?.temperature;
  const spark = v.config.show_history_sparklines === false ? "" : historyAreaSpark(v.history.temperature || []);
  return `<div class="hero">
    ${header}
    <button class="hero-now" data-key="temperature" data-entity="${esc(ctx.temp?.entity_id || "")}" aria-label="${esc(`${v.label("temperature", t("tile.temperature"))}: ${said}, ${words}`)}">
      <span class="hero-text" aria-hidden="true">
        ${custom ? `<span class="hero-label">${esc(custom)}</span>` : ""}
        <span class="hero-temp"><span class="hero-whole">${esc(whole.replace("-", "−"))}</span>${ctx.t.value == null ? "" : `<span class="hero-frac"><span class="hero-unit">${esc(unit)}</span><span class="hero-tenth">${esc(separator + tenth)}</span></span>`}</span>
        <span class="hero-caption">${esc(words)}</span>
      </span>
      ${weatherIcon(ctx.sky.sky)}
    </button>
    <div class="hero-details">
      ${detail(v, "feels_like", v.label("feels_like", t("tile.feels_like")), ctx.feels, ctx.f.value, ctx.feelsDerived)}
      ${detail(v, "temp_high", v.label("temp_high", t("tile.temp_high")), ctx.high, ctx.hi.value)}
      ${detail(v, "temp_low", v.label("temp_low", t("tile.temp_low")), ctx.low, ctx.lo.value)}
    </div>
    ${spark ? `<div class="hero-spark" style="color:${ctx.tColor === "grey" ? "var(--mws-accent)" : iconColorVar(ctx.tColor)}" aria-hidden="true">${spark}</div>` : ""}
    ${glance(v, ctx)}
  </div>`;
}

/**
 * Compact leaves Station health out, so it says in one line when something
 * needs attention: a low battery, or sensors that stopped reporting.
 */
export function renderCompactNotice(v: View, ctx: RenderCtx): string {
  const { t } = v;
  const notes: string[] = [];
  let entity = "";
  if (ctx.showHealth && v.hass) {
    const report = healthReport(v.hass, v.config.entities, {
      prefix: v.config.prefix,
      staleMinutes: Number.isFinite(Number(v.config.stale_minutes)) ? Number(v.config.stale_minutes) : 30,
      batteryEntities: batteryList(v.config.battery_entities),
      batteryThreshold: v.config.battery_warning_threshold,
    });
    const low = report.batteries.filter((b) => b.low);
    for (const b of low) notes.push(`${b.name}: ${b.level == null ? t("health.battery_low") : `${Math.round(b.level)}%`}`);
    const silent = [...report.offline, ...report.stale];
    if (silent.length) notes.push(t(report.freshnessKnown ? "health.reporting" : "health.online", { ok: report.ok, total: report.total }));
    entity = low[0]?.entityId || silent[0]?.entityId || "";
  }
  if (!notes.length && ctx.showBattery && ctx.batt?.low) {
    notes.push(v.label("battery", t("battery.low")));
    entity = ctx.battery?.entity_id || "";
  }
  if (!notes.length) return "";
  return `<button class="compact-notice" data-key="health" data-entity="${esc(entity)}">
    <ha-icon icon="mdi:alert-circle-outline" aria-hidden="true"></ha-icon>
    <span>${esc(notes.join(" · "))}</span>
  </button>`;
}
