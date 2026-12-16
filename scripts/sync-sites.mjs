import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, '..');
const PUBLIC_SITES_DIR = path.join(PROJECT_ROOT, 'public', 'sites');

// 5 个外部只读源目录/文件（脚本全过程仅执行只读复制，绝不写入任何源路径）
const SOURCES = {
  pickleball: 'C:\\Users\\54936\\Desktop\\匹克球游戏\\dist',
  smartRemote: 'C:\\Users\\54936\\Desktop\\AI交接\\REMOD_V5.0_工作区\\11_作品集交互网页\\dist',
  electronicFlower: 'D:\\反重力\\好创意\\tracks\\16_AI情感陪伴装置_息生_作品集终稿\\web',
  digitalTwin: 'D:\\反重力\\地图\\dist',
  aiPromptsHtml: 'C:\\Users\\54936\\Desktop\\index.html',
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function sleepSync(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    // 仅在 Windows 偶发 EBUSY 重试时短暂等待
  }
}

function copyFileWithRetry(srcPath, destPath) {
  const maxAttempts = 6;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      fs.copyFileSync(srcPath, destPath);
      return;
    } catch (err) {
      if ((err.code === 'EBUSY' || err.code === 'EPERM') && attempt < maxAttempts) {
        sleepSync(80 * attempt);
        continue;
      }
      throw err;
    }
  }
}

function syncDirInPlace(srcDir, destDir, options = {}) {
  const { excludeExt = [], onlyTopLevel = null } = options;
  ensureDir(destDir);

  const srcEntries = fs.readdirSync(srcDir, { withFileTypes: true });
  const keepNames = new Set();

  for (const entry of srcEntries) {
    if (onlyTopLevel && !onlyTopLevel.includes(entry.name)) {
      continue;
    }
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      keepNames.add(entry.name);
      syncDirInPlace(srcPath, destPath, { excludeExt });
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (excludeExt.includes(ext)) continue;
      keepNames.add(entry.name);
      const isTextBundle = /\.(html|css|js|json)$/i.test(entry.name);
      if (!isTextBundle && fs.existsSync(destPath)) {
        const srcStat = fs.statSync(srcPath);
        const destStat = fs.statSync(destPath);
        if (srcStat.size === destStat.size && Math.abs(srcStat.mtimeMs - destStat.mtimeMs) < 1000) {
          continue;
        }
      }
      copyFileWithRetry(srcPath, destPath);
      if (!isTextBundle) {
        const srcStat = fs.statSync(srcPath);
        fs.utimesSync(destPath, srcStat.atime, srcStat.mtime);
      }
    }
  }

  for (const destEntry of fs.readdirSync(destDir, { withFileTypes: true })) {
    if (!keepNames.has(destEntry.name)) {
      fs.rmSync(path.join(destDir, destEntry.name), {
        recursive: true,
        force: true,
        maxRetries: 8,
        retryDelay: 120,
      });
    }
  }
}

function walkFiles(dir) {
  const result = [];
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...walkFiles(full));
    } else if (entry.isFile()) {
      result.push(full);
    }
  }
  return result;
}

const INLINE_FAVICONS = {
  pickleball: `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%2338bdf8'/%3E%3Ccircle cx='16' cy='16' r='8' fill='%23d9ff3e'/%3E%3C/svg%3E" />`,
  'smart-remote': `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23f8fafc'/%3E%3Crect x='9' y='5' width='14' height='8' rx='3' fill='%2392b1a1'/%3E%3Ccircle cx='16' cy='21' r='4' fill='%233c6d8d'/%3E%3C/svg%3E" />`,
  'electronic-flower': `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%230d1014'/%3E%3Ccircle cx='16' cy='16' r='8' fill='none' stroke='%236ba6d6' stroke-width='2'/%3E%3Ccircle cx='16' cy='16' r='2.5' fill='%23d8aa63'/%3E%3C/svg%3E" />`,
  'digital-twin': `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%231d4ed8'/%3E%3Crect x='8' y='9' width='16' height='14' rx='3' fill='%2393c5fd'/%3E%3Ccircle cx='16' cy='16' r='3' fill='%23ffffff'/%3E%3C/svg%3E" />`,
  'ai-prompts': `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23e7e1d6'/%3E%3Crect x='6' y='6' width='20' height='20' rx='3' fill='none' stroke='%23946d3e' stroke-width='2.5'/%3E%3Ccircle cx='16' cy='16' r='4.5' fill='%23946d3e'/%3E%3C/svg%3E" />`,
};

