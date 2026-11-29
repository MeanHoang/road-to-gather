// Tạo src/trip/routes.json: đường đi thật (hình học + km) giữa các điểm dừng liên tiếp, lấy từ OSRM (dữ liệu OpenStreetMap).
// Chạy: node scripts/build-route.mjs   (cần mạng; chỉ gửi tọa độ điểm dừng, không có dữ liệu cá nhân)
import {readFileSync, writeFileSync} from 'node:fs';
import {allStopLists, places} from '../src/trip/itinerary.js';

const pairs = new Map();
for (const stops of allStopLists) for (let i = 1; i < stops.length; i++) {
  const a = stops[i - 1].place, b = stops[i].place;
  if (a !== b) pairs.set(`${a}>${b}`, [a, b]);
}

// Ramer–Douglas–Peucker đơn giản để giảm số điểm vẽ.
function simplify(points, tol) {
  if (points.length < 3) return points;
  const keep = new Uint8Array(points.length); keep[0] = keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  while (stack.length) {
    const [s, e] = stack.pop(); let max = 0, idx = -1;
    const [ax, ay] = points[s], [bx, by] = points[e]; const dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy;
    for (let i = s + 1; i < e; i++) {
      const [px, py] = points[i]; let t = len ? ((px - ax) * dx + (py - ay) * dy) / len : 0; t = Math.max(0, Math.min(1, t));
      const d = Math.hypot(px - (ax + t * dx), py - (ay + t * dy)); if (d > max) { max = d; idx = i; }
    }
    if (max > tol && idx > 0) { keep[idx] = 1; stack.push([s, idx], [idx, e]); }
  }
  return points.filter((_, i) => keep[i]);
}

// Điểm ép đường đi qua (không phải điểm dừng): về Yên Minh theo ĐT176 qua Mậu Duệ để vòng loop không quay ngược qua Đồng Văn.
const VIA = {'meovac>yenminh': [[23.0655917, 105.2377382]]};
const out = {};
for (const [key, [a, b]] of pairs) {
  const A = places[a], B = places[b];
  const url = `https://router.project-osrm.org/route/v1/driving/${[[A.lat, A.lon], ...(VIA[key] || []), [B.lat, B.lon]].map(([la, lo]) => `${lo},${la}`).join(';')}?overview=full&geometries=geojson`;
  let data;
  for (let attempt = 0; attempt < 4; attempt++) {
    try { const res = await fetch(url, {headers: {'User-Agent': 'trip-planner-route-builder/1.0'}}); data = await res.json(); if (data.code === 'Ok') break; } catch {}
    await new Promise(r => setTimeout(r, 1500));
  }
  if (!data || data.code !== 'Ok') throw new Error('OSRM lỗi ở chặng ' + key);
  const r = data.routes[0];
  const pts = simplify(r.geometry.coordinates.map(([lon, lat]) => [lat, lon]), 0.00015).map(([lat, lon]) => [+lat.toFixed(5), +lon.toFixed(5)]);
  out[key] = {km: +(r.distance / 1000).toFixed(1), osrmMinutes: Math.round(r.duration / 60), points: pts};
  console.log(key.padEnd(24), out[key].km.toString().padStart(6), 'km', 'OSRM', out[key].osrmMinutes, 'phút', pts.length, 'điểm');
  await new Promise(r => setTimeout(r, 700));
}
// Đường mới Yên Minh – Cán Tỷ (22,6 km) không phải tuyến OSRM chọn, nên ghép từ hình học OSM trong new-road.json (đi từ cầu Cán Tỷ đến Yên Minh).
const road = JSON.parse(readFileSync(new URL('../src/trip/new-road.json', import.meta.url)));
const TREE = 133; // điểm ~2 km sau chỗ rẽ
const length = pts => pts.slice(1).reduce((s, q, i) => { const p = pts[i], d = Math.PI / 180; return s + 6371 * Math.hypot((q[1] - p[1]) * d * Math.cos(p[0] * d), (q[0] - p[0]) * d); }, 0);
const round = pts => simplify(pts, 0.00015);
const toTree = road.slice(TREE).reverse();
out['yenminh>caycodon'] = {km: +length(toTree).toFixed(1), points: round(toTree)};
const bridge = road[0], end = places.nuidoi;
const rest = await (await fetch(`https://router.project-osrm.org/route/v1/driving/${bridge[1]},${bridge[0]};${end.lon},${end.lat}?overview=full&geometries=geojson`)).json();
if (rest.code !== 'Ok') throw new Error('OSRM lỗi đoạn cầu Cán Tỷ → Núi Đôi');
const head = road.slice(0, TREE + 1).reverse();
out['caycodon>nuidoi'] = {km: +(length(head) + rest.routes[0].distance / 1000).toFixed(1), points: round([...head, ...rest.routes[0].geometry.coordinates.map(([lon, lat]) => [lat, lon])])};
console.log('đường mới:', out['yenminh>caycodon'].km, '+', out['caycodon>nuidoi'].km, 'km');
writeFileSync(new URL('../src/trip/routes.json', import.meta.url), JSON.stringify(out));
console.log('Đã ghi', Object.keys(out).length, 'chặng');
