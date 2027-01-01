/**
 * Whether the card has anything to show: a working station, a card that is not
 * connected to any sensor yet, or a station whose sensors are all offline.
 */
import { PREFIX_MAP } from "./const";
import { NON_SENSOR_KEYS } from "./health";
import { available } from "./helpers";
import type { HassEntity, HomeAssistant } from "./types";

export type StationState = "live" | "starting" | "setup" | "offline";

export interface StationStatus {
  state: StationState;
  /**
   * When `offline`: the moment the last sensor dropped out. Home Assistant
   * resets this on restart, so it is the latest time readings could have
   * stopped, not proof that the station worked until then.
   */
  since: number | null;
}

export function stationStatus(
  hass: HomeAssistant | undefined,
  entities: Record<string, string> | undefined,
): StationStatus {
  // Nothing is known before the first hass update; do not flash the setup help.
  if (!hass) return { state: "live", since: null };
  let found = false;
  const sensors: HassEntity[] = [];
  for (const [key, id] of Object.entries(entities || {})) {
    const st = id ? hass.states[id] : undefined;
    if (!st) continue;
    found = true;
    if (!NON_SENSOR_KEYS.has(key)) sensors.push(st);
  }
  if (!found) {
    const core = hass.config?.state;
    // Sensors can be missing simply because their integration has not loaded.
    return { state: core && core !== "RUNNING" ? "starting" : "setup", since: null };
  }
  if (!sensors.length || sensors.some((st) => available(st))) return { state: "live", since: null };
  const times = sensors
    .map((st) => new Date(st.last_changed || st.last_updated || "").getTime())
    .filter((n) => Number.isFinite(n));
  return { state: "offline", since: times.length ? Math.max(...times) : null };
}

export interface PrefixMatch {
  prefix: string;
  /** How many of the card's sensor slots this prefix would fill. */
  count: number;
}

const SUFFIX_KEYS = new Map(
  Object.entries(PREFIX_MAP)
    .filter(([, template]) => template.startsWith("sensor.{p}_"))
    .map(([key, template]) => [template.slice("sensor.{p}_".length), key]),
);
// The lazy prefix makes the longest suffix win: `gw_indoor_temperature` is `gw`, not `gw_indoor`.
const SENSOR_RE = new RegExp(`^sensor\\.(.+?)_(${[...SUFFIX_KEYS.keys()].join("|")})$`);
/** Slots only a weather station fills, so room thermometers are not suggested. */
const STATION_KEY = /^(wind_|rain_|max_gust|last_rain|uv$|irradiance|pressure)/;

/** Prefixes in Home Assistant that look like a weather station, best match first. */
export function suggestPrefixes(hass: HomeAssistant | undefined, limit = 3): PrefixMatch[] {
  const groups = new Map<string, { count: number; station: boolean }>();
  for (const id of Object.keys(hass?.states || {})) {
    const m = SENSOR_RE.exec(id);
    if (!m) continue;
    const g = groups.get(m[1]) || { count: 0, station: false };
    g.count += 1;
    g.station ||= STATION_KEY.test(SUFFIX_KEYS.get(m[2]) || "");
    groups.set(m[1], g);
  }
  return [...groups]
    .filter(([, g]) => g.station && g.count >= 3)
    .map(([prefix, g]) => ({ prefix, count: g.count }))
    .sort((a, b) => b.count - a.count || a.prefix.localeCompare(b.prefix))
    .slice(0, limit);
}
