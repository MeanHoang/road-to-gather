// Nội dung khung chi tiết của từng điểm trên bản đồ. Giá vé và giờ mở cửa lấy từ các bài viết trên mạng, cần xác nhận tại chỗ.
export const details = {
  hagiang: {
    what: 'Điểm đầu và cuối của vòng loop. Cột mốc số 0 nằm ở công viên đường Nguyễn Trãi, là điểm khởi đầu con đường Hạnh Phúc (quốc lộ 4C).',
    todo: ['Ăn sáng, thuê xe máy, gửi vali.', 'Chụp ảnh cột mốc số 0 trước khi xuất phát.', 'Chiều ngày 3: trả xe, ăn tối, lên xe về Hà Nội.'],
    when: 'Sáng sớm ngày đi; đầu giờ chiều ngày về để còn thời gian trả xe.',
  },
  tamson: {
    what: 'Thị trấn trong thung lũng Quản Bạ, nằm ngay trên quốc lộ 4C, xung quanh là núi.',
    todo: ['Nghỉ giữa chặng, đi vệ sinh, uống nước.', 'Kiểm tra xe và xăng.'],
    when: 'Giữa buổi sáng ngày 1, sau khoảng 2 giờ chạy từ TP Hà Giang.',
  },
  yenminh: {
    what: 'Thị trấn giữa vòng loop, chỗ ăn trưa ngày 1 và ngủ đêm 02/01. Đường cũ từ Quản Bạ lên đi qua rừng thông Yên Minh.',
    todo: ['Ăn trưa (lịch mẫu của bạn gợi ý cơm Cường Thu, 24A Trần Hưng Đạo, chưa kiểm chứng).', 'Đổ xăng.', 'Đêm 02/01: nhận phòng, ăn tối cả nhóm.'],
    when: 'Trưa ngày 1 và chiều tối ngày 2.',
    tip: 'Từ đây đi Quản Bạ có hai đường: đường cũ qua rừng thông (dài hơn) và đường mới qua cầu Cán Tỷ (khoảng 22,6 km đến cầu). Vòng này đi đường cũ lúc lên, đường mới lúc về.',
  },
  thamma: {
    what: 'Con dốc nhiều khúc cua uốn lượn trên quốc lộ 4C, một trong những góc chụp nổi tiếng nhất trên đường lên Đồng Văn.',
    todo: ['Dừng ở chỗ rộng để chụp toàn cảnh khúc cua.', 'Không đỗ xe hoặc đứng giữa khúc cua.'],
    when: 'Đầu giờ chiều ngày 1, khoảng 20–30 phút, khi trời quang.',
    ticket: 'Miễn phí.',
  },
  sungla: {
    what: 'Nhà trình tường trong làng văn hóa Lũng Cẩm (xã Sủng Là), bối cảnh phim "Chuyện của Pao", giữa thung lũng núi đá.',
    todo: ['Tham quan nhà, đi dọc đường làng và hàng rào đá.', 'Hỏi ý người dân trước khi chụp ảnh họ.'],
    when: 'Buổi chiều, trong giờ mở cửa; dành khoảng 40 phút.',
    ticket: 'Khoảng 10.000đ/người, mở 08:00–17:00.',
  },
  phocao: {
    what: 'Khu phố nhỏ trong thung lũng núi đá ngay sau dốc Thẩm Mã, còn nhiều nhà trình tường kiểu cũ.',
    todo: ['Dừng chụp nhà trình tường và thung lũng.', 'Đi bộ một đoạn ngắn, hỏi ý người dân trước khi chụp.'],
    when: 'Đầu giờ chiều ngày 1, khoảng 15 phút.',
    ticket: 'Miễn phí.',
  },
  dinhvuong: {
    what: 'Dinh thự của dòng họ Vương (còn gọi là Dinh vua Mèo) ở thung lũng Sà Phìn, kiến trúc đá, gỗ và ngói âm dương, nay là di tích mở cho khách tham quan.',
    todo: ['Đi qua các sân và gian nhà, xem hiện vật trưng bày.', 'Chụp ảnh cổng và bậc đá.'],
    when: 'Buổi chiều ngày 1, trên đường về Đồng Văn; đến trước 16:30 để kịp giờ đóng cửa.',
    ticket: 'Phổ biến khoảng 20.000đ/người (các nguồn ghi 10.000–40.000đ); giờ mở khoảng 07:30–17:00.',
  },
  dongvan: {
    what: 'Phố cổ với nhà tường đất, mái ngói âm dương. Đẹp nhất về đêm khi đèn lồng đỏ được thắp lên.',
    todo: ['Dạo phố đèn lồng, uống cà phê, ăn tối.', 'Ghé chợ đêm (một nguồn ghi mở 18:00–22:00).', 'Trưa ngày 2: quay về ăn trưa trước khi đi Yên Minh.'],
    when: 'Tối ngày 1, khoảng 19:30–21:00; ghé lại ăn trưa ngày 2. Chợ phiên chỉ họp sáng Chủ nhật nên chuyến này không trúng.',
    ticket: 'Dạo phố miễn phí.',
  },
  lungcu: {
    what: 'Cột cờ quốc gia ở cực Bắc, từ trên cao nhìn ra núi đá và vùng biên giới.',
    todo: ['Gửi xe, leo bậc thang lên chân cột cờ.', 'Chụp ảnh dưới lá cờ, nghỉ giữa chừng nếu mệt.'],
    when: 'Sáng sớm ngày 2 để ít người. Nếu sương dày, chờ một lúc cho tan.',
    ticket: 'Khoảng 25.000–40.000đ/người (các nguồn ghi khác nhau).',
  },
  lolochai: {
    what: 'Bản của người Lô Lô ngay dưới cột cờ, nhà trình tường, mái ngói và hàng rào đá.',
    todo: ['Đi bộ trong bản, chụp ảnh.', 'Uống cà phê; hỏi ý người dân trước khi vào sân nhà.'],
    when: 'Giữa buổi sáng ngày 2, ngay sau cột cờ, khoảng 1 giờ.',
  },
  mapileng: {
    what: 'Điểm dừng và quán cà phê trên đèo Mã Pí Lèng, nhìn xuống hẻm vực và sông Nho Quế.',
    todo: ['Ngắm đèo, chụp ảnh nhóm.', 'Ăn nhẹ, uống cà phê.'],
    when: 'Không nằm trong lịch đã chốt. Nếu ghé: đi từ Đồng Văn khoảng 11 km mỗi chiều, trưa nắng thường nhìn rõ sông.',
    ticket: 'Khoảng 30.000đ/vé, combo kèm nước khoảng 60.000đ. Ngắm từ lề đường thì miễn phí.',
    tip: 'Đường đèo hẹp, nhiều khúc khuất: giữ làn phải, không vượt trên cua.',
  },
  nhoque: {
    what: 'Sông màu xanh chảy dưới đáy hẻm vực Mã Pí Lèng; bến thuyền Tu Sản là nơi lên thuyền đi dọc hẻm.',
    todo: ['Nhóm không ghé sông và không đi thuyền.', 'Điểm này đặt trên bản đồ để biết vị trí.'],
    when: 'Không nằm trong lịch đã chốt. Nếu đổi ý đi thuyền, cần thêm đường tới bến và khoảng 1,5–2 giờ, dễ về Yên Minh khi trời tối.',
  },
  meovac: {
    what: 'Thị trấn phía đông cao nguyên đá, bên kia đèo Mã Pí Lèng tính từ Đồng Văn. Từ đây có ĐT176 qua Lũng Phìn, Mậu Duệ về Yên Minh.',
    todo: ['Điểm này đặt trên bản đồ để biết vị trí.'],
    when: 'Không nằm trong lịch đã chốt.',
  },
  caycodon: {
    what: 'Cây cổ thụ đứng một mình bên đường mới Cán Tỷ – Yên Minh, điểm nghỉ chân và chụp ảnh.',
    todo: ['Dừng nghỉ, chụp ảnh.', 'Đỗ xe gọn sát lề.'],
    when: 'Buổi sáng ngày 3, trên đường từ Yên Minh về.',
    ticket: 'Miễn phí.',
    tip: 'Vị trí là ước lượng (khoảng 2 km sau chỗ rẽ ở cầu Cán Tỷ). Đường mới dốc, nhiều cua; hỏi người dân nếu không thấy cây.',
  },
  nuidoi: {
    what: 'Hai quả núi tròn nằm cạnh nhau giữa ruộng ở thị trấn Tam Sơn, gắn với truyền thuyết nàng tiên.',
    todo: ['Chụp ảnh toàn cảnh Núi Đôi.', 'Ăn trưa ở Tam Sơn.'],
    when: 'Gần trưa ngày 3.',
    ticket: 'Miễn phí.',
  },
  congtroi: {
    what: 'Điểm ngắm cảnh trên cao ở cửa ngõ Quản Bạ, nhìn toàn bộ thung lũng Tam Sơn và Núi Đôi.',
    todo: ['Ngắm cảnh, uống cà phê.', 'Chụp ảnh nhóm trước khi xuống TP Hà Giang.'],
    when: 'Đầu giờ chiều ngày 3, khi sương đã tan.',
    ticket: 'Miễn phí vé ngắm cảnh.',
  },
};
