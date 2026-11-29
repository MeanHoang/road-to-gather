// Kiểm tra trang /lo-trinh bằng Chrome thật: bản đồ, đổi ngày, bấm điểm trên bản đồ, không lỗi runtime.
import {chromium} from '@playwright/test';
const base = process.env.BASE || 'http://localhost:5173';
const shots = process.env.SHOTS || '';
const errors = [];
const browser = await chromium.launch({channel: 'chrome'});
for (const [name, viewport] of [['desktop', {width: 1366, height: 800}], ['mobile', {width: 390, height: 780}]]) {
  const page = await browser.newPage({viewport});
  page.on('pageerror', e => errors.push(name + ' ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/tile\.openstreetmap|ERR_|Failed to load resource/.test(m.text())) errors.push(name + ' console: ' + m.text()); });
  await page.goto(base + '/lo-trinh', {waitUntil: 'networkidle'});
  const check = (ok, msg) => { if (!ok) errors.push(`${name}: ${msg}`); };
  check(await page.locator('.leaflet-container').count() === 1, 'không có bản đồ');
  const noOverflow = async l => check(!(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), l + ' tràn ngang');
  for (const [label, must, file] of [['Hà Giang Loop', 'Sông Nho Quế', 'all'], ['Tối 31/12', 'TP Hà Giang', 'd0'], ['Ngày 1', 'Dốc Thẩm Mã', 'd1'], ['Ngày 2', 'Bản Lô Lô Chải', 'd2'], ['Ngày 3', 'Cổng Trời Quản Bạ', 'd3']]) {
    await page.getByRole('button', {name: label}).click(); await page.waitForTimeout(1500);
    check((await page.locator('.pin-label').allInnerTexts()).some(x => x.includes(must)), label + ' thiếu điểm ' + must);
    check(await page.locator('path.leaflet-interactive').count() >= 1, label + ' thiếu đường đi');
    await noOverflow(label);
    if (shots) await page.screenshot({path: `${shots}/${name}-${file}.png`});
  }
  await page.getByRole('button', {name: 'Hà Giang Loop'}).click(); await page.waitForTimeout(800);
  const ids = await page.locator('.leaflet-marker-icon').count();
  for (let i = 0; i < ids; i++) {
    await page.locator('.leaflet-marker-icon').nth(i).dispatchEvent('click');
    const panel = page.locator('.t-panel');
    check(await panel.count() === 1, 'không mở khung chi tiết ' + i);
    const text = await panel.innerText();
    if (/Mã Pí Lèng Panorama|Cột cờ Lũng Cú/.test(text)) check(await panel.locator('.t-thumbs button').count() >= 4, 'thiếu ảnh check-in trong dải ảnh');
    for (const thumb of await panel.locator('.t-thumbs button').all()) { await thumb.click(); await panel.locator('figure img').evaluate(e => e.complete || new Promise(r => { e.onload = e.onerror = r; })); check(await panel.locator('figure img').evaluate(e => e.naturalWidth > 0), 'ảnh xem trước hỏng'); }
    if (shots && /Mã Pí Lèng Panorama/.test(text)) { await panel.locator('.t-thumbs button').first().click(); await page.waitForTimeout(1200); await page.screenshot({path: `${shots}/${name}-mapileng.png`}); }
    check(/Ở đâu/i.test(text) && /Làm gì/i.test(text) && /Nên đến khi nào/i.test(text), 'khung thiếu mục ' + text.slice(0, 40));
    for (const img of await panel.locator('img').all()) { await img.evaluate(e => e.complete || new Promise(r => { e.onload = e.onerror = r; })); check(await img.evaluate(e => e.naturalWidth > 0), 'ảnh hỏng ' + await img.getAttribute('src')); }
    if (shots && /Phố cổ Đồng Văn/.test(text)) { await page.waitForTimeout(1200); await page.screenshot({path: `${shots}/${name}-panel.png`}); }
    await noOverflow('khung ' + i);
  }
  await page.keyboard.press('Escape');
  check(await page.locator('.t-panel').count() === 0, 'Esc không đóng khung');
  await page.close();
}
await browser.close();
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('trip-browser: OK');
