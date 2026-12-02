import sharp from 'sharp';
import { PRICING_PACKAGES, MODULAR_FEATURES, DIGITAL_INVITATION_SERVICES } from '../../lib/pricing.ts';
import { PRICING_BUNDLES } from '../../lib/pricing-bundles.ts';

const W = 1800;
const ink = '#21172f', purple = '#6b2ac9', muted = '#594765';
const parts: string[] = [];
const esc = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function text(s: string, x: number, y: number, size = 26, color = ink, family = 'Arial', extra = '') {
  parts.push(`<text x="${x}" y="${y}" font-family="${family}" font-size="${size}" fill="${color}" ${extra}>${esc(s)}</text>`);
}
function rect(x: number, y: number, w: number, h: number, fill = '#ffffff', stroke = '#ded4ef') {
  parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`);
}
function line(x: number, y: number, width: number) {
  parts.push(`<path d="M${x} ${y}h${width}" stroke="#ded4ef"/>`);
}
function wrap(s: string, max: number) {
  const lines: string[] = []; let row = '';
  for (const word of s.split(' ')) {
    if (row && (row + ' ' + word).length > max) { lines.push(row); row = word; }
    else row += (row ? ' ' : '') + word;
  }
  if (row) lines.push(row);
  return lines;
}
function heading(label: string, y: number, subtitle: string) {
  text(label, 80, y, 53, purple, 'Georgia');
  text(subtitle, 80, y + 46, 25, muted);
}

text('MODERN INVITES', 80, 95, 27, purple, 'Arial', 'letter-spacing="7"');
text('An invitation to celebrate.', 80, 190, 76, ink, 'Georgia');
text('Packages & pricing', 80, 257, 43, purple, 'Georgia', 'font-style="italic"');
text('Personalized digital invitations for your special moments.', 80, 311, 27, muted);
line(80, 350, 1640);
heading('Website invitation packages', 430, 'Compare every included feature. All prices are in Philippine pesos (PHP).');

const top = 530, cardWidth = 528;
const cardContents = PRICING_PACKAGES.map((p) => {
  const rows = p.features.map(f => ({ lines: wrap(f, 34), note: p.featureNotes?.[f] }));
  return { p, rows, height: 300 + rows.reduce((h, r) => h + r.lines.length * 33 + (r.note ? 29 : 0) + 23, 0) };
});
const cardHeight = Math.max(...cardContents.map(c => c.height));
cardContents.forEach(({ p, rows }, i) => {
  const x = 80 + i * 556;
  rect(x, top, cardWidth, cardHeight, p.featured ? '#f0e9ff' : '#ffffff', p.featured ? purple : '#ded4ef');
  text(p.featured ? 'MOST LOVED' : 'WEBSITE INVITATION', x + 32, top + 49, 19, purple, 'Arial', 'letter-spacing="3"');
  text(p.name, x + 32, top + 113, 48, ink, 'Georgia');
  text('₱' + p.price, x + 32, top + 193, 64, purple, 'Georgia');
  line(x + 32, top + 233, cardWidth - 64);
  let y = top + 284;
  rows.forEach(({ lines, note }) => {
    text('•', x + 30, y, 25, purple);
    lines.forEach(row => { text(row, x + 55, y, 25); y += 33; });
    if (note) { text(note, x + 55, y - 2, 21, muted); y += 29; }
    y += 23;
  });
});
let y = top + cardHeight + 54;
text('Turnaround and revision timing vary with complexity and workload. Schedule confirmed before work begins.', 900, y, 23, muted, 'Arial', 'text-anchor="middle"');
y += 108;
const addOnsStart = { index: parts.length, y: y - 60 };
heading('Add-ons for Classic', y, 'Your essentials are included. Add the extras you need.');
y += 91;
const groupTop = y;
let groupBottom = y;
(['design', 'guests'] as const).forEach((category, i) => {
  const x = 80 + i * 834;
  const features = MODULAR_FEATURES.filter(f => f.category === category);
  const rows = features.map(f => ({ f, lines: wrap(f.name, 38) }));
  const h = 132 + rows.reduce((h, { f, lines }) => h + Math.max(70, lines.length * 32 + (f.note ? 29 : 0) + 28), 0);
  rect(x, groupTop, 806, h, '#f6f3ff');
  text(i === 0 ? 'Design & story' : 'Guests & details', x + 30, groupTop + 63, 38, purple, 'Georgia');
  let rowY = groupTop + 123;
  rows.forEach(({ f, lines }) => {
    lines.forEach((row, j) => text(row, x + 30, rowY + j * 32, 25));
    text('₱' + f.price, x + 776, rowY, 27, purple, 'Arial', 'text-anchor="end" font-weight="bold"');
    if (f.note) text(f.note, x + 30, rowY + lines.length * 32, 21, muted);
    const rowHeight = Math.max(70, lines.length * 32 + (f.note ? 29 : 0) + 28);
    if (f !== features[features.length - 1]) line(x + 30, rowY + rowHeight - 29, 746);
    rowY += rowHeight;
  });
  groupBottom = Math.max(groupBottom, groupTop + h);
});
y = groupBottom + 100;
heading('Digital invitations', y, 'More ways to share your celebration.');
y += 96;
DIGITAL_INVITATION_SERVICES.forEach(s => {
  text(s.name, 80, y, 28);
  text('₱' + s.price, 1720, y, 30, purple, 'Arial', 'text-anchor="end" font-weight="bold"');
  line(80, y + 25, 1640); y += 78;
});
text('Invitation layout varies by number of pages.', 80, y - 8, 23, muted);
y += 94;
const bundlesStart = { index: parts.length, y: y - 60 };
heading('Bundle deals', y, 'Save ₱100 on each bundle below.');
y += 95;
PRICING_BUNDLES.forEach(bundle => {
  const label = bundle.packageName + ' + ' + bundle.addOns.map(a => a.name).join(' + ');
  const rows = wrap(label, 80);
  const h = Math.max(122, rows.length * 34 + 53);
  rect(80, y - 33, 1640, h, '#f0e9ff');
  rows.forEach((row, i) => text(row, 110, y + i * 34 + 12, 26));
  text('₱' + bundle.price.toLocaleString('en-US'), 1690, y + 13, 36, purple, 'Georgia', 'text-anchor="end"');
  text('Separate: ₱' + bundle.separatePrice.toLocaleString('en-US'), 1690, y + 52, 22, muted, 'Arial', 'text-anchor="end"');
  y += h + 18;
});
y += 46;
line(80, y, 1640);
text('MODERN INVITES', 80, y + 58, 24, purple, 'Arial', 'letter-spacing="5"');
text('Thoughtfully made for your celebration.', 1720, y + 58, 25, muted, 'Georgia', 'text-anchor="end" font-style="italic"');
const height = y + 103;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${height}"><rect width="100%" height="100%" fill="#faf8ff"/>${parts.join('')}</svg>`;
await sharp(Buffer.from(svg)).jpeg({ quality: 94, chromaSubsampling: '4:4:4' }).toFile('outputs/pricing/modern-invites-pricing.jpg');
await sharp(Buffer.from(svg)).resize({ width: 900 }).png().toFile('outputs/pricing/pricing-preview.png');
const sections = [
  { name: '01-packages', start: 0, end: addOnsStart.index, offset: 0, height: addOnsStart.y + 35 },
  { name: '02-add-ons-and-digital', start: addOnsStart.index, end: bundlesStart.index, offset: addOnsStart.y, height: bundlesStart.y - addOnsStart.y + 170 },
  { name: '03-bundles', start: bundlesStart.index, end: parts.length, offset: bundlesStart.y, height: height - bundlesStart.y + 110 },
];
for (const [i, section] of sections.entries()) {
  const header = i === 0 ? '' : `<text x="80" y="75" font-family="Arial" font-size="26" fill="${purple}" letter-spacing="6">MODERN INVITES</text><text x="1720" y="75" font-family="Arial" font-size="23" fill="${muted}" text-anchor="end">All prices in Philippine pesos (PHP)</text>`;
  const sectionSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${section.height}"><rect width="100%" height="100%" fill="#faf8ff"/>${header}<g transform="translate(0 ${i === 0 ? 0 : 110 - section.offset})">${parts.slice(section.start, section.end).join('')}</g></svg>`;
  await sharp(Buffer.from(sectionSvg)).jpeg({ quality: 94, chromaSubsampling: '4:4:4' }).toFile(`outputs/pricing/${section.name}.jpg`);
  await sharp(Buffer.from(sectionSvg)).resize({ width: 900 }).png().toFile(`outputs/pricing/${section.name}-preview.png`);
}
await import('./export-bundles.mts');
console.log(JSON.stringify({ width: W, height, packages: PRICING_PACKAGES.length, addOns: MODULAR_FEATURES.length, digitalServices: DIGITAL_INVITATION_SERVICES.length, bundles: PRICING_BUNDLES.length }));
