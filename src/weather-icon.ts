/**
 * The hero's layered weather artwork. Colors come from classes in styles.ts so
 * the icon follows the Home Assistant theme.
 */
import type { Sky } from "./condition";

const RAYS = [0, 45, 90, 135, 180, 225, 270, 315]
  .map((a) => `<path d="M32 6.5v6" transform="rotate(${a} 32 32)"/>`)
  .join("");
const SUN = `<g class="wi-rays">${RAYS}</g><circle class="wi-sun" cx="32" cy="32" r="13"/>`;
const MOON = `<path class="wi-moon" d="M50 38.5A20 20 0 1 1 27.5 13 16 16 0 0 0 50 38.5z"/>`;
const CLOUD = `<path class="wi-cloud" d="M18.5 49a10.5 10.5 0 0 1-1.3-20.9 15 15 0 0 1 28.6-2.9A12 12 0 0 1 46.5 49z"/>`;
const BACK_CLOUD = `<g transform="translate(20 -1) scale(.68)"><path class="wi-cloud-back" d="M18.5 49a10.5 10.5 0 0 1-1.3-20.9 15 15 0 0 1 28.6-2.9A12 12 0 0 1 46.5 49z"/></g>`;
const at = (x: number, y: number, s: number, body: string) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const raised = (body: string) => at(0, -8, 1, body);
const DROPS = `<g class="wi-drop"><path d="M22 47l-3 8"/><path d="M33 47l-3 8"/><path d="M44 47l-3 8"/></g>`;
const FLAKES = `<g class="wi-flake"><circle cx="21" cy="49" r="2.2"/><circle cx="32" cy="54" r="2.2"/><circle cx="43" cy="49" r="2.2"/></g>`;
const BOLT = `<path class="wi-bolt" d="M35 36l-9 13h6.5l-2.5 10 10-14h-6.5z"/>`;
const FOG = `<g class="wi-line"><path d="M14 48h36"/><path d="M20 55h24"/></g>`;
const WIND = `<g class="wi-line wi-wind"><path d="M8 26h31a6.5 6.5 0 1 0-6.5-6.5"/><path d="M8 35h42a6.5 6.5 0 1 1-6.5 6.5"/><path d="M8 44h20a5.5 5.5 0 1 1-5.5 5.5"/></g>`;
const THERMOMETER = `<path class="wi-line" fill="none" d="M37 37V14a5 5 0 0 0-10 0v23a10 10 0 1 0 10 0z"/><circle class="wi-sun" cx="32" cy="45" r="5"/>`;
const ALERT = `<circle class="wi-line" fill="none" cx="32" cy="32" r="21"/><path class="wi-line" d="M32 21v13"/><path class="wi-line" d="M32 42v.1"/>`;

const PARTLY_DAY = at(17, -3, 0.72, SUN) + CLOUD;
const PARTLY_NIGHT = at(27, -7, 0.74, MOON) + CLOUD;

const ART: Record<Sky, string> = {
  "clear-day": SUN,
  "clear-night": MOON,
  "partly-day": PARTLY_DAY,
  "partly-night": PARTLY_NIGHT,
  day: PARTLY_DAY,
  night: MOON,
  cloudy: BACK_CLOUD + CLOUD,
  fog: raised(CLOUD) + FOG,
  rain: raised(CLOUD) + DROPS,
  storm: raised(CLOUD) + BOLT,
  snow: raised(CLOUD) + FLAKES,
  wind: WIND,
  alert: ALERT,
  unknown: THERMOMETER,
};

export function weatherIcon(sky: Sky): string {
  return `<svg class="hero-art" data-morph-key="art-${sky}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ART[sky]}</svg>`;
}
