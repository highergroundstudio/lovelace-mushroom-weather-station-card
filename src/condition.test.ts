import { describe, expect, it } from "vitest";
import { isNight, resolveCondition } from "./condition";

const sky = (i: Partial<Parameters<typeof resolveCondition>[0]>) => resolveCondition({ raining: false, ...i }).sky;

describe("resolveCondition", () => {
  it("never shows a moon on a dark overcast noon", () => {
    expect(sky({ uv: 0, sun: "above_horizon", elevation: 50, irradiance: 60 })).toBe("cloudy");
    expect(sky({ uv: 0, sun: "above_horizon" })).toBe("day");
    expect(sky({ uv: 0, weather: "cloudy", sun: "above_horizon" })).toBe("cloudy");
    // UV alone cannot tell night from heavy cloud.
    expect(sky({ uv: 0 })).toBe("unknown");
  });

  it("prefers the weather entity and ignores unusable states", () => {
    expect(sky({ uv: 8, weather: "fog", sun: "above_horizon" })).toBe("fog");
    expect(sky({ uv: 8, weather: "unavailable", sun: "above_horizon" })).toBe("clear-day");
  });

  it("lets the station's gauge overrule a dry report", () => {
    expect(resolveCondition({ raining: true, rateInH: 0.1, weather: "sunny" }).condition).toBe("rainy");
    expect(resolveCondition({ raining: true, rateInH: 0.5, weather: "rainy" }).condition).toBe("pouring");
    expect(resolveCondition({ raining: true, rateInH: 0.1, weather: "snowy" }).condition).toBe("snowy");
    expect(resolveCondition({ raining: true, weather: "lightning" }).condition).toBe("lightning-rainy");
  });

  it("matches clear and partly cloudy skies to day or night", () => {
    expect(sky({ weather: "sunny", sun: "below_horizon" })).toBe("clear-night");
    expect(sky({ weather: "clear-night", sun: "above_horizon" })).toBe("clear-day");
    expect(sky({ weather: "partlycloudy", sun: "below_horizon" })).toBe("partly-night");
  });

  it("reads the sky from sunlight when there is no weather entity", () => {
    const noon = { sun: "above_horizon", elevation: 60 };
    expect(sky({ ...noon, irradiance: 800 })).toBe("clear-day");
    expect(sky({ ...noon, irradiance: 420 })).toBe("partly-day");
    // Too close to the horizon to judge.
    expect(sky({ sun: "above_horizon", elevation: 3, irradiance: 10 })).toBe("day");
  });

  it("falls back to light sensors without a sun entity", () => {
    expect(isNight({ illuminance: 0 })).toBe(true);
    expect(isNight({ uv: 1 })).toBe(false);
    expect(isNight({})).toBeNull();
  });
});