function ensureInlineFavicon(html, siteKey) {
  if (/<link\b[^>]*\brel=["'](?:shortcut\s+)?icon["']/i.test(html)) {
    return html;
  }
  const iconTag = INLINE_FAVICONS[siteKey] || INLINE_FAVICONS.pickleball;
  if (/<\/head>/i.test(html)) {
    return html.replace(/<\/head>/i, `    ${iconTag}\n  </head>`);
  }
  return `${iconTag}\n${html}`;
}

function rewriteTemplateCssUrls(js) {
  const prefix = '`url(${';
  let out = '';
  let pos = 0;
  let count = 0;

  while (true) {
    const start = js.indexOf(prefix, pos);
    if (start === -1) {
      out += js.slice(pos);
      break;
    }

    // 扫描匹配的 ${ ... } 结束大括号（支持嵌套 {}）
    let i = start + prefix.length;
    let depth = 1;
    let inSingle = false;
    let inDouble = false;
    let inBacktick = false;
    let escaped = false;

    while (i < js.length && depth > 0) {
      const ch = js[i];
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (inSingle) {
        if (ch === "'") inSingle = false;
      } else if (inDouble) {
        if (ch === '"') inDouble = false;
      } else if (inBacktick) {
        if (ch === '`') inBacktick = false;
      } else if (ch === "'") {
        inSingle = true;
      } else if (ch === '"') {
        inDouble = true;
      } else if (ch === '`') {
        inBacktick = true;
      } else if (ch === '{') {
        depth++;
      } else if (ch === '}') {
        depth--;
        if (depth === 0) break;
      }
      i++;
    }

    if (depth !== 0 || js.slice(i, i + 3) !== '})`') {
      out += js.slice(pos, start + prefix.length);
      pos = start + prefix.length;
      continue;
    }

    const expr = js.slice(start + prefix.length, i);
    out += js.slice(pos, start);
    if (expr.includes('document.baseURI') || expr.includes('new URL(')) {
      out += js.slice(start, i + 3);
    } else {
      out += `\`url(\${((u)=>u?new URL(u,document.baseURI).href:"")(${expr})})\``;
      count++;
    }
    pos = i + 3;
  }

  return { code: out, count };
}

function syncPickleball() {
  const src = SOURCES.pickleball;
  const dest = path.join(PUBLIC_SITES_DIR, 'pickleball');
  if (!fs.existsSync(src)) {
    throw new Error(`找不到源目录: ${src}`);
  }
  syncDirInPlace(src, dest);

  // 1. 重写副本 index.html 并确保内联 favicon 存在（防止浏览器请求 /favicon.ico 404）
  const htmlPath = path.join(dest, 'index.html');
  let html = fs.readFileSync(htmlPath, 'utf8');
  html = html
    .replaceAll('"/fonts/', '"./fonts/')
    .replaceAll("'/fonts/", "'./fonts/")
    .replaceAll('"/assets/', '"./assets/')
    .replaceAll("'/assets/", "'./assets/");
  html = ensureInlineFavicon(html, 'pickleball');
  fs.writeFileSync(htmlPath, html, 'utf8');

  // 2. 重写副本 assets/*.css 和 assets/*.js
  const stats = {
    cssUrlRewrites: 0,
    jsRootLiteralRewrites: 0,
    jsBaseEndsWithRewrites: 0,
    jsCssVarUrlRewrites: 0,
  };
  const assetsDir = path.join(dest, 'assets');
  if (fs.existsSync(assetsDir)) {
    for (const file of walkFiles(assetsDir)) {
      if (file.endsWith('.css')) {
        let css = fs.readFileSync(file, 'utf8');
        css = css
          .replace(/url\(\s*\/(textures|fonts|concepts|models|assets)\//g, () => {
            stats.cssUrlRewrites++;
            return 'url(../';
          });
        // 上面需要保留捕获组 $1，重新精准写一次（先回退再分别计数替换）
        css = fs.readFileSync(file, 'utf8');
        stats.cssUrlRewrites = 0;
        css = css
          .replace(/url\(\s*\/(textures|fonts|concepts|models|assets)\//g, (_, dir) => {
            stats.cssUrlRewrites++;
            return `url(../${dir}/`;
          })
          .replace(/url\(\s*(['"])\/(textures|fonts|concepts|models|assets)\//g, (_, q, dir) => {
            stats.cssUrlRewrites++;
            return `url(${q}../${dir}/`;
          });
        fs.writeFileSync(file, css, 'utf8');
      } else if (file.endsWith('.js')) {
        let js = fs.readFileSync(file, 'utf8');
        // 2a. 修复 Vite BASE_URL 编译残留表达式: "/".endsWith("/")?"/":"//" -> "./"
        js = js.replace(
          /(['"])\/\1\.endsWith\(\s*(['"])\/\2\s*\)\s*\?\s*(['"])\/\3\s*:\s*(['"])\/\/\4/g,
          () => {
            stats.jsBaseEndsWithRewrites++;
            return '"./"';
          }
        );
        // 2b. 重写根绝对字面量: "/models/、`/models/、"/textures/ 等 -> ./models/、./textures/
        js = js.replace(
          /(['"`])\/(models|textures|concepts|fonts|assets)\//g,
          (_, quote, dir) => {
            stats.jsRootLiteralRewrites++;
            return `${quote}./${dir}/`;
          }
        );
        // 2c. 修复 JS 注入到内联 CSS 自定义属性的 `url(${expr})`，基于 document.baseURI 解析，防止 CSS var() 在 assets/ 下解析错位
        const urlRewritten = rewriteTemplateCssUrls(js);
        js = urlRewritten.code;
        stats.jsCssVarUrlRewrites += urlRewritten.count;
        fs.writeFileSync(file, js, 'utf8');
      }
    }
  }
  console.log(
    `[pickleball] 路径重写完成: CSS url()=${stats.cssUrlRewrites} 处, JS 根字面量=${stats.jsRootLiteralRewrites} 处, JS BASE_URL endsWith("/")=${stats.jsBaseEndsWithRewrites} 处, JS 内联 CSS url(\${...})=${stats.jsCssVarUrlRewrites} 处`
  );
}

function syncSmartRemote() {
  const src = SOURCES.smartRemote;
  const dest = path.join(PUBLIC_SITES_DIR, 'smart-remote');
  if (!fs.existsSync(src)) {
    throw new Error(`找不到源目录: ${src}`);
  }
  syncDirInPlace(src, dest);

  // 移除 Google Fonts 外链 <link> 标签（支持跨行属性），保留本地字体回退栈并补齐内联 favicon
  const htmlPath = path.join(dest, 'index.html');
  let html = fs.readFileSync(htmlPath, 'utf8');
  html = html.replace(
    /[ \t]*<link\b[^>]*href=["']https?:\/\/fonts\.(?:googleapis|gstatic)\.com[^"']*["'][^>]*>\r?\n?/gi,
    ''
  );
  html = ensureInlineFavicon(html, 'smart-remote');
  fs.writeFileSync(htmlPath, html, 'utf8');
}

function syncElectronicFlower() {
  const src = SOURCES.electronicFlower;
  const dest = path.join(PUBLIC_SITES_DIR, 'electronic-flower');
  const optimizedHeroWebp = path.join(dest, 'assets', 'pf_01_hero_right.webp');
  if (fs.existsSync(optimizedHeroWebp) && !process.argv.includes('--force-flower')) {
    console.log(
      '[electronic-flower] 已检测到 WebP 轻量化与移动端适配版本（0.74 MB），跳过原始 19.49 MB PNG 覆盖（如需强行重同步请加 --force-flower）'
    );
    return;
  }
  if (!fs.existsSync(src)) {
    throw new Error(`找不到源目录: ${src}`);
  }
  syncDirInPlace(src, dest, {
    onlyTopLevel: ['index.html', 'css', 'js', 'assets'],
    excludeExt: ['.bat'],
  });
  const htmlPath = path.join(dest, 'index.html');
  const html = ensureInlineFavicon(fs.readFileSync(htmlPath, 'utf8'), 'electronic-flower');
  fs.writeFileSync(htmlPath, html, 'utf8');
}

function syncDigitalTwin() {
  const src = SOURCES.digitalTwin;
  const dest = path.join(PUBLIC_SITES_DIR, 'digital-twin');
  if (!fs.existsSync(src)) {
    throw new Error(`找不到源目录: ${src}`);
  }
  syncDirInPlace(src, dest);

  const htmlPath = path.join(dest, 'index.html');
  let html = fs.readFileSync(htmlPath, 'utf8');
  html = html
    .replaceAll('"/assets/', '"./assets/')
    .replaceAll("'/assets/", "'./assets/");
  html = ensureInlineFavicon(html, 'digital-twin');
  fs.writeFileSync(htmlPath, html, 'utf8');
}

function syncAiPrompts() {
  const srcFile = SOURCES.aiPromptsHtml;
  const dest = path.join(PUBLIC_SITES_DIR, 'ai-prompts');
  ensureDir(dest);
  if (fs.existsSync(srcFile)) {
    // 清理此前临时生成的占位文件，仅保留用户真实云端下载的《白屿收藏馆 · ISLE BLANC》单页应用
    for (const entry of fs.readdirSync(dest, { withFileTypes: true })) {
      if (entry.name !== 'index.html') {
        fs.rmSync(path.join(dest, entry.name), { recursive: true, force: true });
      }
    }
    let html = fs.readFileSync(srcFile, 'utf8');
    html = ensureInlineFavicon(html, 'ai-prompts');
    fs.writeFileSync(path.join(dest, 'index.html'), html, 'utf8');
    console.log('[ai-prompts] 已同步用户真实作品《白屿收藏馆 · ISLE BLANC》(c:\\Users\\54936\\Desktop\\index.html)');
  }
}

function verifyRelativePathsAndExternalFonts() {
  const sites = ['pickleball', 'smart-remote', 'electronic-flower', 'digital-twin', 'ai-prompts'];
  const forbiddenPatterns = [
    { name: 'root-absolute quoted path', regex: /(['"`])\/(?:assets|models|textures|concepts|fonts)\//g },
    { name: 'CSS url(/...) root path', regex: /url\(\s*['"]?\/(?:assets|models|textures|concepts|fonts|css|js)\//g },
    { name: 'Vite BASE_URL root-slash endsWith("/")', regex: /(['"])\/\1\.endsWith\(\s*(['"])\/\2\s*\)/g },
    { name: 'Google Fonts link', regex: /fonts\.(?:googleapis|gstatic)\.com/gi },
  ];

  const violations = [];
  for (const site of sites) {
    const siteDir = path.join(PUBLIC_SITES_DIR, site);
    const indexHtmlPath = path.join(siteDir, 'index.html');
    if (!fs.existsSync(siteDir) || !fs.existsSync(indexHtmlPath)) {
      violations.push(`[${site}] 缺少 index.html`);
      continue;
    }
    const indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
    if (!/<link\b[^>]*\brel=["'](?:shortcut\s+)?icon["']/i.test(indexHtml)) {
      violations.push(`[${site}] index.html 缺少内联 <link rel="icon">（将触发 /favicon.ico 404）`);
    }
    const textFiles = walkFiles(siteDir).filter((f) => /\.(html|css|js|json)$/i.test(f));
    for (const file of textFiles) {
      const content = fs.readFileSync(file, 'utf8');
      for (const rule of forbiddenPatterns) {
        rule.regex.lastIndex = 0;
        const match = rule.regex.exec(content);
        if (match) {
          violations.push(
            `[${site}] ${path.relative(PUBLIC_SITES_DIR, file)} 命中禁用模式 (${rule.name}): ${match[0]}`
          );
        }
      }
      if (file.endsWith('.js')) {
        const stripped = content.replace(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/g, '');
        const unresolvedUrlRe = /`url\(\$\{(?!\(\(u\)=>u\?new URL\(u,document\.baseURI\)|m\.image)/g;
        const unresolvedMatch = unresolvedUrlRe.exec(stripped);
        if (unresolvedMatch) {
          violations.push(
            `[${site}] ${path.relative(PUBLIC_SITES_DIR, file)} 存在未基于 document.baseURI 解析的 JS 内联 CSS url(\${...})`
          );
        }
      }
    }
  }

  if (violations.length > 0) {
    throw new Error(`路径与外链扫描失败:\n${violations.join('\n')}`);
  }
}

function verifyAiPromptsSafety() {
  const aiDir = path.join(PUBLIC_SITES_DIR, 'ai-prompts');
  if (!fs.existsSync(aiDir)) {
    throw new Error(`缺少目录: ${aiDir}`);
  }
  const blacklist = [
    /\bnude\b/i,
    /\bnsfw\b/i,
    /\bboobs?\b/i,
    /\bbigboobs\b/i,
    /\bbreast\b/i,
    /\blingerie\b/i,
    /\bbikini\b/i,
    /\bsexy\b/i,
    /\berotic\b/i,
    /\bporn\b/i,
    /\bfetish\b/i,
    /性感/,
    /诱惑/,
    /少妇/,
    /走光/,
    /裸/,
    /情趣/,
    /亵/,
    /魅惑/,
    /撩人/,
    /丰满/,
    /大长腿/,
    /浴袍/,
    /睡衣/,
    /丝袜/,
    /抹胸/,
    /前凸后翘/,
    /乳/,
    /臀/,
    /胸/,
  ];

  const hits = [];
  for (const file of walkFiles(aiDir)) {
    const text = fs.readFileSync(file, 'utf8');
    for (const pattern of blacklist) {
      const m = text.match(pattern);
      if (m) {
        hits.push(`${path.relative(PUBLIC_SITES_DIR, file)} 命中敏感词: "${m[0]}"`);
      }
    }
  }

  if (hits.length > 0) {
    throw new Error(`ai-prompts 内容合规扫描失败:\n${hits.join('\n')}`);
  }
}

function summarizeSites() {
  const sites = ['pickleball', 'smart-remote', 'electronic-flower', 'digital-twin', 'ai-prompts'];
  console.log('\n=== 5 大子站集成统计 ===');
  for (const site of sites) {
    const dir = path.join(PUBLIC_SITES_DIR, site);
    const files = walkFiles(dir);
    const totalBytes = files.reduce((acc, f) => acc + fs.statSync(f).size, 0);
    const sizeMB = (totalBytes / (1024 * 1024)).toFixed(2);
    console.log(`- ${site.padEnd(18)} | ${String(files.length).padStart(4)} 个文件 | ${sizeMB.padStart(7)} MB`);
  }
}

function main() {
  console.log('开始从只读源目录同步子站至 public/sites/ ...');
  syncPickleball();
  syncSmartRemote();
  syncElectronicFlower();
  syncDigitalTwin();
  syncAiPrompts();

  verifyRelativePathsAndExternalFonts();
  summarizeSites();

  console.log('\n[PASS] 全部 5 个子站同步完成：零根绝对路径残留、零 Google Fonts 外链。');
}

main();
