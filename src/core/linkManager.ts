import { DESK_WORKS, type DeskWorkItem, type WorkId } from '../data/deskWorks';

const STORAGE_KEY = 'keqi_pixel_desk_custom_urls_v1';

/**
 * 校验并规范化外部或相对网站地址，阻断 javascript: / data: 等不安全协议
 */
export function normalizeSafeUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // 允许相对站点路径（如 ./sites/pickleball/index.html 或 /sites/...）
  if (trimmed.startsWith('./') || trimmed.startsWith('/')) {
    if (trimmed.startsWith('//')) return null;
    return trimmed;
  }

  // 允许显式 localhost:端口 简写，自动补全 http://
  const candidate =
    /^localhost(:\d+)?(\/|$)/i.test(trimmed) || /^127\.0\.0\.1(:\d+)?(\/|$)/.test(trimmed)
      ? `http://${trimmed}`
      : trimmed;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

export function loadCustomUrlMap(): Partial<Record<WorkId, string>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: Partial<Record<WorkId, string>> = {};
    for (const work of DESK_WORKS) {
      const val = parsed[work.id];
      if (typeof val === 'string') {
        const safe = normalizeSafeUrl(val);
        if (safe) clean[work.id] = safe;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function saveCustomWorkUrl(id: WorkId, rawUrl: string): { ok: boolean; url: string | null } {
  const safe = normalizeSafeUrl(rawUrl);
  if (!safe) return { ok: false, url: null };
  if (typeof window !== 'undefined') {
    const map = loadCustomUrlMap();
    map[id] = safe;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {
      // 忽略隐私模式配额限制
    }
  }
  return { ok: true, url: safe };
}

export function clearCustomWorkUrl(id: WorkId): void {
  if (typeof window === 'undefined') return;
  const map = loadCustomUrlMap();
  delete map[id];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // 忽略隐私模式异常
  }
}

/**
 * 解析作品当前生效的跳转地址：本地自定义测试地址优先于静态配置（方便免改代码现场测试）
 */
export function resolveEffectiveWorkUrl(
  work: DeskWorkItem,
  customUrls?: Partial<Record<WorkId, string>>
): string | null {
  const custom = customUrls?.[work.id];
  if (custom) {
    const safeCustom = normalizeSafeUrl(custom);
    if (safeCustom) return safeCustom;
  }
  return normalizeSafeUrl(work.url);
}
