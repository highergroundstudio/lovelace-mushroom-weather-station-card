// @vitest-environment happy-dom
import { beforeAll, describe, expect, it } from "vitest";

const sensor = (id: string, state: string, unit: string) => ({
  entity_id: id,
  state,
  last_updated: new Date().toISOString(),
  last_changed: new Date().toISOString(),
  attributes: { unit_of_measurement: unit },
});

function mount(config: Record<string, unknown> = {}): ShadowRoot {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const el = document.createElement("mushroom-weather-station-card") as any;
  document.body.appendChild(el);
  el.setConfig({ type: "custom:mushroom-weather-station-card", prefix: "ws", ...config });
  el.hass = {
    language: "en",
    locale: { language: "en", number_format: "language" },
    states: {
      "sensor.ws_temperature": sensor("sensor.ws_temperature", "70", "°F"),
      "sensor.ws_wind_speed": sensor("sensor.ws_wind_speed", "5", "mph"),
      "sensor.ws_wind_gust": sensor("sensor.ws_wind_gust", "10", "mph"),
    },
  };
  return el.shadowRoot;
}

const gust = (root: ShadowRoot) =>
  root.querySelector('.tile[data-key="wind_gust"] .tile-value')?.textContent;
const skin = (root: ShadowRoot, sel: string) =>
  root.querySelector(sel)?.className.match(/skin-\w+/)?.[0];

describe("card", () => {
  beforeAll(async () => {
    await import("./card");
  });

  it("shows the gust unit, converted and overridden like the other wind tiles", () => {
    expect(gust(mount())).toBe("10 mph");
    expect(gust(mount({ unit_system: "metric" }))).toMatch(/^16(\.1)? km\/h$/);
    expect(gust(mount({ units: { wind_gust: "kn" } }))).toBe("10 kn");
  });

  it("gives the graph dialog the same seasonal skin as the card", () => {
    const root = mount();
    expect(skin(root, "ha-card")).toBeTruthy();
    expect(skin(root, "dialog")).toBe(skin(root, "ha-card"));
    expect(skin(mount({ seasonal_skins: false }), "dialog")).toBeUndefined();
  });

  it("keeps compact to current weather unless sections are asked for", () => {
    const sections = (root: ShadowRoot) => [...root.querySelectorAll<HTMLElement>(".section")].map((s) => s.dataset.section);
    expect(mount({ layout: "compact" }).querySelector(".hero-whole")?.textContent).toBe("70");
    expect(sections(mount({ layout: "compact" }))).toEqual([]);
    expect(sections(mount({ layout: "compact", compact_sections: ["wind"] }))).toEqual(["wind"]);
    expect(sections(mount())).toContain("wind");
  });
});
