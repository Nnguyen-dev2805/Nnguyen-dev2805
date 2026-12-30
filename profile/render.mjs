import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(ROOT, 'profile', 'config.json');
const AVATAR_GRID_PATH = path.join(ROOT, 'profile', 'avatar-grid.json');
const CARDS_DIR = path.join(ROOT, 'profile', 'cards');
const README_PATH = path.join(ROOT, 'README.md');
const PREVIEW_PATH = path.join(ROOT, 'profile', 'preview.html');

const FONT_SANS = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif';
const FONT_MONO = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';

// 5x7 pixel font for header name
const PIXEL_FONT = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000']
};

// Minimal brand icons (24x24 viewBox)
const LINK_ICONS = {
  linkedin: `<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>`,
  gmail: `<path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>`,
  facebook: `<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>`,
  youtube: `<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>`,
  github: `<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>`
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function slugify(str) {
  return String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function seededRand(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function renderHeaderSvg(config, theme, animate, avatarData) {
  const width = 900;
  const hasAvatar = Boolean(avatarData?.grid?.length);
  const height = hasAvatar ? 248 : 186;
  const radius = Number(config.header.radius ?? 6);
  const subtitle = String(config.header.subtitle || '').trim();
  const rects = [];
  const defs = [];
  const rnd = seededRand(String(config.header.pixelName || '').length * 97 + 11);

  if (hasAvatar) {
    const grid = avatarData.grid;
    const n = grid.length;
    const cell = 4.0;
    const gap = 0.9;
    const step = cell + gap;
    const avatarSize = n * step - gap;
    const ax = 28;
    const ay = (height - avatarSize) / 2;
    const shades = theme.avatarShades;

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const lv = grid[r][c];
        if (lv === 0) continue; // float portrait directly on GitHub README canvas
        const x = (ax + c * step).toFixed(1);
        const y = (ay + r * step).toFixed(1);
        const fill = shades[Math.min(lv, shades.length - 1)];
        const delay = ((r + c) * 0.028).toFixed(2);
        const cls = animate ? ' class="a pop"' : '';
        const style = animate ? ` style="animation-delay:${delay}s"` : '';
        rects.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="1" fill="${fill}"${cls}${style}/>`);
      }
    }

    const name = String(config.header.pixelName || config.username).toUpperCase();
    const sqSize = 8;
    const sqGap = 1.6;
    const pStep = sqSize + sqGap;
    const letterGap = 8;
    const spaceGap = 16;

    const litRects = [];
    let cursorX = 260;
    const startY = subtitle ? 64 : 74;
    const startX = cursorX;
    let totalColsWidth = 0;

    for (let i = 0; i < name.length; i++) {
      const ch = name[i];
      if (ch === ' ') {
        cursorX += spaceGap;
        continue;
      }
      const glyph = PIXEL_FONT[ch];
      if (!glyph) continue;
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 5; c++) {
          const on = glyph[r][c] === '1';
          const x = cursorX + c * pStep;
          const y = startY + r * pStep;
          const xs = x.toFixed(1);
          const ys = y.toFixed(1);
          const relCol = x - startX;
          if (relCol > totalColsWidth) totalColsWidth = relCol;

          rects.push(`<rect x="${xs}" y="${ys}" width="${sqSize}" height="${sqSize}" rx="1.8" fill="${theme.ramp[0]}"/>`);

          if (animate) {
            const noiseShade = theme.ramp[Math.floor(rnd() * 4)];
            const noiseDelay = (rnd() * 0.3).toFixed(2);
            if (noiseShade !== theme.ramp[0]) {
              rects.push(`<rect x="${xs}" y="${ys}" width="${sqSize}" height="${sqSize}" rx="1.8" fill="${noiseShade}" opacity="0" class="a noise" style="animation-delay:${noiseDelay}s"/>`);
            }
          }

          if (on) {
            const fill = r < 2 ? theme.ramp[4] : r < 5 ? theme.ramp[3] : theme.ramp[2];
            const delay = (1.6 + (relCol / 560) * 1.9).toFixed(2);
            const cls = animate ? ' class="a lit"' : '';
            const style = animate ? ` style="animation-delay:${delay}s"` : '';
            rects.push(`<rect x="${xs}" y="${ys}" width="${sqSize}" height="${sqSize}" rx="1.8" fill="${fill}"${cls}${style}/>`);
            litRects.push(`<rect x="${xs}" y="${ys}" width="${sqSize}" height="${sqSize}" rx="1.8"/>`);
          }
        }
      }
      cursorX += 5 * pStep - sqGap + letterGap;
    }

    const sweepDist = Math.round(totalColsWidth + 200);
    if (animate && litRects.length) {
      defs.push(
        `<linearGradient id="sweepGrad"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0.55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>`,
        `<clipPath id="nameClip">${litRects.join('')}</clipPath>`
      );
      rects.push(`<g clip-path="url(#nameClip)"><rect class="sweep" x="${startX - 140}" y="${startY}" width="120" height="${Math.ceil(7 * pStep)}" fill="url(#sweepGrad)" opacity="0"/></g>`);
    }

    const animCss = animate ? `
    <style>
      .a{animation-duration:13s;animation-iteration-count:infinite;animation-fill-mode:backwards;transform-box:fill-box;transform-origin:center}
      .pop{animation-name:pop}
      .noise{animation-name:noise}
      .lit{animation-name:lit}
      .sweep{animation:sweep 13s linear infinite}
      @keyframes pop{0%{opacity:0;transform:scale(0)}4%{opacity:1;transform:scale(1.18)}6%,88%{opacity:1;transform:scale(1)}93%,100%{opacity:0;transform:scale(0)}}
      @keyframes noise{0%,12%{opacity:1}23%,92%{opacity:0}100%{opacity:1}}
      @keyframes lit{0%{opacity:0}4%,88%{opacity:1}94%,100%{opacity:0}}
      @keyframes sweep{0%,34%{transform:translateX(0);opacity:1}54%{transform:translateX(${sweepDist}px);opacity:1}55%,100%{opacity:0}}
      @media (prefers-reduced-motion:reduce){.a,.sweep{animation:none!important;opacity:1!important;transform:none!important}.noise,.sweep{opacity:0!important}}
    </style>` : '';

    const roleY = subtitle ? 160 : 172;
    const subtitleSvg = subtitle
      ? `\n  <text x="260" y="185" font-family="${esc(FONT_MONO)}" font-size="13" fill="${theme.sub}">${esc(subtitle)}</text>`
      : '';

    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(config.header.fullName)} — ${esc(config.header.role)}">
  ${animCss}
  ${defs.length ? `<defs>${defs.join('')}</defs>` : ''}
  ${rects.join('\n  ')}
  <text x="260" y="${roleY}" font-family="${esc(FONT_SANS)}" font-size="18" font-weight="600" fill="${theme.text}">${esc(config.header.role)}</text>${subtitleSvg}
</svg>
`;
  }

  // Fallback without avatar photo
  const padX = 36;
  const name = String(config.header.pixelName || config.username).toUpperCase();
  const sqSize = 9;
  const sqGap = 2;
  const step = sqSize + sqGap;
  let cursorX = padX;
  for (let i = 0; i < name.length; i++) {
    const ch = name[i];
    if (ch === ' ') { cursorX += 20; continue; }
    const glyph = PIXEL_FONT[ch];
    if (!glyph) continue;
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 5; c++) {
        const on = glyph[r][c] === '1';
        const fill = on ? (r < 2 ? theme.ramp[4] : r < 5 ? theme.ramp[3] : theme.ramp[2]) : theme.ramp[0];
        rects.push(`<rect x="${cursorX + c * step}" y="${34 + r * step}" width="${sqSize}" height="${sqSize}" rx="2" fill="${fill}"/>`);
      }
    }
    cursorX += 5 * step - sqGap + 9;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(config.header.fullName)} — ${esc(config.header.role)}">
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" rx="10" fill="${theme.cardBg}" stroke="${theme.border}"/>
  ${rects.join('\n  ')}
  <text x="${padX}" y="136" font-family="${esc(FONT_SANS)}" font-size="16" font-weight="600" fill="${theme.text}">${esc(config.header.role)}</text>
  <text x="${padX}" y="159" font-family="${esc(FONT_MONO)}" font-size="12.5" fill="${theme.sub}">${esc(config.header.subtitle)}</text>
</svg>
`;
}

// Bare monochrome Primer Blue icon (no box, no border, no text)
function renderLinkSvg(link, theme) {
  const size = 22;
  const iconPath = LINK_ICONS[link.id] || LINK_ICONS.github;
  const fill = link.color || theme.accent;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" role="img" aria-label="${esc(link.label)}">
  <g fill="${esc(fill)}">${iconPath}</g>
</svg>
`;
}

function pictureTag(basePath, alt, widthAttr) {
  return `<picture><source media="(prefers-color-scheme: dark)" srcset="${basePath}-dark.svg"><source media="(prefers-color-scheme: light)" srcset="${basePath}-light.svg"><img alt="${esc(alt)}" src="${basePath}-dark.svg" width="${widthAttr}"></picture>`;
}

function buildReadme(config) {
  const lines = [
    pictureTag('profile/cards/header', `${config.header.fullName} — ${config.header.role}`, '100%'),
    '',
    '<p align="center">'
  ];
  const linksHtml = config.links.map(link => {
    const slug = slugify(link.id || link.label);
    return `<a href="${link.url}" title="${esc(link.label)}">${pictureTag(`profile/cards/link-${slug}`, link.label, '22')}</a>`;
  });
  lines.push(`  ${linksHtml.join('&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;')}`);
  lines.push('</p>');
  lines.push('');
  return lines.join('\n');
}

function buildPreviewHtml(config) {
  const renderSection = (mode) => {
    const isDark = mode === 'dark';
    const bg = isDark ? '#010409' : '#f6f8fa';
    const border = isDark ? '#30363d' : '#d0d7de';
    const text = isDark ? '#e6edf3' : '#1f2328';
    const sub = isDark ? '#8b949e' : '#656d76';

    const linkImgs = config.links.map(l =>
      `<a href="${esc(l.url)}" title="${esc(l.label)}" style="display:inline-flex;align-items:center"><img src="./cards/link-${slugify(l.id || l.label)}-${mode}.svg" alt="${esc(l.label)}" width="22" height="22" style="display:block"/></a>`
    ).join('\n          ');

    return `
      <section style="background:${bg};border:1px solid ${border};border-radius:12px;padding:24px;color:${text};margin-bottom:24px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;font-size:12px;color:${sub}">
          <strong>${isDark ? 'DARK MODE' : 'LIGHT MODE'} · GitHub README width (896px)</strong>
          <span>${esc(config.palette.name)}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:18px">
          <img src="./cards/header-${mode}.svg" alt="Header" style="width:100%;display:block"/>
          <div style="display:flex;justify-content:center;align-items:center;gap:28px">
            ${linkImgs}
          </div>
        </div>
      </section>`;
  };

  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Preview — ${esc(config.username)} Profile README</title>
  <style>
    body { margin: 0; padding: 24px; background: #0b0f14; font-family: ${FONT_SANS}; }
    .wrap { max-width: 896px; margin: 0 auto; }
  </style>
</head>
<body>
  <div class="wrap">
    ${renderSection('dark')}
    ${renderSection('light')}
  </div>
</body>
</html>
`;
}

async function renderIchibo(config) {
  const dir = 'profile/ichibo';
  const portfolio = esc(config.portfolio);
  const links = [{label:'Portfolio', url:config.portfolio}, ...['linkedin','gmail','youtube','facebook'].map(id=>config.links.find(link=>link.id===id))];
  const buttons = links.map(({label,url})=>{
    const width = label === 'Portfolio' ? 116 : 40;
    return `<a href="${esc(url)}" title="${label}"><img src="${dir}/icons/${label}.svg" width="${width}" height="40" alt="${label}"></a>`;
  }).join('&nbsp; ');
  const picture = [
    '<picture>',
    `<source media="(prefers-reduced-motion: reduce) and (max-width: 650px)" srcset="${dir}/compact-still.svg">`,
    `<source media="(prefers-reduced-motion: reduce)" srcset="${dir}/banner-still.svg">`,
    `<source media="(max-width: 650px)" srcset="${dir}/compact.svg">`,
    `<img src="${dir}/banner.svg" width="100%" alt="Nhất Nguyên — AI / LLM Engineer in Ho Chi Minh City, Vietnam. Meet ichibo. Open portfolio.">`,
    '</picture>'
  ].join('');
  const markup = `<a href="${portfolio}">${picture}</a>\n\n<p align="center">${buttons}</p>\n`;
  await fs.writeFile(README_PATH, markup);
  await fs.writeFile(PREVIEW_PATH, '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><base href="../"><main style="max-width:960px;margin:auto">'+markup+'</main>');
}

async function main() {
  const config = JSON.parse(await fs.readFile(CONFIG_PATH, 'utf8'));
  if (config.theme === 'ichibo') return renderIchibo(config);

  let avatarData = null;
  try {
    avatarData = JSON.parse(await fs.readFile(AVATAR_GRID_PATH, 'utf8'));
  } catch {
    avatarData = null;
  }

  await fs.mkdir(CARDS_DIR, { recursive: true });
  const existing = await fs.readdir(CARDS_DIR);
  for (const file of existing) {
    if (file.endsWith('.svg')) {
      await fs.unlink(path.join(CARDS_DIR, file));
    }
  }

  for (const mode of ['dark', 'light']) {
    const theme = config.palette[mode];
    await fs.writeFile(
      path.join(CARDS_DIR, `header-${mode}.svg`),
      renderHeaderSvg(config, theme, Boolean(config.animation.header), avatarData),
      'utf8'
    );
    for (const link of config.links) {
      await fs.writeFile(
        path.join(CARDS_DIR, `link-${slugify(link.id || link.label)}-${mode}.svg`),
        renderLinkSvg(link, theme),
        'utf8'
      );
    }
  }

  await fs.writeFile(README_PATH, buildReadme(config), 'utf8');
  await fs.writeFile(PREVIEW_PATH, buildPreviewHtml(config), 'utf8');

  const count = (await fs.readdir(CARDS_DIR)).filter(f => f.endsWith('.svg')).length;
  console.log(`Rendered ${count} SVG cards.`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
