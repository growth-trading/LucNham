/* ============================================================================
   LN — Lục Nhâm computation engine.
   Every table/formula here is transcribed from the verified content of
   Bai_Hoc/00..05 (each fact was cross-checked against ≥2 sources by the
   research agent that authored those lessons). Nothing here is invented —
   where the lessons flagged a rule as unverified, that rule is NOT used
   for auto-graded practice questions.
   ============================================================================ */
(function (global) {
  "use strict";

  // ---- 0. CAN / CHI base tables (Bài 0, mục 2.1.2 / 2.1.3) ----------------
  const CAN = [
    { name: "Giáp", han: "甲", yy: "Dương", hanh: "Mộc" },
    { name: "Ất", han: "乙", yy: "Âm", hanh: "Mộc" },
    { name: "Bính", han: "丙", yy: "Dương", hanh: "Hỏa" },
    { name: "Đinh", han: "丁", yy: "Âm", hanh: "Hỏa" },
    { name: "Mậu", han: "戊", yy: "Dương", hanh: "Thổ" },
    { name: "Kỷ", han: "己", yy: "Âm", hanh: "Thổ" },
    { name: "Canh", han: "庚", yy: "Dương", hanh: "Kim" },
    { name: "Tân", han: "辛", yy: "Âm", hanh: "Kim" },
    { name: "Nhâm", han: "壬", yy: "Dương", hanh: "Thủy" },
    { name: "Quý", han: "癸", yy: "Âm", hanh: "Thủy" },
  ];

  const CHI = [
    { name: "Tý", han: "子", convat: "Chuột", yy: "Dương", hanh: "Thủy" },
    { name: "Sửu", han: "丑", convat: "Trâu", yy: "Âm", hanh: "Thổ" },
    { name: "Dần", han: "寅", convat: "Hổ", yy: "Dương", hanh: "Mộc" },
    { name: "Mão", han: "卯", convat: "Mèo", yy: "Âm", hanh: "Mộc" },
    { name: "Thìn", han: "辰", convat: "Rồng", yy: "Dương", hanh: "Thổ" },
    { name: "Tỵ", han: "巳", convat: "Rắn", yy: "Âm", hanh: "Hỏa" },
    { name: "Ngọ", han: "午", convat: "Ngựa", yy: "Dương", hanh: "Hỏa" },
    { name: "Mùi", han: "未", convat: "Dê", yy: "Âm", hanh: "Thổ" },
    { name: "Thân", han: "申", convat: "Khỉ", yy: "Dương", hanh: "Kim" },
    { name: "Dậu", han: "酉", convat: "Gà", yy: "Âm", hanh: "Kim" },
    { name: "Tuất", han: "戌", convat: "Chó", yy: "Dương", hanh: "Thổ" },
    { name: "Hợi", han: "亥", convat: "Lợn", yy: "Âm", hanh: "Thủy" },
  ];

  const canIdx = (name) => CAN.findIndex((c) => c.name === name);
  const chiIdx = (name) => CHI.findIndex((c) => c.name === name);
  const canAt = (i) => CAN[((i % 10) + 10) % 10];
  const chiAt = (i) => CHI[((i % 12) + 12) % 12];

  // ---- 0.2 Ngũ Hành sinh khắc ----------------------------------------------
  const HANH_ORDER = ["Mộc", "Hỏa", "Thổ", "Kim", "Thủy"];
  const hIdx = (h) => HANH_ORDER.indexOf(h);
  // returns 'sinh'|'khac' meaning "a sinh b" / "a khac b" / 'nghich-sinh' (b sinh a) / 'nghich-khac' (b khac a) / 'ngang'
  function quanHeHanh(a, b) {
    if (a === b) return "ngang";
    const d = (hIdx(b) - hIdx(a) + 5) % 5;
    if (d === 1) return "sinh"; // a sinh b
    if (d === 4) return "nghich-sinh"; // b sinh a
    if (d === 2) return "khac"; // a khac b
    return "nghich-khac"; // d===3, b khac a
  }
  function hanhSinhRa(h) { return HANH_ORDER[(hIdx(h) + 1) % 5]; } // h sinh ra ai
  function hanhKhacAi(h) { return HANH_ORDER[(hIdx(h) + 2) % 5]; } // h khắc ai

  // ---- 0.3 Bát Quái Hậu Thiên ----------------------------------------------
  const BAT_QUAI = [
    { name: "Càn", han: "乾", tuong: "Trời", hanh: "Kim", phuongVi: "Tây Bắc", lacThu: 6 },
    { name: "Khảm", han: "坎", tuong: "Nước", hanh: "Thủy", phuongVi: "Bắc", lacThu: 1 },
    { name: "Cấn", han: "艮", tuong: "Núi", hanh: "Thổ", phuongVi: "Đông Bắc", lacThu: 8 },
    { name: "Chấn", han: "震", tuong: "Sấm", hanh: "Mộc", phuongVi: "Đông", lacThu: 3 },
    { name: "Tốn", han: "巽", tuong: "Gió", hanh: "Mộc", phuongVi: "Đông Nam", lacThu: 4 },
    { name: "Ly", han: "離", tuong: "Lửa", hanh: "Hỏa", phuongVi: "Nam", lacThu: 9 },
    { name: "Khôn", han: "坤", tuong: "Đất", hanh: "Thổ", phuongVi: "Tây Nam", lacThu: 2 },
    { name: "Đoài", han: "兌", tuong: "Đầm/Hồ", hanh: "Kim", phuongVi: "Tây", lacThu: 7 },
  ];

  // ---- 0.4 24 tiết khí (Bài 0, mục 2.4.2) — khoảng ngày gần đúng ----------
  // start = ngày đầu của "khoảng" ghi trong bài học (dùng làm mốc xấp xỉ)
  const TIET_KHI = [
    { name: "Lập Xuân", han: "立春", m: 2, d: 4 },
    { name: "Vũ Thủy", han: "雨水", m: 2, d: 18 },
    { name: "Kinh Trập", han: "驚蟄", m: 3, d: 5 },
    { name: "Xuân Phân", han: "春分", m: 3, d: 20 },
    { name: "Thanh Minh", han: "清明", m: 4, d: 4 },
    { name: "Cốc Vũ", han: "穀雨", m: 4, d: 20 },
    { name: "Lập Hạ", han: "立夏", m: 5, d: 5 },
    { name: "Tiểu Mãn", han: "小滿", m: 5, d: 21 },
    { name: "Mang Chủng", han: "芒種", m: 6, d: 5 },
    { name: "Hạ Chí", han: "夏至", m: 6, d: 21 },
    { name: "Tiểu Thử", han: "小暑", m: 7, d: 7 },
    { name: "Đại Thử", han: "大暑", m: 7, d: 22 },
    { name: "Lập Thu", han: "立秋", m: 8, d: 7 },
    { name: "Xử Thử", han: "處暑", m: 8, d: 23 },
    { name: "Bạch Lộ", han: "白露", m: 9, d: 7 },
    { name: "Thu Phân", han: "秋分", m: 9, d: 23 },
    { name: "Hàn Lộ", han: "寒露", m: 10, d: 8 },
    { name: "Sương Giáng", han: "霜降", m: 10, d: 23 },
    { name: "Lập Đông", han: "立冬", m: 11, d: 7 },
    { name: "Tiểu Tuyết", han: "小雪", m: 11, d: 22 },
    { name: "Đại Tuyết", han: "大雪", m: 12, d: 7 },
    { name: "Đông Chí", han: "冬至", m: 12, d: 21 },
    { name: "Tiểu Hàn", han: "小寒", m: 1, d: 5 },
    { name: "Đại Hàn", han: "大寒", m: 1, d: 20 },
  ];
  // Nguyệt Tướng theo trung khí (Bài 1, mục 2.2) — trung khí là các chỉ số lẻ
  // (0-based) trong TIET_KHI: 1,3,5,...,23 — thứ tự dưới đây khớp đúng thứ tự đó.
  const NGUYET_TUONG_BY_TRUNGKHI = ["Hợi", "Tuất", "Dậu", "Thân", "Mùi", "Ngọ", "Tỵ", "Thìn", "Mão", "Dần", "Sửu", "Tý"];
  const NGUYET_TUONG_TEN = {
    Hợi: "Đăng Minh", Tuất: "Hà Khôi", Dậu: "Tòng Khôi", Thân: "Truyền Tống",
    Mùi: "Tiểu Cát", Ngọ: "Thắng Quang", Tỵ: "Thái Ất", Thìn: "Thiên Cương",
    Mão: "Thái Xung", Dần: "Công Tào", Sửu: "Đại Cát", Tý: "Thần Hậu",
  };

  const TIET_KHI_KEYS = TIET_KHI.map((t) => t.m * 100 + t.d);
  function tietKhiIndexOf(month, day) {
    // Trả về index 0-23 của tiết khí đang hiệu lực tại (month, day), dùng
    // mốc xấp xỉ ở bảng TIET_KHI (year-agnostic — chỉ dùng cho luyện tập).
    // Lưu ý: Tiểu Hàn(#22)/Đại Hàn(#23) rơi vào tháng 1 — nhỏ hơn về mặt số
    // (m*100+d) so với các tiết khí đứng trước nó trong mảng (vốn thuộc
    // tháng 2-12 của cùng chu kỳ) — không thể so sánh bằng một vòng lặp
    // tuyến tính đơn giản, phải tách 2 nhánh trước/sau Lập Xuân.
    const key = month * 100 + day;
    const LAP_XUAN = TIET_KHI_KEYS[0];
    if (key < LAP_XUAN) {
      if (key < TIET_KHI_KEYS[22]) return 21; // trước Tiểu Hàn -> vẫn Đông Chí (chu kỳ trước)
      if (key < TIET_KHI_KEYS[23]) return 22; // Tiểu Hàn
      return 23; // Đại Hàn
    }
    let chosen = 0;
    for (let i = 0; i < 22; i++) { if (TIET_KHI_KEYS[i] <= key) chosen = i; }
    return chosen;
  }
  function nguyetTuongOf(tietKhiIdx) {
    const trungKhiIdx = tietKhiIdx % 2 === 1 ? tietKhiIdx : (tietKhiIdx - 1 + 24) % 24;
    const pos = (trungKhiIdx - 1) / 2; // 0..11
    return NGUYET_TUONG_BY_TRUNGKHI[((pos % 12) + 12) % 12];
  }
  function muaOf(tietKhiIdx) {
    // Xuân=0 Hạ=1 Thu=2 Đông=3 (Bài 3, mục 2.2.2 — theo tháng kiến thuận)
    return Math.floor(tietKhiIdx / 6);
  }
  const MUA_TEN = ["Xuân", "Hạ", "Thu", "Đông"];

  // ---- Giờ chiêm (Bài 0, mục 2.4.5) ----------------------------------------
  const GIO_CHIEM_KHUNG = [
    "23:00–00:59", "01:00–02:59", "03:00–04:59", "05:00–06:59",
    "07:00–08:59", "09:00–10:59", "11:00–12:59", "13:00–14:59",
    "15:00–16:59", "17:00–18:59", "19:00–20:59", "21:00–22:59",
  ];
  function chiOfHour(hour) { return Math.floor((((hour + 1) % 24)) / 2); }

  // ---- Can Chi Ngày — Julian Day Number (Bài 0, mục 2.4.3, PP B) ----------
  function julianDayNumber(y, m, d) {
    const a = Math.floor((14 - m) / 12);
    const yy = y + 4800 - a;
    const mm = m + 12 * a - 3;
    return (
      d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) -
      Math.floor(yy / 100) + Math.floor(yy / 400) - 32045
    );
  }
  function canChiNgay(y, m, d) {
    const N = julianDayNumber(y, m, d);
    const can = ((N + 9) % 10 + 10) % 10;
    const chi = ((N + 1) % 12 + 12) % 12;
    return { can, chi, jdn: N };
  }

  // ---- Can Chi Giờ — Ngũ Thử Độn (Bài 0, mục 2.4.4) ------------------------
  function canChiGio(canNgayIdx, chiGioIdx) {
    const canGioTy = (2 * (canNgayIdx % 5)) % 10;
    const can = (canGioTy + chiGioIdx) % 10;
    return { can, chi: chiGioIdx };
  }

  // ---- Bài 1: Thập Can ký cung ---------------------------------------------
  const KY_CUNG = { Giáp: "Dần", Ất: "Thìn", Bính: "Tỵ", Đinh: "Mùi", Mậu: "Tỵ", Kỷ: "Mùi", Canh: "Thân", Tân: "Tuất", Nhâm: "Hợi", Quý: "Sửu" };

  // ---- Bài 1: Thiên Bàn -----------------------------------------------------
  function thienBanBuilder(nguyetTuongChiIdx, gioChiemChiIdx) {
    const offset = ((nguyetTuongChiIdx - gioChiemChiIdx) % 12 + 12) % 12;
    return {
      offset,
      at: (diaBanChiIdx) => (diaBanChiIdx + offset) % 12,
    };
  }

  // ---- Bài 1: Tứ Khóa --------------------------------------------------------
  function tuKhoa(canNgayIdx, chiNgayIdx, tb) {
    const kyCungIdx = chiIdx(KY_CUNG[canAt(canNgayIdx).name]);
    const k1Thuong = tb.at(kyCungIdx);
    const k2Thuong = tb.at(k1Thuong);
    const k3Thuong = tb.at(chiNgayIdx);
    const k4Thuong = tb.at(k3Thuong);
    return [
      { thuongChi: k1Thuong, haCan: canNgayIdx, haChi: null, label: "Khóa 1" },
      { thuongChi: k2Thuong, haCan: null, haChi: k1Thuong, label: "Khóa 2" },
      { thuongChi: k3Thuong, haCan: null, haChi: chiNgayIdx, label: "Khóa 3" },
      { thuongChi: k4Thuong, haCan: null, haChi: k3Thuong, label: "Khóa 4" },
    ];
  }

  // ---- Bài 2: Tặc Khắc Pháp + Bỉ Dụng tie-break -----------------------------
  const CHI_DUONG_SET = new Set(["Tý", "Dần", "Thìn", "Ngọ", "Thân", "Tuất"]);
  function tacKhac(khoas, canNgayIdx) {
    const canHanh = canAt(canNgayIdx).hanh;
    const rows = khoas.map((k) => {
      const haHanh = k.haCan !== null ? canAt(k.haCan).hanh : chiAt(k.haChi).hanh;
      const thuongHanh = chiAt(k.thuongChi).hanh;
      const rel = quanHeHanh(haHanh, thuongHanh); // Hạ so Thượng
      let type = "none";
      if (rel === "khac") type = "tac"; // Hạ khắc Thượng
      else if (rel === "nghich-khac") type = "khac"; // Thượng khắc Hạ
      return { ...k, haHanh, thuongHanh, type };
    });
    let pool = rows.filter((r) => r.type === "tac");
    let mode = "tac";
    if (pool.length === 0) { pool = rows.filter((r) => r.type === "khac"); mode = "khac"; }
    let note = "";
    let chosen = null;
    if (pool.length === 1) { chosen = pool[0]; }
    else if (pool.length > 1) {
      const canDuong = canAt(canNgayIdx).yy === "Dương";
      const filtered = pool.filter((r) => CHI_DUONG_SET.has(chiAt(r.thuongChi).name) === canDuong);
      if (filtered.length === 1) { chosen = filtered[0]; note = "bi-dung"; }
      else { note = "can-thiep-hai"; } // ngoài phạm vi engine cơ bản
    }
    return { rows, mode, pool, chosen, note };
  }

  function tamTruyen(soTruyenChi, tb) {
    const trung = tb.at(soTruyenChi);
    const mat = tb.at(trung);
    return { so: soTruyenChi, trung, mat };
  }

  // ---- Bài 2: 12 Thiên Tướng -------------------------------------------------
  const THIEN_TUONG_ORDER = ["Quý Nhân", "Đằng Xà", "Chu Tước", "Lục Hợp", "Câu Trần", "Thanh Long", "Thiên Không", "Bạch Hổ", "Thái Thường", "Huyền Vũ", "Thái Âm", "Thiên Hậu"];
  const THIEN_TUONG_INFO = {
    "Quý Nhân": { hanh: "Thổ", y: "Cát tường, quý nhân phù trợ" },
    "Đằng Xà": { hanh: "Hỏa", y: "Kinh hãi, hư ảo, tai quái" },
    "Chu Tước": { hanh: "Hỏa", y: "Văn thư, khẩu thiệt, tin tức" },
    "Lục Hợp": { hanh: "Mộc", y: "Hòa hợp, giao dịch, hôn nhân" },
    "Câu Trần": { hanh: "Thổ", y: "Vướng mắc, tranh chấp, kiện tụng" },
    "Thanh Long": { hanh: "Mộc", y: "Cát khánh, tài lộc, hỷ sự" },
    "Thiên Không": { hanh: "Thổ", y: "Hư giả, trống rỗng, lừa dối" },
    "Bạch Hổ": { hanh: "Kim", y: "Tang tật, bệnh tai, hung sự" },
    "Thái Thường": { hanh: "Thổ", y: "Yến tiệc, ăn uống, phục sức" },
    "Huyền Vũ": { hanh: "Thủy", y: "Trộm cắp, ám muội, mất mát" },
    "Thái Âm": { hanh: "Kim", y: "Âm thầm, riêng tư, nữ nhân" },
    "Thiên Hậu": { hanh: "Thủy", y: "Ân trạch, nữ chủ, sinh dưỡng" },
  };
  const GIO_BAN_NGAY = new Set(["Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân"]);
  const QUY_NHAN_TABLE = {
    "Giáp,Mậu,Canh": { ngay: "Sửu", dem: "Mùi" },
    "Ất,Kỷ": { ngay: "Tý", dem: "Thân" },
    "Bính,Đinh": { ngay: "Hợi", dem: "Dậu" },
    "Nhâm,Quý": { ngay: "Tỵ", dem: "Mão" },
    "Tân": { ngay: "Ngọ", dem: "Dần" },
  };
  function quyNhanCungOf(canName, isDay) {
    for (const key in QUY_NHAN_TABLE) {
      if (key.split(",").includes(canName)) return chiIdx(QUY_NHAN_TABLE[key][isDay ? "ngay" : "dem"]);
    }
    return null;
  }
  const QUY_THUAN_SET = new Set(["Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn"]);
  function thienTuongMap(canNgayIdx, gioChiemChiIdx) {
    const isDay = GIO_BAN_NGAY.has(chiAt(gioChiemChiIdx).name);
    const qCung = quyNhanCungOf(canAt(canNgayIdx).name, isDay);
    const thuan = QUY_THUAN_SET.has(chiAt(qCung).name);
    const map = {}; // cungChiIdx -> ten thien tuong
    for (let k = 0; k < 12; k++) {
      const cung = thuan ? (qCung + k) % 12 : (qCung - k + 120) % 12;
      map[cung] = THIEN_TUONG_ORDER[k];
    }
    return { isDay, qCung, thuan, map };
  }

  // ---- Bài 2 / 3: Lục Thân (so với Nhật Can) ---------------------------------
  function lucThanOf(hanhHao, canNgayHanh) {
    const rel = quanHeHanh(canNgayHanh, hanhHao); // canNgay so hanhHao
    // rel: 'ngang' | 'sinh'(can sinh hao) | 'nghich-sinh'(hao sinh can) | 'khac'(can khac hao) | 'nghich-khac'(hao khac can)
    if (rel === "ngang") return "Huynh Đệ";
    if (rel === "nghich-sinh") return "Phụ Mẫu"; // hao sinh ra can
    if (rel === "sinh") return "Tử Tôn"; // can sinh ra hao
    if (rel === "nghich-khac") return "Quan Quỷ"; // hao khac can
    return "Thê Tài"; // can khac hao
  }

  // ---- Bài 3: Dụng Thần theo loại câu hỏi ------------------------------------
  const DUNG_THAN_TABLE = [
    { loai: "Hôn nhân (nam hỏi vợ/bạn gái)", lucThan: "Thê Tài" },
    { loai: "Hôn nhân (nữ hỏi chồng/bạn trai)", lucThan: "Quan Quỷ" },
    { loai: "Tài vận / Cầu tài", lucThan: "Thê Tài" },
    { loai: "Bệnh tật", lucThan: "Quan Quỷ" },
    { loai: "Kiện tụng", lucThan: "Quan Quỷ" },
    { loai: "Thất vật (đồ vật/tài sản)", lucThan: "Thê Tài" },
    { loai: "Khoa cử / Công danh", lucThan: "Quan Quỷ" },
  ];

  // ---- Bài 3: Vượng Tướng Hưu Tù Tử ------------------------------------------
  // hàng = mùa (0 Xuân,1 Hạ,2 Thu,3 Đông), cột = HANH_ORDER index
  const VTHTT = [
    ["Vượng", "Tướng", "Tử", "Tù", "Hưu"], // Xuân
    ["Hưu", "Vượng", "Tướng", "Tử", "Tù"], // Hạ
    ["Tử", "Tù", "Hưu", "Vượng", "Tướng"], // Thu
    ["Tướng", "Tử", "Tù", "Hưu", "Vượng"], // Đông
  ];
  function vuongSuyOf(hanh, muaIdx) { return VTHTT[muaIdx][hIdx(hanh)]; }

  // ---- Bài 3: Không Vong -----------------------------------------------------
  const KHONG_VONG_BY_TUAN = [
    ["Tuất", "Hợi"], ["Thân", "Dậu"], ["Ngọ", "Mùi"],
    ["Thìn", "Tỵ"], ["Dần", "Mão"], ["Tý", "Sửu"],
  ];
  function vitTri60(canIdxV, chiIdxV) {
    for (let k = 0; k < 60; k++) { if (k % 10 === canIdxV && k % 12 === chiIdxV) return k; }
    return -1;
  }
  function khongVongOf(canNgayIdx, chiNgayIdx) {
    const k = vitTri60(canNgayIdx, chiNgayIdx);
    const tuan = Math.floor(k / 10);
    return { tuan, chis: KHONG_VONG_BY_TUAN[tuan], viTri: k };
  }

  // ---- Bài 3: Hình Xung Hại Hợp (bảng 2.4.5, tra theo từng Chi) --------------
  const QUAN_HE_12CHI = {
    Tý: { hop: "Sửu", xung: "Ngọ", hai: "Mùi", hinh: ["Mão"] },
    Sửu: { hop: "Tý", xung: "Mùi", hai: "Ngọ", hinh: ["Tuất", "Mùi"] },
    Dần: { hop: "Hợi", xung: "Thân", hai: "Tỵ", hinh: ["Tỵ", "Thân"] },
    Mão: { hop: "Tuất", xung: "Dậu", hai: "Thìn", hinh: ["Tý"] },
    Thìn: { hop: "Dậu", xung: "Tuất", hai: "Mão", hinh: ["Thìn"] },
    Tỵ: { hop: "Thân", xung: "Hợi", hai: "Dần", hinh: ["Dần", "Thân"] },
    Ngọ: { hop: "Mùi", xung: "Tý", hai: "Sửu", hinh: ["Ngọ"] },
    Mùi: { hop: "Ngọ", xung: "Sửu", hai: "Tý", hinh: ["Sửu", "Tuất"] },
    Thân: { hop: "Tỵ", xung: "Dần", hai: "Hợi", hinh: ["Dần", "Tỵ"] },
    Dậu: { hop: "Thìn", xung: "Mão", hai: "Tuất", hinh: ["Dậu"] },
    Tuất: { hop: "Mão", xung: "Thìn", hai: "Dậu", hinh: ["Sửu", "Mùi"] },
    Hợi: { hop: "Dần", xung: "Tỵ", hai: "Thân", hinh: ["Hợi"] },
  };

  // ---- Bài 4: Bát Chuyên / Phục Ngâm / Phản Ngâm nhận diện -------------------
  function nhanDienCachCucDacBiet(offset, canNgayIdx, chiNgayIdx) {
    if (offset === 0) return "Phục Ngâm";
    if (offset === 6) return "Phản Ngâm";
    if (chiIdx(KY_CUNG[canAt(canNgayIdx).name]) === chiNgayIdx) return "Bát Chuyên (nghi vấn — cần kiểm thêm không Tặc/Khắc)";
    return null;
  }

  // ---- Bài 4: Niên Mệnh (Bản Mệnh / Hành Niên) -------------------------------
  function namCanChi(year) {
    const can = (((year - 4) % 10) + 10) % 10;
    const chi = (((year - 4) % 12) + 12) % 12;
    return { can, chi };
  }
  const HANH_NIEN_NAM = ["Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu"];
  const HANH_NIEN_NU = ["Thân", "Mùi", "Ngọ", "Tỵ", "Thìn", "Mão", "Dần", "Sửu", "Tý", "Hợi", "Tuất", "Dậu"];
  function hanhNienOf(tuoiHu, gioiTinh) {
    const idx = ((tuoiHu - 1) % 12 + 12) % 12;
    return gioiTinh === "nam" ? HANH_NIEN_NAM[idx] : HANH_NIEN_NU[idx];
  }

  // ---- Bài 4: Thần Sát bổ sung (theo Tam Hợp Cục) ----------------------------
  const TAM_HOP_CUC = [
    { chis: ["Thân", "Tý", "Thìn"], dichMa: "Dần", kiepSat: "Tỵ", vongThan: "Hợi", hoaCai: "Thìn" },
    { chis: ["Dần", "Ngọ", "Tuất"], dichMa: "Thân", kiepSat: "Hợi", vongThan: "Tỵ", hoaCai: "Tuất" },
    { chis: ["Tỵ", "Dậu", "Sửu"], dichMa: "Hợi", kiepSat: "Dần", vongThan: "Thân", hoaCai: "Sửu" },
    { chis: ["Hợi", "Mão", "Mùi"], dichMa: "Tỵ", kiepSat: "Thân", vongThan: "Dần", hoaCai: "Mùi" },
  ];
  function thanSatOf(chiName) {
    return TAM_HOP_CUC.find((g) => g.chis.includes(chiName));
  }

  // ---- export -----------------------------------------------------------------
  global.LN = {
    CAN, CHI, canIdx, chiIdx, canAt, chiAt,
    HANH_ORDER, quanHeHanh, hanhSinhRa, hanhKhacAi,
    BAT_QUAI, TIET_KHI, NGUYET_TUONG_BY_TRUNGKHI, NGUYET_TUONG_TEN,
    tietKhiIndexOf, nguyetTuongOf, muaOf, MUA_TEN,
    GIO_CHIEM_KHUNG, chiOfHour,
    julianDayNumber, canChiNgay, canChiGio,
    KY_CUNG, thienBanBuilder, tuKhoa, tacKhac, tamTruyen,
    THIEN_TUONG_ORDER, THIEN_TUONG_INFO, quyNhanCungOf, thienTuongMap,
    lucThanOf, DUNG_THAN_TABLE, VTHTT, vuongSuyOf,
    KHONG_VONG_BY_TUAN, vitTri60, khongVongOf,
    QUAN_HE_12CHI, nhanDienCachCucDacBiet,
    namCanChi, hanhNienOf, TAM_HOP_CUC, thanSatOf,
  };
})(window);
