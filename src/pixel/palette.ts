export type RoomTimeMode = 'morning' | 'sunset' | 'night';

export interface RoomPalette {
  id: RoomTimeMode;
  label: string;
  emoji: string;
  pageBg: string;
  outline: string;
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  cloudMain: string;
  cloudShadow: string;
  hillFar: string;
  hillNear: string;
  wallBase: string;
  wallStripe: string;
  wallShadow: string;
  wainscotTop: string;
  wainscotMain: string;
  wainscotDark: string;
  deskTopLight: string;
  deskTopMain: string;
  deskTopGrain: string;
  deskFront: string;
  deskFrontDark: string;
  floorLight: string;
  floorDark: string;
  sunBeamColor: string;
  ambientTint: string | null;
  lampGlow: boolean;
}

export const ROOM_PALETTES: Record<RoomTimeMode, RoomPalette> = {
  morning: {
    id: 'morning',
    label: '清晨日光',
    emoji: '☀',
    pageBg: '#CFECE4',
    outline: '#272D45',
    skyTop: '#6CCAF8',
    skyMid: '#9EE2FF',
    skyBottom: '#DDF6FF',
    cloudMain: '#FFFFFF',
    cloudShadow: '#CBE8F8',
    hillFar: '#7CCFA8',
    hillNear: '#58B58A',
    wallBase: '#E6F5EE',
    wallStripe: '#DDF0E7',
    wallShadow: '#C7E2D7',
    wainscotTop: '#F7EFE1',
    wainscotMain: '#EADAC2',
    wainscotDark: '#D2BC9C',
    deskTopLight: '#E8B67F',
    deskTopMain: '#D89E63',
    deskTopGrain: '#C8894F',
    deskFront: '#B67742',
    deskFrontDark: '#8F5A2F',
    floorLight: '#CBE6DB',
    floorDark: '#B3D6C8',
    sunBeamColor: 'rgba(255, 250, 214, 0.20)',
    ambientTint: null,
    lampGlow: false,
  },
  sunset: {
    id: 'sunset',
    label: '暖橘黄昏',
    emoji: '🌇',
    pageBg: '#F4CEB4',
    outline: '#33253B',
    skyTop: '#FF866B',
    skyMid: '#FFB570',
    skyBottom: '#FFE49E',
    cloudMain: '#FFF1D0',
    cloudShadow: '#F5A582',
    hillFar: '#B87882',
    hillNear: '#8E596E',
    wallBase: '#F9E6D8',
    wallStripe: '#F4DAC8',
    wallShadow: '#E3C0AC',
    wainscotTop: '#F8E6CF',
    wainscotMain: '#E6C8A6',
    wainscotDark: '#C9A47D',
    deskTopLight: '#E6A873',
    deskTopMain: '#CF8A52',
    deskTopGrain: '#B9723D',
    deskFront: '#A46134',
    deskFrontDark: '#7C4523',
    floorLight: '#E5C6B3',
    floorDark: '#D1AE9A',
    sunBeamColor: 'rgba(255, 192, 118, 0.24)',
    ambientTint: 'rgba(255, 148, 86, 0.08)',
    lampGlow: true,
  },
  night: {
    id: 'night',
    label: '星空夜灯',
    emoji: '🌙',
    pageBg: '#18213A',
    outline: '#14182B',
    skyTop: '#162044',
    skyMid: '#233466',
    skyBottom: '#354E8A',
    cloudMain: '#47619C',
    cloudShadow: '#2E4378',
    hillFar: '#24365C',
    hillNear: '#1A2746',
    wallBase: '#334469',
    wallStripe: '#2D3D60',
    wallShadow: '#22304E',
    wainscotTop: '#4A5778',
    wainscotMain: '#3B4766',
    wainscotDark: '#2A344E',
    deskTopLight: '#7D665B',
    deskTopMain: '#685249',
    deskTopGrain: '#57433B',
    deskFront: '#4B3934',
    deskFrontDark: '#362825',
    floorLight: '#283452',
    floorDark: '#1E2842',
    sunBeamColor: 'rgba(130, 178, 255, 0.10)',
    ambientTint: 'rgba(18, 28, 64, 0.14)',
    lampGlow: true,
  },
};

export const TIME_MODE_ORDER: RoomTimeMode[] = ['morning', 'sunset', 'night'];

export function getNextTimeMode(current: RoomTimeMode): RoomTimeMode {
  const idx = TIME_MODE_ORDER.indexOf(current);
  return TIME_MODE_ORDER[(idx + 1) % TIME_MODE_ORDER.length];
}
