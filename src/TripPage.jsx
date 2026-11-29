import React, {useEffect, useRef, useState} from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import routes from './trip/routes.json';
import photos from './trip/photos.json';
import {days, places, extras} from './trip/itinerary';
import {details} from './trip/details';
import checkinPhotos from './trip/checkin-photos.json';
import {buildTrip, fmtTime} from './trip/schedule';
import './trip.css';

const trip = buildTrip(days, routes);
// Điểm có vị trí ước lượng thì để Google Maps tìm theo tên thay vì theo tọa độ.
const gmaps = p => `https://www.google.com/maps/dir/?api=1&destination=${p.approximate ? encodeURIComponent(p.name + ' Hà Giang') : `${p.lat},${p.lon}`}`;
// Hướng đặt nhãn để các điểm sát nhau không đè chữ lên nhau.
const labelSide = {lungcu: 'top', lolochai: 'left', nuidoi: 'top', congtroi: 'left', tamson: 'bottom', nhoque: 'right', mapileng: 'left', meovac: 'bottom', phocao: 'left', dinhvuong: 'top'};
const offsets = {top: [0, -14], bottom: [0, 14], left: [-14, 0], right: [14, 0]};
const visitsOf = id => trip.flatMap(d => d.items.filter(i => i.place === id).map(i => ({day: d, item: i})));

function Panel({id, onClose}) {
  const p = places[id], d = details[id], list = [...(checkinPhotos[id] || []), ...(photos[id] || [])]; // ảnh check-in đứng trước
  const [n, setN] = useState(0); const photo = list[n];
  const close = useRef(null);
  useEffect(() => { close.current.focus({preventScroll: true}); }, []);
  const visits = visitsOf(id);
  return <aside className="t-panel" aria-label={'Thông tin ' + p.name}>
    <button ref={close} className="t-close" onClick={onClose} aria-label="Đóng">×</button>
    {photo ? <figure>
      <img src={photo.src} alt={photo.caption}/>
      <figcaption>{photo.caption}<br/><a href={photo.page} target="_blank" rel="noreferrer">Ảnh: {photo.author} · {photo.license} · {photo.source || 'Wikimedia Commons'} ↗</a></figcaption>
    </figure> : <p className="t-nophoto">Chưa tìm được ảnh có giấy phép cho điểm này. <a href={'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(p.name + ' Hà Giang')} target="_blank" rel="noreferrer">Xem ảnh trên Google ↗</a></p>}
    {list.length > 1 && <div className="t-thumbs">{list.map((x, k) => <button key={x.src} aria-pressed={k === n} aria-label={'Ảnh ' + (k + 1)} onClick={() => setN(k)}><img src={x.src} alt=""/></button>)}</div>}
    <div className="t-info">
      <h2>{p.name}</h2>
      <p>{d.what}</p>
      <h3>Ở đâu</h3><p>{p.address}</p>
      <h3>Làm gì</h3><ul>{d.todo.map(x => <li key={x}>{x}</li>)}</ul>
      <h3>Nên đến khi nào</h3><p>{d.when}</p>
      {visits.length > 0 && <ul className="t-times">{visits.map(({day, item}) => <li key={day.id + item.index} style={{'--c': day.color}}><b>{day.label}</b> {fmtTime(item.arrive).text}{item.depart > item.arrive && ' – ' + fmtTime(item.depart).text}</li>)}</ul>}
      {d.ticket && <><h3>Vé</h3><p>{d.ticket}</p></>}
      {d.tip && <p className="t-tip">{d.tip}</p>}
      <a className="t-go" href={gmaps(p)} target="_blank" rel="noreferrer">Chỉ đường Google Maps ↗</a>
    </div>
  </aside>;
}

export default function TripPage() {
  const [tab, setTab] = useState(() => { const h = location.hash.slice(1); return days.some(d => d.id === h) ? h : 'loop'; });
  const [open, setOpen] = useState(null);
  const el = useRef(null), map = useRef(null), layer = useRef(null);

  useEffect(() => {
    map.current = L.map(el.current, {zoomControl: false, zoomSnap: .25}).setView([23.1, 105.2], 10);
    L.control.zoom({position: 'bottomleft'}).addTo(map.current);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom: 18, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'}).addTo(map.current);
    layer.current = L.layerGroup().addTo(map.current);
    const esc = e => { if (e.key === 'Escape') setOpen(null); };
    addEventListener('keydown', esc);
    return () => { removeEventListener('keydown', esc); map.current.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    layer.current.clearLayers();
    const loop = tab === 'loop';
    const list = loop ? trip.filter(d => d.bikeKm > 0) : trip.filter(d => d.id === tab);
    const coachOnly = list.every(d => d.bikeKm === 0);
    const bounds = [], pins = new Map();
    list.forEach(d => d.items.forEach(i => {
      if (i.leg && !(loop && i.coach)) {
        L.polyline(i.leg.points, {color: d.color, weight: 5, opacity: i.leg.coach ? .55 : .9, dashArray: i.leg.coach ? '2 10' : loop && i.retrace ? '10 12' : null /* nét đứt: đi lại đường cũ, để lộ màu ngày trước */})
          .bindTooltip(`${d.label}: ${Math.round(i.leg.km)} km${i.leg.coach ? ' (xe khách)' : ''}`, {sticky: true}).addTo(layer.current);
        if (!i.coach || coachOnly) bounds.push(...i.leg.points);
      }
      if (i.place !== 'hanoi' && !pins.has(i.place)) pins.set(i.place, d.color);
    }));
    if (loop) extras.forEach(id => pins.set(id, '#1c7fb8'));
    let n = 0;
    pins.forEach((color, id) => {
      const p = places[id], side = labelSide[id] || 'right', extra = extras.includes(id);
      const icon = L.divIcon({html: `<span class="pin" style="--c:${color}">${extra ? '≈' : ++n}</span>`, className: 'pin-wrap', iconSize: [28, 28], iconAnchor: [14, 14]});
      L.marker([p.lat, p.lon], {icon, title: p.name}).on('click', () => setOpen(id))
        .bindTooltip(p.name.split(' · ')[0], {permanent: true, interactive: true, direction: side, offset: offsets[side], className: 'pin-label'})
        .addTo(layer.current);
      bounds.push([p.lat, p.lon]);
    });
    map.current.fitBounds(bounds, {paddingTopLeft: [60, 80], paddingBottomRight: [60, 30]});
  }, [tab]);

  // Đưa điểm đang xem ra phần bản đồ không bị khung che.
  useEffect(() => {
    if (!open || !map.current) return;
    const m = map.current, p = places[open], narrow = innerWidth < 760;
    const size = m.getSize(), shift = narrow ? [0, size.y * .3] : [190, 0];
    m.panTo(m.unproject(m.project([p.lat, p.lon]).add(shift)));
  }, [open]);

  const go = id => { setTab(id); setOpen(null); history.replaceState(null, '', '#' + id); };
  return <main className="trip">
    <div ref={el} className="t-map" role="application" aria-label="Bản đồ Hà Giang Loop"/>
    <nav className="t-tabs" aria-label="Chọn chặng">
      <a href="/" aria-label="Về trang chính">←</a>
      <button aria-pressed={tab === 'loop'} onClick={() => go('loop')}>Hà Giang Loop</button>
      {trip.map(d => <button key={d.id} style={{'--c': d.color}} aria-pressed={tab === d.id} onClick={() => go(d.id)}>{d.label}</button>)}
    </nav>
    {open && <Panel key={open} id={open} onClose={() => setOpen(null)}/>}
  </main>;
}
