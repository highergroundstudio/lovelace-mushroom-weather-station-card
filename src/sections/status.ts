import { esc } from "../helpers";
import { suggestPrefixes, type StationStatus } from "../status";
import type { View } from "../view";

/** Escape a translated sentence, then put styled values into its placeholders. */
function rich(text: string, values: Record<string, { tag: "code" | "b"; text: string }>): string {
  return esc(text).replace(/\{(\w+)\}/g, (match, name: string) => {
    const v = values[name];
    return v ? `<${v.tag}>${esc(v.text)}</${v.tag}>` : match;
  });
}
const code = (text: string) => ({ tag: "code" as const, text });
const bold = (text: string) => ({ tag: "b" as const, text });

/** When readings stopped, as a date and time (a restart makes "x minutes ago" misleading). */
export function sinceText(v: View, since: number | null): string {
  if (since == null) return "";
  const opts: Intl.DateTimeFormatOptions = { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" };
  return v.t("offline.since", { when: new Date(since).toLocaleString(v.locale, opts) });
}

function setupReason(v: View): string {
  const prefix = (v.config.prefix || "").trim().replace(/^sensor\./, "").replace(/_+$/, "");
  if (prefix) return rich(v.t("setup.none_prefix"), { prefix: code(`sensor.${prefix}_`) });
  const picked = Object.values(v.config.entities || {}).some(Boolean);
  return esc(v.t(picked ? "setup.none_picked" : "setup.none"));
}

function panel(icon: string, cls: string, title: string, body: string): string {
  return `<div class="notice ${cls}" data-morph-key="notice-${cls}">
    <div class="notice-head">
      <span class="notice-icon"><ha-icon icon="${icon}" aria-hidden="true"></ha-icon></span>
      <div role="status"><div class="notice-title">${esc(title)}</div>${body}</div>
    </div>`;
}

function renderSetup(v: View): string {
  const { t } = v;
  const found = suggestPrefixes(v.hass);
  const field = bold(t("editor.prefix"));
  const prefixStep = found.length
    ? rich(t("setup.step_found"), { field, prefix: code(found[0].prefix) })
    : rich(t("setup.step_prefix"), { field, entity: code("sensor.ws_temperature"), example: code("ws") });
  const foundHtml = found.length
    ? `<div class="notice-sub">${esc(t("setup.found"))}</div>
      <ul class="notice-found">${found
        .map((f) => `<li><code>${esc(f.prefix)}</code><span>${esc(t("setup.matches", { n: f.count }))}</span></li>`)
        .join("")}</ul>`
    : "";
  return `${panel("mdi:weather-partly-cloudy", "setup", t("setup.title"), `<p>${setupReason(v)}</p>`)}
    ${foundHtml}
    <ol class="notice-steps">
      <li><span>${esc(t("setup.step_edit"))}</span></li>
      <li><span>${prefixStep}</span></li>
      <li><span>${rich(t("setup.step_pick"), { tab: bold(t("editor.tab_entities")) })}</span></li>
    </ol>
  </div>`;
}

/** The panel that replaces the hero when there are no readings to show. */
export function renderStatusPanel(v: View, status: StationStatus): string {
  const { t } = v;
  if (status.state === "setup") return renderSetup(v);
  if (status.state === "starting") {
    return `${panel("mdi:home-assistant", "starting", t("starting.title"), `<p>${esc(t("starting.body"))}</p>`)}</div>`;
  }
  return `${panel("mdi:cloud-off-outline", "offline", t("offline.title"), `<p>${esc(t("offline.body"))}</p>`)}</div>`;
}

/** One-line version for the chips layout. */
export function renderStatusChip(v: View, status: StationStatus): string {
  const { t } = v;
  const [icon, text] =
    status.state === "setup"
      ? ["mdi:cog-outline", rich(t("hint.setup"), {
        prefix: code("prefix"),
        example: code(suggestPrefixes(v.hass, 1)[0]?.prefix || "ws"),
      })]
      : status.state === "starting"
        ? ["mdi:home-assistant", esc(t("starting.title"))]
        : ["mdi:cloud-off-outline", esc(sinceText(v, status.since) || t("offline.title"))];
  return `<div class="chips-notice" role="status"><ha-icon icon="${icon}" aria-hidden="true"></ha-icon><span>${text}</span></div>`;
}
