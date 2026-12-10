import { describe, expect, it } from 'vitest';
import {
  advanceDialoguePage,
  createInitialCharacterState,
  tickCharacterState,
  toggleCharacterGreeting,
  TURN_DURATION_MS,
} from '../src/core/characterState';
import { normalizeSafeUrl, resolveEffectiveWorkUrl } from '../src/core/linkManager';
import { formatInSiteWorkHash, parseInSiteWorkHash } from '../src/core/inSiteRoute';
import { CREATOR_PROFILE, DESK_WORKS } from '../src/data/deskWorks';
import {
  clientToLogical,
  hitTestScene,
  SCENE_HEIGHT,
  SCENE_HOTSPOTS,
  SCENE_WIDTH,
  type SceneTargetId,
} from '../src/pixel/hitTest';
import { getNextTimeMode } from '../src/pixel/palette';

describe('Pixel Desk Scene Hit Testing & Layout Geometry', () => {
  const targets: SceneTargetId[] = [
    'digital-twin',
    'window',
    'ai-prompts',
    'pickleball',
    'smart-remote',
    'electronic-flower',
    'creator',
  ];

  it('hits every interactive object accurately at its center without overlap conflicts', () => {
    for (const id of targets) {
      const r = SCENE_HOTSPOTS[id];
      const cx = r.x + r.w / 2;
      const cy = r.y + r.h / 2;
      expect(hitTestScene(cx, cy)).toBe(id);
    }
  });

  it('keeps all 7 hotspots inside the 320x180 canvas and pairwise non-overlapping', () => {
    for (const id of targets) {
      const r = SCENE_HOTSPOTS[id];
      expect(r.w).toBeGreaterThan(0);
      expect(r.h).toBeGreaterThan(0);
      expect(r.x).toBeGreaterThanOrEqual(0);
      expect(r.y).toBeGreaterThanOrEqual(0);
      expect(r.x + r.w).toBeLessThanOrEqual(SCENE_WIDTH);
      expect(r.y + r.h).toBeLessThanOrEqual(SCENE_HEIGHT);
    }

    for (let i = 0; i < targets.length; i++) {
      for (let j = i + 1; j < targets.length; j++) {
        const aId = targets[i];
        const bId = targets[j];
        const a = SCENE_HOTSPOTS[aId];
        const b = SCENE_HOTSPOTS[bId];
        const separated =
          a.x + a.w <= b.x ||
          b.x + b.w <= a.x ||
          a.y + a.h <= b.y ||
          b.y + b.h <= a.y;
        expect(separated, `${aId} and ${bId} must not overlap`).toBe(true);
      }
    }
  });

  it('keeps creator silhouette strictly below monitor screen area so pickleball screen is never blocked', () => {
    const mon = SCENE_HOTSPOTS.pickleball;
    const creator = SCENE_HOTSPOTS.creator;
    expect(creator.y).toBeGreaterThanOrEqual(mon.y + mon.h);
  });

  it('maps client coordinates cleanly to 320x180 logical pixel coordinates', () => {
    const pos = clientToLogical(720, 405, { left: 0, top: 0, width: 1440, height: 810 });
    expect(pos.x).toBeCloseTo(SCENE_WIDTH / 2, 5);
    expect(pos.y).toBeCloseTo(SCENE_HEIGHT / 2, 5);
  });
});

describe('Creator Turn-Around & RPG Dialogue State Machine', () => {
  it('transitions smoothly from idle-back -> turning-to-front -> greeting-front -> turning-to-back -> idle-back', () => {
    let state = createInitialCharacterState();
    expect(state.phase).toBe('idle-back');

    state = toggleCharacterGreeting(state);
    expect(state.phase).toBe('turning-to-front');

    state = tickCharacterState(state, TURN_DURATION_MS + 10);
    expect(state.phase).toBe('greeting-front');

    // 翻完所有自我介绍页后自动转回工作状态
    for (let i = 0; i < CREATOR_PROFILE.dialoguePages.length; i++) {
      state = advanceDialoguePage(state, CREATOR_PROFILE.dialoguePages.length);
    }
    expect(state.phase).toBe('turning-to-back');

    state = tickCharacterState(state, TURN_DURATION_MS + 10);
    expect(state.phase).toBe('idle-back');
  });

  it('satisfies CREATOR_PROFILE contract with portrait, 3 Chinese dialogue pages, and clean contactHint', () => {
    expect(CREATOR_PROFILE.portraitSrc).toBe('./assets/creator-portrait.jpg');
    expect(CREATOR_PROFILE.dialoguePages).toHaveLength(3);
    for (const page of CREATOR_PROFILE.dialoguePages) {
      expect(page.speakerMood.trim().length).toBeGreaterThan(0);
      expect(page.text.trim().length).toBeGreaterThan(0);
      expect(/[\u4e00-\u9fff]/.test(page.text)).toBe(true);
    }
    expect(CREATOR_PROFILE.contactHint.trim().length).toBeGreaterThan(0);
    expect(CREATOR_PROFILE.contactHint).not.toMatch(/尚未部署|待配置|TODO|placeholder/i);
  });
});

describe('Safe Link Manager & 5 Desk Works Configuration', () => {
  it('validates safe URLs, upgrades bare localhost, and blocks unsafe schemes', () => {
    expect(normalizeSafeUrl('https://example.com/game')).toBe('https://example.com/game');
    expect(normalizeSafeUrl('localhost:3001/play')).toBe('http://localhost:3001/play');
    expect(normalizeSafeUrl('./sites/pickleball/index.html')).toBe('./sites/pickleball/index.html');
    expect(normalizeSafeUrl('javascript:alert(1)')).toBeNull();
    expect(normalizeSafeUrl('data:text/html,<h1>x</h1>')).toBeNull();
    expect(normalizeSafeUrl('//evil.example/x')).toBeNull();
  });

  it('contains all 5 user-specified works pointing to ./sites/<id>/index.html and allows custom overrides', () => {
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
      expect(resolveEffectiveWorkUrl(work, {})).toBe(expectedPath);
    }

    const pickleball = DESK_WORKS[0];
    expect(
      resolveEffectiveWorkUrl(pickleball, { pickleball: 'http://localhost:3005' })
    ).toBe('http://localhost:3005/');
    expect(
      resolveEffectiveWorkUrl(pickleball, { pickleball: 'javascript:alert(1)' })
    ).toBe('./sites/pickleball/index.html');
  });

  it('cycles room time palettes cleanly morning -> sunset -> night -> morning', () => {
    expect(getNextTimeMode('morning')).toBe('sunset');
    expect(getNextTimeMode('sunset')).toBe('night');
    expect(getNextTimeMode('night')).toBe('morning');
  });

  it('routes only pickleball as external standalone site and the other 4 works as in-site browsing pages', () => {
    const externalIds = DESK_WORKS.filter((w) => w.openMode === 'external').map((w) => w.id);
    const inSiteIds = DESK_WORKS.filter((w) => w.openMode === 'in-site').map((w) => w.id);

    expect(externalIds).toEqual(['pickleball']);
    expect(inSiteIds).toEqual([
      'smart-remote',
      'electronic-flower',
      'digital-twin',
      'ai-prompts',
    ]);

    for (const id of inSiteIds) {
      const hash = formatInSiteWorkHash(id);
      expect(parseInSiteWorkHash(hash)).toBe(id);
    }
    expect(parseInSiteWorkHash('#/work/pickleball')).toBeNull();
    expect(parseInSiteWorkHash('#/work/unknown')).toBeNull();
    expect(parseInSiteWorkHash('')).toBeNull();
  });
});
