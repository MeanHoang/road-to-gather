import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {details} from '../src/trip/details.js';
import {days, places, allStopLists, extras} from '../src/trip/itinerary.js';
import {buildTrip, bufferFor, toMin, DARK_AFTER} from '../src/trip/schedule.js';

const routes = JSON.parse(readFileSync(new URL('../src/trip/routes.json', import.meta.url)));
const photos = JSON.parse(readFileSync(new URL('../src/trip/photos.json', import.meta.url)));
const shots = JSON.parse(readFileSync(new URL('../src/trip/checkin-photos.json', import.meta.url)));
const trip = buildTrip(days, routes);
const day = id => trip.find(d => d.id === id);

test('buffer: 4 giờ chạy nới thêm 30 phút', () => { assert.equal(bufferFor(240), 30); assert.equal(bufferFor(120), 15); assert.equal(bufferFor(0), 0); });
test('mọi điểm dừng có tọa độ, địa chỉ và mọi chặng có đường đi', () => {
  for (const stops of allStopLists) stops.forEach(s => assert.ok(places[s.place]?.address, s.place));
  for (const d of trip) d.items.slice(1).forEach(i => assert.ok(i.leg.points.length > 1, i.leg.key));
});
test('đúng thứ tự lộ trình nhóm chọn', () => {
  const has = (id, seq) => { let k = 0; for (const i of day(id).items) if (i.place === seq[k]) k++; assert.equal(k, seq.length, id); };
  has('d1', ['hagiang', 'yenminh', 'thamma', 'phocao', 'sungla', 'dinhvuong', 'dongvan']);
  has('d2', ['dongvan', 'lungcu', 'lolochai', 'mapileng', 'meovac', 'yenminh']);
  has('d3', ['yenminh', 'caycodon', 'nuidoi', 'congtroi', 'hagiang', 'hanoi']);
});
test('thời gian tăng dần trong từng ngày', () => {
  for (const d of trip) d.items.forEach((i, k) => { assert.ok(i.depart >= i.arrive); if (k) assert.ok(i.arrive >= d.items[k - 1].depart); });
});
test('xe khách không cộng đệm, đoạn xe máy có đệm', () => {
  for (const d of trip) for (const i of d.items.slice(1)) assert.equal(i.leg.buffer, i.coach ? 0 : bufferFor(i.leg.ride));
});
test('đến nơi nghỉ trước khi trời tối và kịp xe đêm', () => {
  for (const id of ['d1', 'd2']) assert.ok(day(id).items.at(-1).arrive <= DARK_AFTER, id + ' ' + day(id).items.at(-1).arrive);
  const back = day('d3').items.find(i => i.place === 'hagiang'); assert.ok(back.arrive <= DARK_AFTER); assert.equal(back.depart, toMin('22:00'));
});
test('mọi điểm trên bản đồ có nội dung và ảnh ghi nguồn', () => {
  for (const id of [...allStopLists.flat().map(s => s.place).filter(p => p !== 'hanoi'), ...extras]) {
    const d = details[id]; assert.ok(d?.what && d.todo.length && d.when, id);
    for (const ph of shots[id] || []) { assert.ok(ph.author && ph.license && ph.page && ph.source, id); assert.ok(existsSync(new URL('../public' + ph.src, import.meta.url)), ph.src); }
    for (const ph of photos[id] || []) { assert.ok(ph.author && ph.license && ph.page, id); assert.ok(existsSync(new URL('../public' + ph.src, import.meta.url)), ph.src); }
  }
});
test('không có điểm đã loại trong lịch', () => {
  for (const stops of allStopLists) stops.forEach(s => assert.ok(!['bacsum', 'saphin', 'nhoque'].includes(s.place)));
});
