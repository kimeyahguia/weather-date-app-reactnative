import { Platform } from 'react-native';

// ── Palette ──────────────────────────────────────────────
const BURGUNDY   = '#2C0A0A';   // dark burgundy  — screen bg
const CRIMSON    = '#6B0F1A';   // deep crimson   — card bg
const CRIMSON_BD = '#8B1A2A';   // crimson border
const GOLD       = '#C5973A';   // metallic gold  — accents
const GOLD_DIM   = '#8A6820';   // muted gold     — icons / inactive tabs
const WHITE      = '#FFFFFF';   // pure white     — primary text
const WHITE_SOFT = '#A09090';   // muted white    — secondary icons

export const Colors = {
  // Keep light as a neutral fallback (app forces dark, but required by type)
  light: {
    text:            '#11181C',
    background:      '#fff',
    tint:            GOLD,
    icon:            GOLD_DIM,
    tabIconDefault:  GOLD_DIM,
    tabIconSelected: GOLD,
  },
  dark: {
    text:            WHITE,
    background:      BURGUNDY,
    tint:            GOLD,
    icon:            WHITE_SOFT,
    tabIconDefault:  GOLD_DIM,
    tabIconSelected: GOLD,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans:    'system-ui',
    serif:   'ui-serif',
    rounded: 'ui-rounded',
    mono:    'ui-monospace',
  },
  default: {
    sans:    'normal',
    serif:   'serif',
    rounded: 'normal',
    mono:    'monospace',
  },
  web: {
    sans:    "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif:   "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono:    "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});