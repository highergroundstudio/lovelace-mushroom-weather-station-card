// @vitest-environment happy-dom
import { beforeAll, describe, expect, it } from "vitest";
import type { HassEntity } from "./types";

type Card = HTMLElement & {
  setConfig(c: Record<string, unknown>): void;
  hass: unknown;
  getCardSize(): number;
  getGridOptions(): { columns: number; rows: unknown; min_columns?: number };
};

const now = new Date().toISOString();
const sensor = (entity_id: string, state: string): HassEntity =>
  ({ entity_id, state, last_updated: now, last_changed: now, attributes: {} }) as unknown as HassEntity;

function make(config: Record<string, unknown>, ids: string[]): Card {
  const el = document.createElement("mushroom-weather-station-card") as Card;
  el.setConfig({ prefix: "ws", show_records: false, show_comfort: false, show_hourly_forecast: false, ...config });
  el.hass = { states: Object.fromEntries(ids.map((id) => [id, sensor(id, "1")])), language: "en" };
  return el;
}

describe("card sizing", () => {
  beforeAll(async () => {
    await import("./card");
  });

  it("lets the section grid follow the content height in every layout", () => {
    for (const layout of ["full", "compact", "chips"]) {
      expect(make({ layout }, ["sensor.ws_temperature"]).getGridOptions().rows).toBe("auto");
    }
  });

  it("estimates a taller card when more sections have data, before layout", () => {
    const few = make({}, ["sensor.ws_temperature"]).getCardSize();
    const many = make({}, ["sensor.ws_temperature", "sensor.ws_wind_speed", "sensor.ws_daily_rain"]).getCardSize();
    expect(many).toBeGreaterThan(few);
  });

  it("reports the measured height once laid out", () => {
    const el = make({}, ["sensor.ws_temperature"]);
    const card = el.shadowRoot!.querySelector("ha-card")!;
    Object.defineProperty(card, "offsetHeight", { value: 3145 });
    expect(el.getCardSize()).toBe(63);
  });
});
