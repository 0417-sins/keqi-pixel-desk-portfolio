import { DESK_WORKS, type WorkId } from '../data/deskWorks';

const HASH_PREFIX = '#/work/';

/**
 * 从地址栏 hash（如 #/work/smart-remote）解析站内浏览页作品 ID。
 * 仅允许 openMode === 'in-site' 的作品进入站内浏览页；匹克球游戏保持独立网站跳转。
 */
export function parseInSiteWorkHash(hash: string): WorkId | null {
  const cleaned = hash.trim();
  if (!cleaned.startsWith(HASH_PREFIX)) return null;
  const candidate = cleaned.slice(HASH_PREFIX.length).split(/[/?&]/)[0];
  const matched = DESK_WORKS.find((w) => w.id === candidate && w.openMode === 'in-site');
  return matched ? matched.id : null;
}

export function formatInSiteWorkHash(id: WorkId): string {
  return `${HASH_PREFIX}${id}`;
}
