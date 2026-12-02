import sharp from 'sharp';
import { PRICING_BUNDLES } from '../../lib/pricing-bundles.ts';

const purple = '#6b2ac9';
const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const peso = (n: number) => '₱' + n.toLocaleString('en-US');
const parts: string[] = [];
function text(label: string, x: number, y: number, size: number, extra = '') {
  parts.push(`<text x="${x}" y="${y}" font-family="Arial" font-size="${size}" fill="${purple}" ${extra}>${escape(label)}</text>`);
}
parts.push('<rect width="2000" height="1120" fill="#e1dcf9"/><rect x="40" y="36" width="1920" height="1040" rx="24" fill="#f6f3ff" stroke="#ded4ef"/>');
parts.push(`<text x="1000" y="132" text-anchor="middle" font-family="Georgia" font-size="52" fill="${purple}">Bundle deals</text>`);
text('Save more when you bundle', 1000, 180, 25, 'text-anchor="middle"');
parts.push('<path d="M90 225H1910" stroke="#d8c8f4"/>');
PRICING_BUNDLES.forEach((bundle, index) => {
  const top = 245 + index * 195;
  const label = bundle.packageName + ' + ' + bundle.addOns.map(a => a.name).join(' + ');
  const rows: string[] = []; let row = '';
  for (const word of label.split(' ')) {
    if (row && (row + ' ' + word).length > 104) { rows.push(row); row = word; }
    else row += (row ? ' ' : '') + word;
  }
  if (row) rows.push(row);
  rows.forEach((label, i) => text(label, 90, top + 100 - (rows.length - 1) * 18 + i * 36, 25));
  text(peso(bundle.price), 1910, top + 65, 34, 'text-anchor="end" font-weight="bold"');
  parts.push(`<text x="1910" y="${top + 109}" text-anchor="end" font-family="Arial" font-size="23" fill="#412c4b">Separate total <tspan text-decoration="line-through">${peso(bundle.separatePrice)}</tspan></text>`);
  text('Save ' + peso(bundle.savings), 1910, top + 146, 24, 'text-anchor="end"');
  if (index < PRICING_BUNDLES.length - 1) parts.push(`<path d="M90 ${top + 184}H1910" stroke="#d8c8f4" stroke-dasharray="4 4"/>`);
});
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="1120">${parts.join('')}</svg>`;
await sharp(Buffer.from(svg)).jpeg({quality: 94, chromaSubsampling: '4:4:4'}).toFile('outputs/pricing/03-bundles.jpg');
await sharp(Buffer.from(svg)).resize({width: 1200}).png().toFile('outputs/pricing/03-bundles-preview.png');
