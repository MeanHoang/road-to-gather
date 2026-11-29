import {paces, BUFFER_MINUTES_PER_4H} from './itinerary.js';

export const toMin = hhmm => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
export const pad = n => String(n).padStart(2, '0');
// Trả về "HH:MM"; dayOffset > 0 nghĩa là đã sang ngày hôm sau.
export const fmtTime = min => ({text: `${pad(Math.floor((min % 1440) / 60))}:${pad(min % 60)}`, nextDay: min >= 1440});
export const fmtDuration = min => { const h = Math.floor(min / 60), m = min % 60; return h ? (m ? `${h} giờ ${pad(m)}` : `${h} giờ`) : `${m} phút`; };
export const DARK_AFTER = 17 * 60 + 30; // trời tối khoảng 17:20–17:40 vào cuối tháng 12/đầu tháng 1

// Quy tắc nhóm: mỗi ~4 giờ chạy nới thêm 30 phút. Làm tròn lên bội số 5 phút.
export const bufferFor = rideMin => Math.ceil((rideMin / 240) * BUFFER_MINUTES_PER_4H / 5) * 5;

// Một ngày có thể có nhiều phiên bản (variants); chọn phiên bản theo khóa (mặc định 'A').
export function resolveDay(day, variantKey = 'A') {
  if (!day.variants) return day;
  const v = day.variants[variantKey] || day.variants.A;
  return {...day, ...v, label: day.label, variantLabel: v.label, variantKey: day.variants[variantKey] ? variantKey : 'A'};
}

export function buildDay(rawDay, routes, variantKey = 'A') {
  const day = resolveDay(rawDay, variantKey);
  let t = toMin(day.start);
  const items = []; let rideTotal = 0, bufferTotal = 0, bikeKm = 0;
  day.stops.forEach((stop, i) => {
    let leg = null;
    const same = i > 0 && day.stops[i - 1].place === stop.place && !stop.coach; // cùng chỗ với điểm trước: không có chặng
    if (i > 0 && !same) {
      const key = `${day.stops[i - 1].place}>${stop.place}`; const route = routes[key];
      if (!route) throw new Error('Thiếu chặng ' + key);
      const ride = stop.coach ? stop.fixedMinutes : Math.round(route.km / paces[stop.pace].speed * 60);
      const buffer = stop.coach ? 0 : bufferFor(ride);
      leg = {key, km: route.km, ride, buffer, coach: !!stop.coach, pace: stop.coach ? null : paces[stop.pace], points: route.points};
      t += ride + buffer; if (!stop.coach) { rideTotal += ride; bufferTotal += buffer; bikeKm += route.km; }
    }
    if (stop.at) t = Math.max(t, toMin(stop.at));
    const arrive = t;
    let depart = arrive + stop.stay;
    if (stop.departAt) depart = Math.max(arrive, toMin(stop.departAt));
    t = depart;
    items.push({...stop, index: i, leg, arrive, depart, late: !stop.coach && stop.role === 'stay' && arrive > DARK_AFTER});
  });
  return {...day, items, rideTotal, bufferTotal, bikeKm: Math.round(bikeKm), endMin: items[items.length - 1].arrive};
}

export const buildTrip = (days, routes, variants = {}) => days.map(d => buildDay(d, routes, variants[d.id]));
