// @vitest-environment happy-dom
import { beforeAll, describe, expect, it } from "vitest";
import { stationStatus, suggestPrefixes } from "./status";
import type { CardConfig, HassEntity, HomeAssistant } from "./types";

const at = (min: number) => new Date(Date.now() - min * 60_000).toISOString();
function hass(states: Record<string, string>, extra: Partial<HomeAssistant> = {}, changedMin = 2): HomeAssistant {
  const list = Object.entries(states).map(([id, state]): [string, HassEntity] => [
    id,
    { entity_id: id, state, last_changed: at(changedMin), last_updated: at(changedMin), attributes: {} },
  ]);
  return { states: Object.fromEntries(list), callService: () => {}, ...extra };
}
const station = (prefix: string, state: string) =>
  Object.fromEntries(
    ["temperature", "humidity", "wind_speed", "wind_gust", "daily_rain", "relative_pressure"].map((s) => [`sensor.${prefix}_${s}`, state]),
  );
const mapped = { temperature: "sensor.ws_temperature", humidity: "sensor.ws_humidity", battery: "binary_sensor.ws_battery" };

describe("stationStatus", () => {
  it("tells setup, starting, offline and live apart", () => {
    expect(stationStatus(undefined, mapped).state).toBe("live");
    expect(stationStatus(hass({}), mapped).state).toBe("setup");
    expect(stationStatus(hass({}, { config: { state: "STARTING" } }), mapped).state).toBe("starting");
    expect(stationStatus(hass({ "sensor.ws_temperature": "70", "sensor.ws_humidity": "unavailable" }), mapped).state).toBe("live");
    // A battery entity that still reports does not make the station live.
    expect(stationStatus(hass({ "sensor.ws_temperature": "unavailable", "sensor.ws_humidity": "unknown", "binary_sensor.ws_battery": "off" }), mapped).state).toBe("offline");
  });

  it("dates an outage from the last sensor to drop out", () => {
    const h = hass({ "sensor.ws_temperature": "unavailable", "sensor.ws_humidity": "unavailable" });
    h.states["sensor.ws_humidity"].last_changed = at(90);
    expect(stationStatus(h, mapped).since).toBe(new Date(h.states["sensor.ws_temperature"].last_changed!).getTime());
  });
});

describe("suggestPrefixes", () => {
  it("finds stations, not rooms, and keeps indoor sensors with their station", () => {
    const h = hass({
      ...station("backyard", "1"),
      "sensor.backyard_indoor_temperature": "70",
      "sensor.kitchen_temperature": "70",
      "sensor.kitchen_humidity": "40",
      "sensor.kitchen_co2": "600",
    });
    expect(suggestPrefixes(h)).toEqual([{ prefix: "backyard", count: 7 }]);
  });
});

describe("card without readings", () => {
  type Card = HTMLElement & { setConfig(c: CardConfig): void; hass: HomeAssistant };
  beforeAll(async () => {
    await import("./card");
  });
  const mount = (config: CardConfig, h: HomeAssistant) => {
    const el = document.createElement("mushroom-weather-station-card") as Card;
    el.setConfig(config);
    el.hass = h;
    return el;
  };
  const text = (el: Card) => el.shadowRoot!.querySelector("ha-card")!.textContent!.replace(/\s+/g, " ");

  it("explains setup and names a station it found, then goes live", () => {
    const el = mount({ prefix: "ws" }, hass({}));
    expect(text(el)).toContain("No sensors start with sensor.ws_.");
    expect(el.shadowRoot!.querySelector(".hero")).toBeNull();
    expect(el.shadowRoot!.querySelector(".status-chip")).toBeNull();
    el.hass = hass(station("backyard", "60"));
    expect(text(el)).toContain("Set Entity prefix to backyard.");
    el.hass = hass(station("ws", "60"));
    expect(el.shadowRoot!.querySelector(".notice")).toBeNull();
    expect(el.shadowRoot!.querySelector(".hero-whole")!.textContent).toBe("60");
  });

  it("starts a new card on the station it finds", () => {
    const ctor = customElements.get("mushroom-weather-station-card") as unknown as { getStubConfig(h?: HomeAssistant): CardConfig };
    expect(ctor.getStubConfig(hass(station("backyard", "60"))).prefix).toBe("backyard");
    expect(ctor.getStubConfig().prefix).toBe("ws");
  });

  it("shows one calm offline notice with the sensor list collapsed", () => {
    const h = hass({ ...station("ws", "unavailable"), "binary_sensor.ws_battery": "unavailable" });
    const el = mount({ prefix: "ws" }, h);
    const root = el.shadowRoot!;
    expect(root.querySelector(".status-chip")!.textContent).toContain("Offline");
    expect(text(el)).not.toMatch(/Live station|minutes ago|battery OK/);
    expect(root.querySelectorAll(".notice.offline")).toHaveLength(1);
    expect(root.querySelector(".health-row.bad")).toBeNull();
    const details = root.querySelector("details")!;
    expect(details.hasAttribute("open")).toBe(false);
    // A list the user opened stays open when sensors update.
    details.setAttribute("open", "");
    h.states["sensor.ws_humidity"] = { ...h.states["sensor.ws_humidity"], state: "unknown" };
    el.hass = { ...h };
    expect(root.querySelector("details")!.hasAttribute("open")).toBe(true);
  });

  it("does not date the card by an unavailable thermometer", () => {
    const h = hass({ ...station("ws", "10"), "sensor.ws_temperature": "unavailable" }, {}, 5);
    h.states["sensor.ws_temperature"].last_updated = at(0);
    expect(mount({ prefix: "ws" }, h).shadowRoot!.querySelector(".status-chip")!.textContent).toContain("5 minutes ago");
  });

  it("keeps the chips layout to one line", () => {
    expect(text(mount({ prefix: "ws", layout: "chips" }, hass({})))).toContain("Set prefix (e.g. ws)");
    expect(text(mount({ prefix: "ws", layout: "chips" }, hass(station("ws", "unavailable"))))).toContain("No readings since");
  });

  it("uses the status panel instead of the redesigned hero in compact layout", () => {
    for (const states of [{}, station("ws", "unavailable")]) {
      const el = mount({ prefix: "ws", layout: "compact" }, hass(states));
      expect(el.shadowRoot!.querySelector(".notice")).not.toBeNull();
      expect(el.shadowRoot!.querySelector(".hero")).toBeNull();
      expect(el.shadowRoot!.querySelector(".compact-notice")).toBeNull();
    }
  });
});
