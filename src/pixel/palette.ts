export type RoomTimeMode = 'morning' | 'sunset' | 'night';

export interface RoomPalette {
  id: RoomTimeMode;
  label: string;
  emoji: string;
  pageBg: string;
  pageBgOuter: string;
  accentPrimary: string;
  accentSecondary: string;
  wallHex: number;
  floorPlankA: number;
  floorPlankB: number;
  leftLedHex: number;
  rightLedHex: number;
  hemiSkyHex: number;
  hemiGroundHex: number;
  keyLightHex: number;
}

/**
 * 全暗黑霓虹像素光影预设（默认 morning 槽位即为确认定稿的「C · 暗紫霓虹街机」双色背光；
 * 点击右上赛博夜窗可在 3 种纯暗黑霓虹氛围间切换，绝不刺眼泛白）
 */
export const ROOM_PALETTES: Record<RoomTimeMode, RoomPalette> = {
  morning: {
    id: 'morning',
    label: '暗紫霓虹夜',
    emoji: '👾',
    pageBg: '#170f2b',
    pageBgOuter: '#0b0716',
    accentPrimary: '#f43f5e',
    accentSecondary: '#38bdf8',
    wallHex: 0x362854,
    floorPlankA: 0x2c1f45,
    floorPlankB: 0x24193a,
    leftLedHex: 0xf43f5e,
    rightLedHex: 0x22d3ee,
    hemiSkyHex: 0xa78bfa,
    hemiGroundHex: 0x24183d,
    keyLightHex: 0xf5ebff,
  },
  sunset: {
    id: 'sunset',
    label: '绯红流金夜',
    emoji: '🌆',
    pageBg: '#1d1026',
    pageBgOuter: '#0b0610',
    accentPrimary: '#fb7185',
    accentSecondary: '#facc15',
    wallHex: 0x38203f,
    floorPlankA: 0x2b1830,
    floorPlankB: 0x231328,
    leftLedHex: 0xf43f5e,
    rightLedHex: 0xf59e0b,
    hemiSkyHex: 0xf472b6,
    hemiGroundHex: 0x221320,
    keyLightHex: 0xffe8cc,
  },
  night: {
    id: 'night',
    label: '深空电青夜',
    emoji: '🌙',
    pageBg: '#0f162e',
    pageBgOuter: '#060813',
    accentPrimary: '#22d3ee',
    accentSecondary: '#a855f7',
    wallHex: 0x1e294a,
    floorPlankA: 0x18213b,
    floorPlankB: 0x131b31,
    leftLedHex: 0xa855f7,
    rightLedHex: 0x22d3ee,
    hemiSkyHex: 0x38bdf8,
    hemiGroundHex: 0x10172b,
    keyLightHex: 0xe0f2fe,
  },
};

export const TIME_MODE_ORDER: RoomTimeMode[] = ['morning', 'sunset', 'night'];

export function getNextTimeMode(current: RoomTimeMode): RoomTimeMode {
  const idx = TIME_MODE_ORDER.indexOf(current);
  return TIME_MODE_ORDER[(idx + 1) % TIME_MODE_ORDER.length];
}
