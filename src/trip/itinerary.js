// Lộ trình Hà Giang 3 ngày 2 đêm cho 10 người (nhóm đã chọn): TP Hà Giang → Yên Minh → Đồng Văn → Lũng Cú → Lô Lô Chải → Mã Pí Lèng → Yên Minh → TP Hà Giang.
// Đi và về Hà Nội bằng xe khách đêm; xe máy thuê tại TP Hà Giang.
// Tọa độ và địa chỉ lấy từ OpenStreetMap — vị trí ước lượng, kiểm tra lại trên Google Maps trước khi đi.
// Giờ từng chặng KHÔNG gõ tay: schedule.js tính từ số km (routes.json). Phần "nới 30 phút/4 giờ" chỉ áp dụng cho xe máy.

export const places = {
  hanoi: {name: 'Hà Nội · bến xe Mỹ Đình', lat: 21.0286, lon: 105.7783, address: 'Bến xe Mỹ Đình, hoặc điểm đón của nhà xe'},
  hagiang: {name: 'TP Hà Giang · cột mốc số 0', lat: 22.8273297, lon: 104.9841687, address: 'Km0 Hà Giang, đường Nguyễn Trãi, phường Hà Giang 1'},
  tamson: {name: 'Tam Sơn (Quản Bạ)', lat: 23.0584372, lon: 104.9966059, address: 'Quốc lộ 4C, Tam Sơn, xã Quản Bạ'},
  yenminh: {name: 'Yên Minh', lat: 23.1208388, lon: 105.1374087, address: 'Đường Trần Hưng Đạo, xã Yên Minh'},
  thamma: {name: 'Dốc Thẩm Mã', lat: 23.1689994, lon: 105.1941656, address: 'Quốc lộ 4C, xã Phố Bảng'},
  phocao: {name: 'Phố Cáo', lat: 23.2008228, lon: 105.1758742, address: 'Phố Cáo, quốc lộ 4C, xã Phố Bảng'},
  dinhvuong: {name: 'Dinh thự họ Vương', lat: 23.2562484, lon: 105.2620885, address: 'Thung lũng Sà Phìn, xã Sà Phìn'},
  sungla: {name: 'Nhà của Pao · Sủng Là', lat: 23.2271368, lon: 105.2023596, address: 'Quốc lộ 4C, thôn Đoàn Kết, Sủng Là, xã Sà Phìn'},
  dongvan: {name: 'Phố cổ Đồng Văn', lat: 23.2796709, lon: 105.3607839, address: 'Phố Cổ, thôn Đồng Tâm, xã Đồng Văn'},
  lungcu: {name: 'Cột cờ Lũng Cú', lat: 23.3634614, lon: 105.3163342, address: 'Đường cột cờ quốc gia, Thèn Pả, xã Lũng Cú'},
  lolochai: {name: 'Bản Lô Lô Chải', lat: 23.3641768, lon: 105.3100598, address: 'Lô Lô Chải, xã Lũng Cú'},
  mapileng: {name: 'Mã Pí Lèng Panorama', lat: 23.2406215, lon: 105.4120834, address: 'Quốc lộ 4C (đường Hạnh Phúc), đèo Mã Pí Lèng'},
  caycodon: {name: 'Cây cô đơn Cán Tỷ', lat: 23.09997, lon: 105.03447, address: 'Đường mới Cán Tỷ – Yên Minh, khoảng 2 km sau chỗ rẽ khỏi cầu Cán Tỷ (vị trí ước lượng)', approximate: true},
  nuidoi: {name: 'Núi Đôi Cô Tiên', lat: 23.0650236, lon: 104.9925767, address: 'Đường Trần Phú, Tam Sơn, xã Quản Bạ'},
  congtroi: {name: 'Cổng Trời Quản Bạ', lat: 23.0500067, lon: 104.9919842, address: 'Quốc lộ 4C, Tam Sơn, xã Quản Bạ'},
};

// Điểm chỉ hiện trên bản đồ để xem, không nằm trong lộ trình.
places.meovac = {name: 'Mèo Vạc', lat: 23.1633187, lon: 105.410444, address: 'Thị trấn Mèo Vạc, trên quốc lộ 4C'};
export const extras = ['nhoque'];
places.nhoque = {name: 'Sông Nho Quế · bến Tu Sản', lat: 23.2308823, lon: 105.4266205, address: 'Khu bến thuyền Tu Sản, dưới đèo Mã Pí Lèng'};

// Tốc độ trung bình ước tính (km/h) của xe máy chở 2 người trên đường đèo.
export const paces = {
  mountain: {speed: 25, label: 'Đèo núi, đường hẹp, hay có sương'},
};

// Quy tắc "nới thêm" của nhóm CHỈ cho đoạn đi xe máy: cứ ~4 giờ chạy cộng thêm 30 phút đệm.
export const BUFFER_MINUTES_PER_4H = 30;

