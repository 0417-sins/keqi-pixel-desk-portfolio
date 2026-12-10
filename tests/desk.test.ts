import { describe, expect, it } from 'vitest';
import {
  advanceDialoguePage,
  createInitialCharacterState,
  tickCharacterState,
  toggleCharacterGreeting,
  TURN_DURATION_MS,
} from '../src/core/characterState';
import { formatInSiteWorkHash, parseInSiteWorkHash } from '../src/core/inSiteRoute';
import { normalizeSafeUrl, resolveEffectiveWorkUrl } from '../src/core/linkManager';
import { CREATOR_PROFILE, DESK_WORKS } from '../src/data/deskWorks';
import { getNextTimeMode, ROOM_PALETTES } from '../src/pixel/palette';
import { VoxelGrid } from '../src/three/voxelEngine';
import {
  applyOrbitDragDelta,
  applyOrbitZoomDelta,
  createInitialOrbitState,
  DEFAULT_ORBIT_ANGLES,
  isOrbitRotatedAway,
  ORBIT_LIMITS,
  orbitToCartesian,
  stepOrbitState,
} from '../src/three/orbitMath';

describe('3D Front-Hemisphere Bounded Orbit Camera Solver', () => {
  it('places default camera centered in front of the 3D desk with elevated overview', () => {
    const pos = orbitToCartesian(DEFAULT_ORBIT_ANGLES);
    expect(pos.x).toBeCloseTo(0, 5);
    expect(pos.y).toBeGreaterThan(2.4);
    expect(pos.z).toBeGreaterThan(5.2);
    expect(isOrbitRotatedAway(DEFAULT_ORBIT_ANGLES)).toBe(false);
  });

  it('allows smooth rotation around front hemisphere while clamping behind-wall and under-floor angles', () => {
    const draggedRight = applyOrbitDragDelta(DEFAULT_ORBIT_ANGLES, -90, 0);
    expect(draggedRight.azimuth).toBeGreaterThan(0.2);
    expect(orbitToCartesian(draggedRight).x).toBeGreaterThan(1.0);
    expect(isOrbitRotatedAway(draggedRight)).toBe(true);

    const extremeDrag = applyOrbitDragDelta(DEFAULT_ORBIT_ANGLES, 99999, -99999);
    expect(extremeDrag.azimuth).toBe(ORBIT_LIMITS.azimuthMin);
    expect(extremeDrag.polar).toBe(ORBIT_LIMITS.polarMax);

    const extremeUp = applyOrbitDragDelta(DEFAULT_ORBIT_ANGLES, -99999, 99999);
    expect(extremeUp.azimuth).toBe(ORBIT_LIMITS.azimuthMax);
    expect(extremeUp.polar).toBe(ORBIT_LIMITS.polarMin);
  });

  it('clamps zoom distance across repeated wheel ticks and converges smoothly under damping', () => {
    let zoomedIn = DEFAULT_ORBIT_ANGLES;
    let zoomedOut = DEFAULT_ORBIT_ANGLES;
    for (let i = 0; i < 10; i++) {
      zoomedIn = applyOrbitZoomDelta(zoomedIn, -500);
      zoomedOut = applyOrbitZoomDelta(zoomedOut, 500);
    }
    expect(zoomedIn.distance).toBe(ORBIT_LIMITS.distanceMin);
    expect(zoomedOut.distance).toBe(ORBIT_LIMITS.distanceMax);

    let state = createInitialOrbitState();
    state.target = applyOrbitDragDelta(state.target, -120, 40);
    for (let i = 0; i < 60; i++) {
      state = stepOrbitState(state, 0.016);
    }
    expect(state.current.azimuth).toBeCloseTo(state.target.azimuth, 3);
    expect(state.current.polar).toBeCloseTo(state.target.polar, 3);
  });
});

