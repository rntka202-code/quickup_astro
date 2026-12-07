/**
 * OG 이미지 · 로고 · 파비콘 · 앱 아이콘 생성 스크립트
 * 실행: npm run og   (결과물은 public/ 에 저장)
 */
import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
mkdirSync(pub, { recursive: true });

const Q = readFileSync(join(root, 'scripts', 'q-path.txt'), 'utf8').trim();
const FONT = "'Malgun Gothic','Apple SD Gothic Neo','Noto Sans KR','NanumGothic',sans-serif";

/* ── 아이콘 (빨간 라운드 사각형 + 흰색 Q) ── */
const iconSvg = (size, radius = 0.22) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EE4840"/><stop offset="1" stop-color="#FF8B74"/></linearGradient></defs>
  <rect width="100" height="100" rx="${radius * 100}" fill="url(#g)"/>
  <g transform="translate(22 23.4) scale(.56)"><path fill="#fff" fill-rule="evenodd" d="${Q}"/></g>
</svg>`;

writeFileSync(join(pub, 'favicon.svg'), iconSvg(64).trim() + '\n');
const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

const out = {
  'logo.png': await png(iconSvg(512), 512),
  'icon-512.png': await png(iconSvg(512), 512),
  'icon-192.png': await png(iconSvg(192), 192),
  'apple-touch-icon.png': await png(iconSvg(180, 0), 180),
  'icon-maskable-512.png': await png(iconSvg(512, 0), 512),
};
for (const [name, buf] of Object.entries(out)) writeFileSync(join(pub, name), buf);

/* favicon.ico (16/32/48 PNG 내장) */
const icoSizes = [16, 32, 48];
const icoPngs = await Promise.all(icoSizes.map((s) => png(iconSvg(s), s)));
const header = Buffer.alloc(6 + 16 * icoSizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = header.length;
icoSizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(icoPngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += icoPngs[i].length;
});
writeFileSync(join(pub, 'favicon.ico'), Buffer.concat([header, ...icoPngs]));

/* ── OG 이미지 1200×630 ── */
const W = 1200, H = 630;
const bg = await sharp(join(root, 'src/assets/img/01_back.png')).resize(W, H, { fit: 'cover', position: 'top' }).toBuffer();
const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E5392F" stop-opacity=".35"/><stop offset="1" stop-color="#E5392F" stop-opacity=".15"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#v)"/>
  <g transform="translate(80 78)">
    <g transform="scale(.62)"><path fill="#fff" fill-rule="evenodd" d="${Q}"/></g>
    <text x="80" y="47" font-family="Inter,'Segoe UI',Arial,sans-serif" font-weight="800" font-size="44" fill="#fff" letter-spacing="-1">QUICK UP</text>
  </g>
  <text x="80" y="300" font-family="${FONT}" font-weight="700" font-size="66" fill="#fff" letter-spacing="-2">광고비에 의존하지 않는</text>
  <text x="80" y="392" font-family="${FONT}" font-weight="700" font-size="78" fill="#fff" letter-spacing="-2">쿠팡 상위노출</text>
  <text x="80" y="478" font-family="${FONT}" font-weight="400" font-size="34" fill="#FFF3F0" letter-spacing="-1">유입 · 리뷰 · 구매 전환까지, 판매 성장 전략 설계 헬퍼 퀵업</text>
  <rect x="80" y="520" width="300" height="56" rx="28" fill="#fff"/>
  <text x="230" y="557" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="26" fill="#E5392F">무료 컨설팅 신청</text>
</svg>`;
// public/og-image.png 는 디자인 시안 이미지로 교체되어 있으므로 기본은 덮어쓰지 않음.
// 자동 생성 OG 이미지가 다시 필요하면: node scripts/make-og.mjs --og
if (process.argv.includes('--og')) {
  await sharp(bg)
    .composite([{ input: Buffer.from(overlay) }])
    .png({ compressionLevel: 9, palette: false })
    .toFile(join(pub, 'og-image.png'));
  console.log('✓ og-image.png 생성');
}

console.log('✓ public/ 에 logo.png, favicon.(svg|ico), apple-touch-icon.png, icon-*.png 생성 완료');
