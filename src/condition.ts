/**
 * Works out what the sky is doing right now, for the hero icon, its caption
 * and the card's tint. Pure: everything it needs is passed in.
 *
 * Order of trust: the station's own rain gauge, then the weather entity, then
 * the station's light sensors compared with the height of the sun. It never
 * treats a low UV reading as night: UV is also 0 on a dark overcast noon.
 */
import { WEATHER_ICONS } from "./const";

export type Sky =
  | "clear-day"
  | "clear-night"
  | "partly-day"
  | "partly-night"
  | "cloudy"
  | "fog"
  | "rain"
  | "storm"
  | "snow"
  | "wind"
  | "day"
  | "night"
  | "alert"
  | "unknown";

export interface ConditionInput {
  raining: boolean;
  /** Rain rate in in/h. */
  rateInH?: number | null;
  /** State of the configured weather entity. */
  weather?: string | null;
  /** State of the sun entity (`above_horizon` / `below_horizon`). */
  sun?: string | null;
  /** Sun elevation in degrees. */
  elevation?: number | null;
  uv?: number | null;
  /** Solar irradiance in W/m². */
  irradiance?: number | null;
  /** Illuminance in lx. */
  illuminance?: number | null;
}

export interface Condition {
  /** Home Assistant condition slug, or null when the sky is not known. */
  condition: string | null;
  sky: Sky;
}

const WET = new Set(["rainy", "pouring", "lightning-rainy", "snowy", "snowy-rainy", "hail"]);

/** True at night, false by day, null when nothing says either way. */
export function isNight(i: Omit<ConditionInput, "raining">): boolean | null {
  if (i.sun === "above_horizon") return false;
  if (i.sun === "below_horizon") return true;
  if ((i.uv ?? 0) > 0 || (i.irradiance ?? 0) > 5 || (i.illuminance ?? 0) > 50) return false;
  if (i.irradiance != null || i.illuminance != null) return true;
  return null;
}

/** Daytime sky from measured sunlight as a share of a clear sky's. */
function skyFromLight(i: ConditionInput): string | null {
  // Near the horizon the expected light is too small to compare against.
  if (i.irradiance != null && i.elevation != null && i.elevation >= 10) {
    const clear = 1000 * Math.pow(Math.sin((i.elevation * Math.PI) / 180), 1.15);
    const share = i.irradiance / clear;
    return share >= 0.7 ? "sunny" : share >= 0.35 ? "partlycloudy" : "cloudy";
  }
  return (i.uv ?? 0) >= 6 ? "sunny" : null;
}

function skyOf(condition: string, night: boolean | null): Sky {
  switch (condition) {
    case "sunny": return "clear-day";
    case "clear-night": return "clear-night";
    case "partlycloudy": return night ? "partly-night" : "partly-day";
    case "cloudy": return "cloudy";
    case "fog": return "fog";
    case "windy":
    case "windy-variant": return "wind";
    case "lightning":
    case "lightning-rainy": return "storm";
    case "snowy":
    case "snowy-rainy": return "snow";
    case "exceptional": return "alert";
    default: return "rain";
  }
}

export function resolveCondition(i: ConditionInput): Condition {
  const night = isNight(i);
  const reported = i.weather && Object.prototype.hasOwnProperty.call(WEATHER_ICONS, i.weather) ? i.weather : null;
  let condition: string | null;
  if (i.raining) {
    // The gauge says it is wet; the weather entity may know what kind of wet.
    const kind = reported && WET.has(reported) ? reported : reported === "lightning" ? "lightning-rainy" : "rainy";
    condition = kind === "rainy" || kind === "pouring" ? ((i.rateInH ?? 0) >= 0.3 ? "pouring" : "rainy") : kind;
  } else {
    condition = reported || (night === false ? skyFromLight(i) : null);
  }
  // Weather services can lag behind sunrise and sunset.
  if (condition === "sunny" && night === true) condition = "clear-night";
  else if (condition === "clear-night" && night === false) condition = "sunny";

  if (condition) return { condition, sky: skyOf(condition, night) };
  return { condition: null, sky: night == null ? "unknown" : night ? "night" : "day" };
}