describe('Creator 180° Swivel & Dialogue State Machine', () => {
  it('transitions smoothly from idle-back -> turning-to-front -> greeting-front -> turning-to-back -> idle-back', () => {
    let state = createInitialCharacterState();
    expect(state.phase).toBe('idle-back');

    state = toggleCharacterGreeting(state);
    expect(state.phase).toBe('turning-to-front');

    state = tickCharacterState(state, TURN_DURATION_MS + 10);
    expect(state.phase).toBe('greeting-front');

    for (let i = 0; i < CREATOR_PROFILE.dialoguePages.length; i++) {
      state = advanceDialoguePage(state, CREATOR_PROFILE.dialoguePages.length);
    }
    expect(state.phase).toBe('turning-to-back');

    state = tickCharacterState(state, TURN_DURATION_MS + 10);
    expect(state.phase).toBe('idle-back');
  });

  it('satisfies CREATOR_PROFILE contract with portrait and 3 Chinese dialogue pages', () => {
    expect(CREATOR_PROFILE.portraitSrc).toBe('./assets/creator-portrait.jpg');
    expect(CREATOR_PROFILE.dialoguePages).toHaveLength(3);
    for (const page of CREATOR_PROFILE.dialoguePages) {
      expect(page.speakerMood.trim().length).toBeGreaterThan(0);
      expect(/[\u4e00-\u9fff]/.test(page.text)).toBe(true);
    }
  });
});

describe('Safe Link Manager, All 5 Real Works & Isle Blanc Verification', () => {
  it('validates safe URLs and blocks unsafe schemes', () => {
    expect(normalizeSafeUrl('https://example.com/game')).toBe('https://example.com/game');
    expect(normalizeSafeUrl('localhost:3001/play')).toBe('http://localhost:3001/play');
    expect(normalizeSafeUrl('./sites/pickleball/index.html')).toBe('./sites/pickleball/index.html');
    expect(normalizeSafeUrl('javascript:alert(1)')).toBeNull();
    expect(normalizeSafeUrl('data:text/html,<h1>x</h1>')).toBeNull();
    expect(normalizeSafeUrl('//evil.example/x')).toBeNull();
  });

  it('routes all 5 works cleanly in-site and embeds the authentic ISLE BLANC AI prompts archive', () => {
    const ids = DESK_WORKS.map((w) => w.id);
    expect(ids).toEqual([
      'pickleball',
      'smart-remote',
      'electronic-flower',
      'digital-twin',
      'ai-prompts',
    ]);

    for (const work of DESK_WORKS) {
      const expectedPath = `./sites/${work.id}/index.html`;
      expect(work.url).toBe(expectedPath);
      expect(work.openMode).toBe('in-site');
      expect(resolveEffectiveWorkUrl(work, {})).toBe(expectedPath);
      expect(parseInSiteWorkHash(formatInSiteWorkHash(work.id))).toBe(work.id);
    }

    const aiWork = DESK_WORKS.find((w) => w.id === 'ai-prompts')!;
    expect(aiWork.title).toContain('白屿收藏馆');
    expect(aiWork.title).toContain('ISLE BLANC');
  });

  it('cycles 3 dark synthwave neon palettes cleanly and compiles culled 3D voxel geometry', () => {
    expect(getNextTimeMode('morning')).toBe('sunset');
    expect(getNextTimeMode('sunset')).toBe('night');
    expect(getNextTimeMode('night')).toBe('morning');
    expect(ROOM_PALETTES.morning.label).toContain('暗紫霓虹');

    // 两个相邻体素共享的内侧面必须被精确剔除：2 个方块总暴露面应为 10 个面 (40 个顶点)，而非 12 个面
    const vg = new VoxelGrid();
    vg.set(0, 0, 0, 0xf43f5e);
    vg.set(1, 0, 0, 0x38bdf8);
    const geo = vg.toBufferGeometry({ voxelSize: 0.05 });
    expect(geo.getAttribute('position').count).toBe(40);
    geo.dispose();
  });
});
