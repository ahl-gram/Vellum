import { SITE_PALETTE as p } from "../../src/atlas/palette.ts";

export const bookCss = (): string => `:root { --sl-font: "EB Garamond", serif; }
.sl-markdown-content { font-size: var(--sl-text-lg); }
h1, h2, h3, h4, h5, .site-title, .sl-markdown-content :is(h1, h2, h3, h4, h5) {
  font-family: "IM Fell English SC", serif;
  font-weight: 400;
}
:root, :root[data-theme="light"], :root[data-theme="dark"] {
  color-scheme: light;
  --sl-color-white: ${p["--chart-ink"]};
  --sl-color-gray-1: ${p["--ink-annals"]};
  --sl-color-gray-2: ${p["--ink-dark"]};
  --sl-color-gray-3: ${p["--ink-brown"]};
  --sl-color-gray-4: ${p["--ink-faded"]};
  --sl-color-gray-5: ${p["--line-tan"]};
  --sl-color-gray-6: ${p["--parchment-deep"]};
  --sl-color-gray-7: ${p["--parchment-panel"]};
  --sl-color-black: ${p["--parchment"]};
  --sl-color-accent-low: ${p["--parchment-deep"]};
  --sl-color-accent: ${p["--iron-red"]};
  --sl-color-accent-high: ${p["--iron-red"]};
  --sl-color-text: ${p["--ink-dark"]};
  --sl-color-text-accent: ${p["--iron-red"]};
  --sl-color-text-invert: ${p["--parchment-bright"]};
  --sl-color-bg: ${p["--parchment"]};
  --sl-color-bg-nav: ${p["--parchment-panel"]};
  --sl-color-bg-sidebar: ${p["--parchment-panel"]};
  --sl-color-bg-inline-code: ${p["--parchment-deep"]};
  --sl-color-bg-accent: ${p["--iron-red"]};
  --sl-color-hairline-light: ${p["--line-faint"]};
  --sl-color-hairline: ${p["--line-tan"]};
  --sl-color-hairline-shade: ${p["--line-tan"]};
}
starlight-theme-select, .social-icons::after { display: none; }
#starlight__search input:focus-visible { outline: 2px solid var(--sl-color-accent); outline-offset: 1px; }
`;