const COACH_MIN = 420; // 22:00 → 05:00 theo lịch nhà xe Hà Nội ↔ Hà Giang trên blog

export const days = [
  {
    id: 'd0', label: 'Tối 31/12', date: '2026-12-31', weekday: 'Thứ Năm', color: '#e4572e',
    title: 'Hà Nội → TP Hà Giang (xe khách đêm)', start: '22:00', sleep: 'Ngủ trên xe',
    summary: 'Xe giường nằm đêm, sáng 01/01 tới TP Hà Giang.',
    stops: [
      {place: 'hanoi', role: 'start', stay: 0, title: 'Lên xe khách tại Hà Nội',
        what: ['Có mặt trước giờ xe chạy 20–30 phút.', 'Mang CCCD và giấy phép lái xe A1 để thuê xe máy.', 'Mỗi người một balo gọn: vali lớn không chở được trên xe máy.'],
        tip: 'Giờ 22:00 lấy theo lịch nhà xe trên blog, chưa đặt vé nên cần xác nhận.'},
      {place: 'hagiang', role: 'stay', coach: true, fixedMinutes: COACH_MIN, stay: 0, title: 'Đến TP Hà Giang',
        what: ['Nhờ nhà xe trả khách gần chỗ thuê xe.'], tip: 'Giờ đến 05:00 là ước tính.'},
    ],
  },
  {
    id: 'd1', label: 'Ngày 1', date: '2027-01-01', weekday: 'Thứ Sáu', color: '#d98324',
    title: 'TP Hà Giang → Yên Minh → Đồng Văn', start: '05:00', sleep: 'Đồng Văn',
    summary: 'Chặng lên cao nguyên đá, dài nhất chuyến. Đi qua các điểm Quản Bạ để dành cho ngày về.',
    stops: [
      {place: 'hagiang', role: 'start', stay: 120, title: 'Ăn sáng · thuê xe máy · gửi vali',
        what: ['Tới chỗ thuê xe (ví dụ Ma Pi Leng Horizon Hostel, 91 Minh Khai; cần gọi xác nhận).', 'Gửi vali tại đó đến ngày 03/01, chỉ mang balo nhỏ.', 'Kiểm tra phanh, đèn, lốp; chụp ảnh tình trạng xe; đổ đầy xăng.', 'Chụp ảnh cột mốc số 0 rồi xuất phát 07:00.']},
      {place: 'tamson', role: 'rest', stay: 15, pace: 'mountain', title: 'Nghỉ giữa đường ở Tam Sơn',
        what: ['Đi vệ sinh, uống nước, kiểm tra xe. Cổng Trời, Núi Đôi để dành cho ngày về.']},
      {place: 'yenminh', role: 'meal', stay: 60, pace: 'mountain', title: 'Ăn trưa ở Yên Minh',
        what: ['Gợi ý theo lịch mẫu của bạn: cơm bình dân Cường Thu, 24A Trần Hưng Đạo (mình chưa kiểm chứng quán).', 'Đổ thêm xăng.']},
      {place: 'thamma', role: 'photo', stay: 20, pace: 'mountain', title: 'Dốc Thẩm Mã',
        what: ['Chụp ảnh những khúc cua uốn lượn, miễn phí.', 'Dừng chỗ rộng, không dừng trên khúc cua.']},
      {place: 'phocao', role: 'photo', stay: 15, pace: 'mountain', title: 'Phố Cáo'},
      {place: 'sungla', role: 'sight', stay: 40, pace: 'mountain', title: 'Nhà của Pao · Sủng Là',
        what: ['Xem nhà trình tường, làng Lũng Cẩm.'],
        ticket: 'Khoảng 10.000đ/người, mở 08:00–17:00 (theo bài viết trên mạng).'},
      {place: 'dinhvuong', role: 'sight', stay: 40, pace: 'mountain', title: 'Dinh thự họ Vương'},
      {place: 'dongvan', role: 'stay', stay: 0, pace: 'mountain', title: 'Đồng Văn · nhận phòng · phố cổ về đêm',
        what: ['Nhận phòng, tắm nghỉ.', 'Tối dạo phố cổ đèn lồng, ăn tối, cà phê; chợ đêm theo một nguồn mở 18:00–22:00.'],
        tip: 'Mục tiêu đến trước 17:30, không chạy đèo khi tối.'},
    ],
  },
  {
    id: 'd2', label: 'Ngày 2', date: '2027-01-02', weekday: 'Thứ Bảy', color: '#2f7d6d',
    title: 'Đồng Văn → Lũng Cú → Lô Lô Chải → Mã Pí Lèng → Mèo Vạc → Yên Minh', start: '06:45', sleep: 'Yên Minh',
    summary: 'Lên cực Bắc buổi sáng, trưa ngắm sông Nho Quế từ đèo Mã Pí Lèng, chiều về Yên Minh nghỉ.',
    stops: [
      {place: 'dongvan', role: 'start', stay: 0, title: 'Ăn sáng · trả phòng · xuất phát', what: ['Ăn sáng, buộc balo chắc chắn, xuất phát 07:00.']},
      {place: 'lungcu', role: 'sight', stay: 70, pace: 'mountain', title: 'Cột cờ Lũng Cú',
        what: ['Leo bậc thang lên cột cờ, ngắm biên giới, chụp ảnh.'], ticket: 'Khoảng 25.000–40.000đ/người (các nguồn ghi khác nhau).'},
      {place: 'lolochai', role: 'sight', stay: 60, pace: 'mountain', title: 'Bản Lô Lô Chải',
        what: ['Đi bộ trong bản, chụp nhà trình tường, uống cà phê. Hỏi ý người dân trước khi chụp.']},
      {place: 'mapileng', role: 'meal', stay: 70, pace: 'mountain', title: 'Mã Pí Lèng Panorama · ăn trưa, ngắm sông',
        what: ['Ngắm đèo và sông Nho Quế từ trên cao (không đi thuyền).', 'Ăn trưa hoặc ăn nhẹ, uống cà phê; chặng này qua lại Đồng Văn nên có thể ăn trưa ở đó nếu quán trên đèo ít món.'],
        ticket: 'Khoảng 30.000đ/vé, combo kèm nước khoảng 60.000đ.'},
      {place: 'meovac', role: 'rest', stay: 0, pace: 'mountain', title: 'Qua Mèo Vạc', what: ['Đổ xăng rồi đi tiếp về Yên Minh theo ĐT176 qua Lũng Phìn, Mậu Duệ, khép vòng loop.']},
      {place: 'yenminh', role: 'stay', stay: 0, pace: 'mountain', title: 'Yên Minh · nghỉ đêm',
        what: ['Nhận phòng, ăn tối cả nhóm, ngủ sớm.'], tip: 'Đặt trước phòng cho 10 người ở Yên Minh. Nếu trễ giờ ở điểm trước, rút bớt thời gian ở Panorama.'},
    ],
  },
  {
    id: 'd3', label: 'Ngày 3', date: '2027-01-03', weekday: 'Chủ nhật', color: '#7a4fb5',
    title: 'Yên Minh → Quản Bạ → TP Hà Giang → Hà Nội', start: '08:00', sleep: 'Ngủ trên xe',
    summary: 'Ngày về thong thả: Cây cô đơn, Núi Đôi, Cổng Trời, trả xe ở TP Hà Giang rồi lên xe đêm.',
    stops: [
      {place: 'yenminh', role: 'start', stay: 0, title: 'Ăn sáng & xuất phát', what: ['Ăn sáng ở Yên Minh, đổ xăng.']},
      {place: 'caycodon', role: 'photo', stay: 30, pace: 'mountain', title: 'Cây cô đơn Cán Tỷ',
        what: ['Chụp ảnh cây nghiến cổ thụ bên đường, nghỉ chân. Miễn phí.'],
        tip: 'Đi đường mới Yên Minh – Cán Tỷ. Vị trí cây là ước lượng.'},
      {place: 'nuidoi', role: 'meal', stay: 70, pace: 'mountain', title: 'Núi Đôi Cô Tiên · ăn trưa ở Tam Sơn',
        what: ['Chụp Núi Đôi, ăn trưa tại thị trấn Tam Sơn. Miễn phí tham quan.']},
      {place: 'congtroi', role: 'rest', stay: 40, pace: 'mountain', title: 'Cổng Trời Quản Bạ · cà phê',
        what: ['Ngắm toàn cảnh thị trấn Tam Sơn và Núi Đôi, uống cà phê. Miễn phí vé ngắm cảnh.']},
      {place: 'hagiang', role: 'stay', stay: 0, departAt: '22:00', pace: 'mountain', title: 'TP Hà Giang · trả xe · lấy vali · ăn tối',
        what: ['Trả xe, đối chiếu tình trạng xe, lấy vali.', 'Tắm nhờ ở chỗ thuê xe nếu có, ăn tối, mua quà.', '22:00 lên xe về Hà Nội.'],
        tip: 'Hỏi chỗ thuê xe về phòng tắm cho khách trả xe.'},
      {place: 'hanoi', role: 'stay', coach: true, fixedMinutes: COACH_MIN, stay: 0, title: 'Về tới Hà Nội', what: ['Về khoảng 05:00 sáng Thứ Hai 04/01.']},
    ],
  },
];

// Tất cả điểm dừng theo từng ngày — dùng để dựng đường đi và kiểm thử.
export const allStopLists = days.map(d => d.stops);
