import type { SalonTheme, ThemePreset } from '@/types/salon';

export interface ThemePalette {
  preset: ThemePreset;
  isDark: boolean;
  bg: string;
  surface: string;
  surfaceElevated: string;
  fg: string;
  muted: string;
  accent: string;
  onAccent: string;
  border: string;
  hexBg: string;
  hexAccent: string;
  defaultHeadingFont: string;
  defaultBodyFont: string;
}

export const THEME_PALETTES: Record<ThemePreset, ThemePalette> = {
  'noir-or': {
    preset: 'noir-or',
    isDark: true,
    bg: '11 10 9',
    surface: '21 19 17',
    surfaceElevated: '30 27 24',
    fg: '245 240 230',
    muted: '191 181 164',
    accent: '212 175 106',
    onAccent: '11 10 9',
    border: '46 41 35',
    hexBg: '#0B0A09',
    hexAccent: '#D4AF6A',
    defaultHeadingFont: 'Cormorant Garamond',
    defaultBodyFont: 'DM Sans',
  },
  'nude-beige': {
    preset: 'nude-beige',
    isDark: false,
    bg: '248 243 236',
    surface: '239 231 219',
    surfaceElevated: '255 255 255',
    fg: '38 29 24',
    muted: '99 82 71',
    accent: '125 79 51',
    onAccent: '255 253 249',
    border: '221 208 190',
    hexBg: '#F8F3EC',
    hexAccent: '#7D4F33',
    defaultHeadingFont: 'Playfair Display',
    defaultBodyFont: 'DM Sans',
  },
  sauge: {
    preset: 'sauge',
    isDark: false,
    bg: '244 246 241',
    surface: '229 236 226',
    surfaceElevated: '252 253 251',
    fg: '26 39 31',
    muted: '71 89 77',
    accent: '154 77 42',
    onAccent: '255 255 255',
    border: '202 214 199',
    hexBg: '#F4F6F1',
    hexAccent: '#9A4D2A',
    defaultHeadingFont: 'Fraunces',
    defaultBodyFont: 'Inter',
  },
  'rose-poudre': {
    preset: 'rose-poudre',
    isDark: false,
    bg: '253 248 247',
    surface: '245 232 230',
    surfaceElevated: '255 255 255',
    fg: '35 30 32',
    muted: '99 80 84',
    accent: '140 70 82',
    onAccent: '255 255 255',
    border: '229 207 210',
    hexBg: '#FDF8F7',
    hexAccent: '#8C4652',
    defaultHeadingFont: 'Cormorant Garamond',
    defaultBodyFont: 'DM Sans',
  },
  'bleu-nuit': {
    preset: 'bleu-nuit',
    isDark: true,
    bg: '11 19 33',
    surface: '19 32 53',
    surfaceElevated: '27 44 71',
    fg: '246 242 233',
    muted: '180 192 210',
    accent: '228 202 150',
    onAccent: '11 19 33',
    border: '37 55 86',
    hexBg: '#0B1321',
    hexAccent: '#E4CA96',
    defaultHeadingFont: 'Playfair Display',
    defaultBodyFont: 'Inter',
  },
};

export function resolveTheme(theme: SalonTheme): {
  palette: ThemePalette;
  headingFont: string;
  bodyFont: string;
} {
  const palette = THEME_PALETTES[theme.preset] ?? THEME_PALETTES['noir-or'];
  return {
    palette,
    headingFont: theme.headingFont?.trim() || palette.defaultHeadingFont,
    bodyFont: theme.bodyFont?.trim() || palette.defaultBodyFont,
  };
}

export function buildGoogleFontsUrl(headingFont: string, bodyFont: string): string {
  const weights: Record<string, string> = {
    'Cormorant Garamond': 'ital,wght@0,400;0,500;0,600;1,400',
    'Playfair Display': 'ital,wght@0,400;0,500;0,600;0,700;1,400',
    Fraunces: 'ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400',
    'DM Sans': 'wght@400;500;600;700',
    Inter: 'wght@400;500;600;700',
  };

  const uniqueFonts = Array.from(new Set([headingFont, bodyFont])).filter(Boolean);
  const families = uniqueFonts.map((font) => {
    const encoded = encodeURIComponent(font).replace(/%20/g, '+');
    const spec = weights[font] || 'wght@400;500;600;700';
    return `family=${encoded}:${spec}`;
  });

  return `https://fonts.googleapis.com/css2?${families.join('&')}&display=swap`;
}

