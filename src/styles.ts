export const CARD_STYLES = `
  :host {
    display: block;
    /* Layout follows the card's own width, not the browser's. */
    container-type: inline-size;
    /* Fills a fixed-height slot; resolves to auto when the height is free. */
    height: 100%;
    --mws-radius: var(--ha-card-border-radius, 14px);
    --mws-radius-sm: calc(var(--mws-radius) - 4px);
    --mws-gap: 8px;
    --mws-pad: 14px;
    --mws-primary: var(--primary-color, #03a9f4);
    --mws-accent: var(--accent-color, var(--primary-color, #03a9f4));
    /* Rain keeps its own colors so seasonal skins cannot recolor it. */
    --mws-rain: var(--blue-color, #2196f3);
    --mws-rain-light: var(--cyan-color, #00bcd4);
    --mws-surface: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
    --mws-surface-strong: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    --mws-border: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    --mws-chip-bg: color-mix(in srgb, var(--mws-primary) 10%, var(--ha-card-background, var(--card-background-color)));
  }
  /* Browsers give buttons their own system font; use the theme's instead. */
  button { font-family: inherit; }
  ha-card {
    display: block;
    padding: var(--mws-pad) var(--mws-pad) 10px;
    background: var(--ha-card-background, var(--card-background-color));
    box-sizing: border-box;
    height: 100%;
    /* Scroll inside a fixed row count instead of covering the next card. */
    overflow: hidden auto;
    border-radius: var(--mws-radius);
  }
  ha-card.compact {
    padding: 10px 10px 8px;
    --mws-gap: 6px;
    --mws-pad: 10px;
  }
  ha-card.chips-layout {
    padding: 10px 12px;
  }
  ha-card.stale {
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--warning-color, #ff9800) 70%, transparent);
  }

  .alerts {
    display: grid;
    gap: 6px;
    margin: 0 0 10px;
  }
  .alert {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 8px 10px;
    border-radius: var(--mws-radius-sm);
    border: 1px solid transparent;
    font-size: 12.5px;
    line-height: 1.35;
    cursor: pointer;
    text-align: left;
    width: 100%;
    color: inherit;
    background: var(--mws-surface);
  }
  .alert.sev-red {
    background: color-mix(in srgb, var(--error-color, #f44336) 14%, transparent);
    border-color: color-mix(in srgb, var(--error-color, #f44336) 40%, transparent);
  }
  .alert.sev-orange {
    background: color-mix(in srgb, var(--orange-color, #ff9800) 14%, transparent);
    border-color: color-mix(in srgb, var(--orange-color, #ff9800) 40%, transparent);
  }
  .alert.sev-amber {
    background: color-mix(in srgb, var(--warning-color, #ffc107) 14%, transparent);
    border-color: color-mix(in srgb, var(--warning-color, #ffc107) 40%, transparent);
  }
  .alert.sev-blue {
    background: color-mix(in srgb, var(--info-color, var(--blue-color, #2196f3)) 14%, transparent);
    border-color: color-mix(in srgb, var(--blue-color, #2196f3) 35%, transparent);
  }
  .alert-title { font-weight: 700; }
  .alert-desc {
    color: var(--secondary-text-color);
    margin-top: 2px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    padding: 2px 2px 10px;
  }
  ha-card.compact .header { padding: 0 0 6px; }
  .header-main { min-width: 0; flex: 1; }
  .title {
    overflow-wrap: anywhere;
    font-weight: 650;
    font-size: 15px;
    letter-spacing: 0.01em;
    color: var(--primary-text-color);
    line-height: 1.25;
  }
  ha-card.compact .title { font-size: 13.5px; }
  .subtitle {
    font-size: 12.5px;
    color: var(--secondary-text-color);
    margin-top: 3px;
    line-height: 1.35;
  }
  .status-chip {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
    padding: 5px 9px;
    border-radius: 999px;
    background: var(--mws-surface);
    color: var(--secondary-text-color);
    border: 1px solid var(--mws-border);
    white-space: nowrap;
  }
  .status-chip.warn {
    color: var(--warning-color, #ff9800);
    border-color: color-mix(in srgb, var(--warning-color, #ff9800) 35%, transparent);
    background: color-mix(in srgb, var(--warning-color, #ff9800) 12%, transparent);
  }
  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--success-color, #4caf50);
  }
  .status-chip.off .status-dot { background: var(--disabled-text-color, #9e9e9e); }
  .status-chip.warn .status-dot { background: var(--warning-color, #ff9800); }

  .hero {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    border: 0;
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--mws-primary) 14%, transparent),
      var(--mws-surface-strong) 55%,
      transparent
    );
    color: inherit;
    text-align: left;
    padding: 12px 12px 14px;
    margin: 0 0 6px;
    border-radius: var(--mws-radius);
    cursor: pointer;
    transition: background 140ms ease;
  }
  .hero:hover { background: var(--mws-surface-strong); }
  ha-card.compact .hero { padding: 8px 10px 10px; gap: 10px; margin-bottom: 4px; }
  .hero-icon { --mdc-icon-size: 38px; }
  ha-card.compact .hero-icon { --mdc-icon-size: 28px; }
  .hero-text { flex: 1; min-width: 0; }
  .hero-primary {
    font-size: 34px;
    font-weight: 650;
    letter-spacing: -0.03em;
    line-height: 1;
  }
  ha-card.compact .hero-primary { font-size: 26px; }
  .hero-secondary {
    font-size: 12.5px;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }
  .hero-spark {
    color: var(--mws-accent);
    opacity: 0.9;
  }

  /* --- Setup help and offline notice ------------------------------------ */
  .notice {
    padding: 14px;
    margin: 0 0 6px;
    border-radius: var(--mws-radius);
    border: 1px solid var(--mws-border);
    background: var(--mws-surface);
    font-size: 13px;
    line-height: 1.45;
  }
  .notice.setup {
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--mws-primary) 14%, transparent),
      var(--mws-surface) 60%
    );
  }
  .notice-head { display: flex; align-items: flex-start; gap: 12px; }
  .notice-icon {
    flex-shrink: 0;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--mws-surface-strong);
    color: var(--secondary-text-color);
  }
  .notice.setup .notice-icon {
    background: color-mix(in srgb, var(--mws-primary) 18%, transparent);
    color: var(--mws-primary);
  }
  .notice-title { font-size: 15px; font-weight: 650; line-height: 1.3; }
  .notice p { margin: 3px 0 0; color: var(--secondary-text-color); }
  .notice code, .chips-notice code {
    font-family: var(--code-font-family, ui-monospace, monospace);
    font-size: 0.93em;
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--mws-surface-strong);
    color: var(--primary-text-color);
    overflow-wrap: anywhere;
  }
  .notice-sub { margin: 14px 0 6px; font-size: 12px; font-weight: 650; color: var(--secondary-text-color); }
  .notice-found { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  .notice-found li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 7px 10px;
    border-radius: var(--mws-radius-sm);
    border: 1px solid color-mix(in srgb, var(--mws-primary) 30%, transparent);
  }
  .notice-found li span { color: var(--secondary-text-color); font-size: 12px; }
  .notice-steps { margin: 14px 0 0; padding: 0; list-style: none; counter-reset: step; display: grid; gap: 8px; }
  .notice-steps li { display: flex; gap: 10px; counter-increment: step; }
  .notice-steps li::before {
    content: counter(step);
    flex-shrink: 0;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    font-size: 11px;
    font-weight: 700;
    line-height: 20px;
    text-align: center;
    background: var(--mws-surface-strong);
  }
  .chips-notice { display: flex; align-items: center; gap: 8px; font-size: 12.5px; line-height: 1.4; color: var(--secondary-text-color); }
  .chips-notice ha-icon { --mdc-icon-size: 18px; flex-shrink: 0; }

  .section {
    margin-top: 4px;
    padding-top: 8px;
  }
  .section + .section {
    border-top: 1px solid var(--mws-border);
    margin-top: 10px;
    padding-top: 10px;
  }
  .section-label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 0 4px 8px;
    color: var(--secondary-text-color);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--mws-gap);
  }
  ha-card.compact .grid { gap: 5px; }
  .wind-row {
    display: grid;
    grid-template-columns: 108px 1fr;
    gap: 10px;
    align-items: center;
  }
  .wind-row.with-rose {
    grid-template-columns: 96px 96px 1fr;
  }
  .wind-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }

  .compass, .wind-rose {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    color: var(--primary-text-color);
    padding: 6px;
    border-radius: var(--mws-radius);
    background: var(--mws-surface);
    border: 1px solid var(--mws-border);
  }
  .compass-svg, .wind-rose-svg { width: 88px; height: 88px; max-width: 100%; }
  ha-card.compact .compass-svg,
  ha-card.compact .wind-rose-svg { width: 68px; height: 68px; }
  .compass-svg.muted { opacity: 0.45; }
  .compass-label, .wind-rose-label {
    font-size: 11.5px;
    font-weight: 600;
    color: var(--secondary-text-color);
    margin-top: 2px;
    text-align: center;
  }
  .wind-rose { color: var(--mws-primary); }

  .spark {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    height: 58px;
    padding: 6px 8px 2px;
    margin-bottom: 8px;
    border-radius: var(--mws-radius-sm);
    background: var(--mws-surface);
    border: 1px solid var(--mws-border);
  }
  .bar-col {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    flex: 1;
    height: 100%;
  }
  .bar {
    width: 100%;
    max-width: 26px;
    border-radius: 5px 5px 2px 2px;
    background: var(--disabled-text-color);
    opacity: 0.28;
  }
  .bar.on {
    background: linear-gradient(180deg, var(--mws-rain-light), color-mix(in srgb, var(--mws-rain-light) 60%, var(--mws-rain)));
    opacity: 1;
  }
  .bar-lab {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: var(--secondary-text-color);
    margin-top: 4px;
  }

  .rain-goal {
    display: grid;
    gap: 6px;
    padding: 10px 12px;
    margin-bottom: 8px;
    border-radius: var(--mws-radius-sm);
    background: var(--mws-surface);
    border: 1px solid var(--mws-border);
  }
  .rain-goal-top {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    font-weight: 600;
  }
  .rain-goal-track {
    height: 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    overflow: hidden;
  }
  .rain-goal-fill {
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--mws-rain-light), var(--mws-rain));
    transition: width 200ms ease;
  }
  .rain-goal-meta {
    font-size: 11.5px;
    color: var(--secondary-text-color);
  }

  .forecast {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    /* Scroll instead of widening the card to fit every hour. */
    contain: inline-size;
    padding: 2px 0 4px;
    scrollbar-width: thin;
  }
  .forecast.hourly { margin-bottom: 8px; }
  .fday, .fhour {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 68px;
    text-align: center;
    background: var(--mws-surface);
    border: 1px solid var(--mws-border);
    border-radius: var(--mws-radius-sm);
    padding: 10px 6px 8px;
    cursor: pointer;
    transition: background 140ms ease, border-color 140ms ease;
  }
  .fhour { min-width: 56px; padding: 8px 4px; }
  .fday:hover, .fhour:hover {
    background: var(--mws-surface-strong);
    border-color: color-mix(in srgb, var(--mws-primary) 35%, transparent);
  }
  .fday-name, .fhour-name {
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .fday ha-icon, .fhour ha-icon { --mdc-icon-size: 22px; margin: 6px 0; }
  .fhour ha-icon { --mdc-icon-size: 18px; margin: 4px 0; }
  .fday-temp, .fhour-temp { font-size: 12.5px; font-weight: 650; }
  .fday-pop, .fhour-pop {
    font-size: 11px;
    font-weight: 600;
    color: var(--cyan-color, #00bcd4);
    margin-top: 3px;
  }

  .tile {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    border: 1px solid var(--mws-border);
    background: var(--mws-surface);
    border-radius: var(--mws-radius-sm);
    padding: 11px 6px 9px;
    color: inherit;
    cursor: pointer;
    min-width: 0;
    min-height: 86px;
    transition: background 140ms ease, border-color 140ms ease, transform 140ms ease;
  }
  .tile:hover:not([disabled]) {
    background: var(--mws-surface-strong);
    border-color: color-mix(in srgb, var(--mws-primary) 35%, transparent);
  }
  ha-card.compact .tile {
    padding: 7px 4px 6px;
    gap: 3px;
    min-height: 64px;
  }
  .tile[disabled] { opacity: 0.42; cursor: default; }
  .tile ha-icon { --mdc-icon-size: 20px; }
  ha-card.compact .tile ha-icon { --mdc-icon-size: 17px; }
  .tile-value, .tile-label { max-width: 100%; overflow-wrap: break-word; }
  .tile-value {
    font-weight: 650;
    font-size: 13.5px;
    text-align: center;
    letter-spacing: -0.01em;
    line-height: 1.15;
  }
  ha-card.compact .tile-value { font-size: 12px; }
  .tile-label {
    font-size: 10.5px;
    font-weight: 500;
    color: var(--secondary-text-color);
    text-align: center;
    line-height: 1.2;
  }
  .tile .hist-spark {
    max-width: 100%;
    color: var(--mws-accent);
    margin-top: 2px;
  }

  .chips-bar {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .chips {
    display: flex;
    flex-wrap: nowrap;
    gap: 8px;
    padding: 2px;
    overflow-x: auto;
    scrollbar-width: thin;
  }
  .chips.wrap { flex-wrap: wrap; }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1px solid var(--mws-border);
    border-radius: 999px;
    padding: 8px 12px;
    background: var(--mws-chip-bg);
    color: inherit;
    cursor: pointer;
    font-size: 12.5px;
    font-weight: 600;
    transition: background 140ms ease, border-color 140ms ease;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .chip:hover {
    background: color-mix(in srgb, var(--mws-primary) 18%, transparent);
    border-color: color-mix(in srgb, var(--mws-primary) 40%, transparent);
  }
  .chip ha-icon { --mdc-icon-size: 16px; color: var(--mws-primary); }
  .chip.expand {
    margin-left: auto;
    background: transparent;
  }
  .chips-extra {
    display: none;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0 2px 2px;
  }
  .chips-bar.expanded .chips-extra { display: flex; }
  .chips-bar.expanded .chip.expand ha-icon { transform: rotate(180deg); }

  .battery {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12.5px;
    font-weight: 600;
    padding: 10px 8px 4px;
    cursor: pointer;
  }
  .battery.ok { color: var(--success-color, #4caf50); }
  .battery.warn { color: var(--error-color, #f44336); }

  .hint {
    font-size: 12px;
    color: var(--secondary-text-color);
    padding: 10px 4px 2px;
    line-height: 1.4;
  }

  .precip-timeline {
    margin: 0 0 10px;
    padding: 10px 12px 8px;
    border-radius: var(--mws-radius-sm);
    background: var(--mws-surface);
    border: 1px solid var(--mws-border);
    color: var(--mws-rain);
  }
  .precip-timeline-top {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    font-weight: 650;
    color: var(--primary-text-color);
    margin-bottom: 6px;
  }
  .precip-timeline-meta {
    font-size: 11.5px;
    color: var(--secondary-text-color);
    font-weight: 500;
  }
  .precip-timeline-svg { display: block; color: var(--mws-rain); }

  .records-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: var(--mws-gap);
  }
  .record-tile {
    display: grid;
    gap: 4px;
    padding: 10px 12px;
    border-radius: var(--mws-radius-sm);
    background: var(--mws-surface);
    border: 1px solid var(--mws-border);
    text-align: left;
  }
  .record-tile.set {
    border-color: color-mix(in srgb, var(--mws-accent) 55%, transparent);
    background: color-mix(in srgb, var(--mws-accent) 12%, transparent);
  }
  .record-label {
    font-size: 11.5px;
    color: var(--secondary-text-color);
    font-weight: 650;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }
  .record-value {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.15;
  }
  .record-when {
    font-size: 11.5px;
    color: var(--secondary-text-color);
  }
  .record-badge {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    margin-top: 2px;
    padding: 2px 7px;
    border-radius: 999px;
    font-size: 10.5px;
    font-weight: 700;
    background: color-mix(in srgb, var(--mws-accent) 22%, transparent);
    color: var(--primary-text-color);
  }

  .comfort-panel {
    display: grid;
    gap: 10px;
    padding: 10px 12px;
    border-radius: var(--mws-radius-sm);
    background: var(--mws-surface);
    border: 1px solid var(--mws-border);
  }
  .comfort-top {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    align-items: baseline;
  }
  .comfort-title { font-size: 13px; font-weight: 650; }
  .comfort-pct { font-size: 18px; font-weight: 700; color: var(--primary-text-color); }
  .comfort-track {
    height: 8px;
    border-radius: 999px;
    background: var(--mws-surface-strong);
    overflow: hidden;
  }
  .comfort-fill {
    height: 100%;
    border-radius: inherit;
    background: linear-gradient(90deg, var(--mws-primary), var(--mws-accent));
  }
  .comfort-meta {
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .comfort-scatter {
    display: block;
    color: var(--mws-primary);
    margin-top: 2px;
  }
  .comfort-axes {
    display: flex;
    justify-content: space-between;
    font-size: 10.5px;
    color: var(--secondary-text-color);
  }

  /* Seasonal skins — soft HA-token accents by season / condition.
     The graph dialog sits beside ha-card, so it carries the skin class too. */
  ha-card.skin-spring, .graph-dialog.skin-spring {
    --mws-primary: var(--green-color, #66bb6a);
    --mws-accent: var(--teal-color, #26a69a);
  }
  ha-card.skin-summer, .graph-dialog.skin-summer {
    --mws-primary: var(--amber-color, #ffca28);
    --mws-accent: var(--orange-color, #ff9800);
  }
  ha-card.skin-autumn, .graph-dialog.skin-autumn {
    --mws-primary: var(--orange-color, #ff9800);
    --mws-accent: var(--amber-color, #ffc107);
  }
  ha-card.skin-winter, .graph-dialog.skin-winter {
    --mws-primary: var(--blue-color, #42a5f5);
    --mws-accent: var(--cyan-color, #26c6da);
  }
  ha-card.cond-rain {
    box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--blue-color, #2196f3) 55%, transparent);
  }
  ha-card.cond-storm {
    box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--purple-color, #9c27b0) 55%, transparent);
  }
  ha-card.cond-snow {
    box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--cyan-color, #00bcd4) 55%, transparent);
  }
  ha-card.cond-clear .hero-icon {
    filter: drop-shadow(0 0 10px color-mix(in srgb, var(--mws-accent) 45%, transparent));
  }

  /* --- Card width ------------------------------------------------------- */
  @container (min-width: 720px) {
    .grid:not(.wind-grid) { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  }
  @container (max-width: 560px) {
    /* Dials share the first row, the three wind tiles get the full second row. */
    .wind-row { grid-template-columns: minmax(0, 1fr); gap: var(--mws-gap); }
    .wind-row.with-rose { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .wind-grid { grid-column: 1 / -1; }
  }
  /* In narrow grids the last tile fills its row, so no holes are left. */
  @container (min-width: 290.02px) and (max-width: 420px) {
    .grid > .tile:last-child:nth-child(3n + 1) { grid-column: 1 / -1; }
    .grid > .tile:last-child:nth-child(3n + 2) { grid-column: span 2; }
  }
  @container (max-width: 420px) {
    .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    /* Five days fit a standard column without scrolling. */
    .forecast { gap: 4px; }
    .fday { box-sizing: border-box; min-width: 62px; padding-inline: 1px; }
  }
  @container (max-width: 290px) {
    .grid, .wind-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .grid > .tile:last-child:nth-child(odd) { grid-column: 1 / -1; }
    .header { flex-direction: column; gap: 8px; }
    .header-main { flex: none; width: 100%; }
    .status-chip { max-width: 100%; }
    .hero-spark { display: none; }
  }

  /* --- 0.9: headings, focus, motion ------------------------------------- */
  h2.title, h3.section-label { margin: 0; }
  h3.section-label { padding: 0 4px 8px; }
  .compass, .wind-rose, .precip-timeline, .battery, .fday, .fhour { cursor: pointer; }
  button:focus-visible,
  [role="button"]:focus-visible,
  .graph-chart:focus-visible {
    outline: 2px solid var(--mws-primary);
    outline-offset: 2px;
  }
  .compass-needle {
    transform-box: view-box;
    transform-origin: 50px 50px;
    transition: transform 420ms ease;
  }
  .tile.derived .tile-label { font-style: italic; }
  .records-source {
    margin-top: 6px;
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .records-source.warn { color: var(--warning-color, #ff9800); }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }

  /* --- Station health --------------------------------------------------- */
  .health-summary {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border-radius: var(--mws-radius-sm);
    background: var(--mws-surface);
    font-size: 12.5px;
    font-weight: 600;
  }
  .health-summary ha-icon { --mdc-icon-size: 18px; }
  .health-summary.ok ha-icon { color: var(--success-color, #4caf50); }
  .health-summary.warn ha-icon { color: var(--warning-color, #ff9800); }
  .health-summary.off ha-icon { color: var(--secondary-text-color); }
  .health-more > summary {
    padding: 8px 10px 2px;
    font-size: 12.5px;
    color: var(--secondary-text-color);
    cursor: pointer;
  }
  .health-sub {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
    margin: 10px 4px 4px;
  }
  .health-list, .health-batteries {
    list-style: none;
    margin: 6px 0 0;
    padding: 0;
    display: grid;
    gap: 4px;
  }
  .health-batteries { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
  .health-row, .health-batt {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    padding: 6px 8px;
    border: 1px solid var(--mws-border);
    border-radius: var(--mws-radius-sm);
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 12px;
    text-align: left;
    cursor: pointer;
  }
  .health-row ha-icon, .health-batt ha-icon { --mdc-icon-size: 16px; color: var(--secondary-text-color); }
  .health-row.bad ha-icon, .health-batt.low ha-icon { color: var(--error-color, #f44336); }
  .health-row.warn ha-icon { color: var(--warning-color, #ff9800); }
  .health-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .health-note { color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
  .health-batt.low .health-note { color: var(--error-color, #f44336); font-weight: 700; }
  .section[data-section="health"] .grid { margin-top: 6px; }

  /* --- Graph popup ------------------------------------------------------ */
  dialog.graph-dialog {
    padding: 0;
    border: 0;
    border-radius: var(--mws-radius);
    width: min(560px, calc(100vw - 24px));
    max-height: calc(100vh - 24px);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: var(--primary-text-color);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
  }
  dialog.graph-dialog::backdrop { background: rgba(0, 0, 0, 0.45); }
  .graph-inner { padding: 16px 16px 12px; display: grid; gap: 10px; }
  .graph-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .graph-head h2 { margin: 0; font-size: 16px; font-weight: 650; }
  .graph-icon-btn, .graph-more, .graph-range {
    border: 1px solid var(--mws-border);
    background: transparent;
    color: inherit;
    font: inherit;
    border-radius: 999px;
    cursor: pointer;
  }
  .graph-icon-btn { width: 36px; height: 36px; display: grid; place-items: center; }
  .graph-ranges { display: flex; gap: 6px; }
  .graph-range { padding: 5px 12px; font-size: 12.5px; }
  .graph-range[aria-checked="true"] {
    background: color-mix(in srgb, var(--mws-primary) 18%, transparent);
    border-color: color-mix(in srgb, var(--mws-primary) 50%, transparent);
    font-weight: 650;
  }
  .graph-body { min-height: 170px; }
  .graph-empty { display: grid; place-items: center; min-height: 160px; color: var(--secondary-text-color); font-size: 13px; }
  .graph-chart { color: var(--mws-primary); border-radius: var(--mws-radius-sm); touch-action: pan-y; }
  .graph-chart[data-key^="rain_"] { color: var(--mws-rain); }
  .graph-svg { display: block; overflow: visible; }
  .graph-line { fill: none; stroke: currentColor; stroke-width: 2; vector-effect: non-scaling-stroke; stroke-linejoin: round; }
  .graph-band { fill: currentColor; opacity: 0.16; }
  .graph-grid { stroke: var(--primary-text-color); stroke-opacity: 0.08; vector-effect: non-scaling-stroke; }
  .graph-cursor { stroke: var(--primary-text-color); stroke-opacity: 0.5; stroke-dasharray: 3 3; vector-effect: non-scaling-stroke; }
  .graph-dot { display: none; }
  .graph-axis, .graph-source { display: flex; justify-content: space-between; font-size: 11px; color: var(--secondary-text-color); }
  .graph-readout { min-height: 1.2em; font-size: 12.5px; font-weight: 600; font-variant-numeric: tabular-nums; }
  .graph-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin: 0; }
  .graph-stats div { padding: 6px 8px; border-radius: var(--mws-radius-sm); background: var(--mws-surface); }
  .graph-stats dt { font-size: 11px; color: var(--secondary-text-color); }
  .graph-stats dd { margin: 2px 0 0; font-size: 14px; font-weight: 650; font-variant-numeric: tabular-nums; }
  .graph-foot { display: flex; justify-content: flex-end; }
  .graph-more { padding: 6px 14px; font-size: 12.5px; }
`;
