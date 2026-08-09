/* ============================================================================
   Sinh đề luyện tập — mỗi hàm dùng LN (engine.js) để TỰ TÍNH đáp án đúng,
   không có đáp án nào được gõ tay — tránh sai số khi sinh số lượng lớn.
   ============================================================================ */
(function (global) {
  "use strict";
  const LN = global.LN;

  // ---- RNG có seed (mulberry32) để mỗi lượt "Làm đề mới" ra bộ khác nhau ---
  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
  function pickInt(rng, min, max) { return min + Math.floor(rng() * (max - min + 1)); }
  function shuffle(rng, arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  // ngày hợp lệ: Dương Can + Dương Chi, hoặc Âm Can + Âm Chi
  function randomValidCanChiNgay(rng) {
    const canI = pickInt(rng, 0, 9);
    const canYY = LN.CAN[canI].yy;
    const validChis = LN.CHI.map((c, i) => i).filter((i) => LN.CHI[i].yy === canYY);
    const chiI = pick(rng, validChis);
    return { canI, chiI };
  }
  function fmtChi(i) { return LN.CHI[i].name; }
  function fmtCan(i) { return LN.CAN[i].name; }
  function daysInMonth(y, m) { return new Date(y, m, 0).getDate(); }
  function randomDate(rng, yFrom, yTo) {
    const y = pickInt(rng, yFrom, yTo);
    const m = pickInt(rng, 1, 12);
    const d = pickInt(rng, 1, daysInMonth(y, m));
    return { y, m, d };
  }
  const pad2 = (n) => String(n).padStart(2, "0");

  // ============================================================================
  // BÀI 0 — Nền tảng
  // ============================================================================
  function bank0(rng) {
    const items = [];
    LN.CAN.forEach((c) => {
      items.push({ topic: "Thiên Can", q: `Thiên Can **${c.name}** (${c.han}) thuộc Âm hay Dương? Ngũ Hành gì?`, a: `${c.yy}, hành **${c.hanh}**.` });
    });
    LN.CHI.forEach((c) => {
      items.push({ topic: "Địa Chi", q: `Địa Chi **${c.name}** (${c.han}, con ${c.convat}) thuộc Âm hay Dương? Ngũ Hành gì?`, a: `${c.yy}, hành **${c.hanh}**.` });
    });
    LN.HANH_ORDER.forEach((a) => {
      LN.HANH_ORDER.forEach((b) => {
        if (a === b) return;
        const rel = LN.quanHeHanh(a, b);
        const label = { sinh: `**${a} sinh ${b}**`, "nghich-sinh": `**${b} sinh ${a}** (tức ${a} được ${b} sinh)`, khac: `**${a} khắc ${b}**`, "nghich-khac": `**${b} khắc ${a}** (tức ${a} bị ${b} khắc)` }[rel];
        items.push({ topic: "Ngũ Hành sinh khắc", q: `${a} và ${b} có quan hệ sinh khắc gì?`, a: label });
      });
    });
    LN.BAT_QUAI.forEach((q) => {
      items.push({ topic: "Bát Quái", q: `Quái **${q.name}** (${q.han}, tượng ${q.tuong}) ở phương vị nào? Ngũ Hành gì?`, a: `Phương **${q.phuongVi}**, hành **${q.hanh}** (số Lạc Thư ${q.lacThu}).` });
    });
    for (let i = 0; i < 22; i++) {
      const { y, m, d } = randomDate(rng, 2020, 2035);
      const r = LN.canChiNgay(y, m, d);
      items.push({ topic: "Can Chi Ngày", q: `Tính Can Chi của ngày **${pad2(d)}/${pad2(m)}/${y}** (dương lịch) bằng công thức số ngày Julius.`, a: `Ngày **${fmtCan(r.can)} ${fmtChi(r.chi)}** (N = ${r.jdn}; Can = (N+9) mod 10; Chi = (N+1) mod 12).` });
    }
    for (let i = 0; i < 22; i++) {
      const canI = pickInt(rng, 0, 9);
      const chiGioI = pickInt(rng, 0, 11);
      const g = LN.canChiGio(canI, chiGioI);
      items.push({ topic: "Can Chi Giờ (Ngũ Thử Độn)", q: `Ngày Can **${fmtCan(canI)}**, giờ chiêm là giờ **${fmtChi(chiGioI)}** (${LN.GIO_CHIEM_KHUNG[chiGioI]}). Tính Can Chi giờ đó bằng Ngũ Thử Độn.`, a: `Giờ **${fmtCan(g.can)} ${fmtChi(g.chi)}**.` });
    }
    for (let i = 0; i < 17; i++) {
      const m = pickInt(rng, 1, 12), d = pickInt(rng, 1, daysInMonth(2027, m));
      const tk = LN.tietKhiIndexOf(m, d);
      items.push({ topic: "24 tiết khí", q: `Ngày **${pad2(d)}/${pad2(m)}** (dương lịch, xấp xỉ) đang thuộc tiết khí nào?`, a: `**${LN.TIET_KHI[tk].name}** (${LN.TIET_KHI[tk].han}).` });
    }
    for (let i = 0; i < 17; i++) {
      const h = pickInt(rng, 0, 23), mnt = pick(rng, [0, 15, 30, 45]);
      const chiI = LN.chiOfHour(h);
      items.push({ topic: "Giờ chiêm", q: `Thời điểm **${pad2(h)}:${pad2(mnt)}** (giờ hành chính) rơi vào giờ chiêm (giờ Chi) nào?`, a: `Giờ **${fmtChi(chiI)}** (khung ${LN.GIO_CHIEM_KHUNG[chiI]}).` });
    }
    return items;
  }

  // ============================================================================
  // BÀI 1 — Cấu trúc bàn
  // ============================================================================
  function bank1(rng) {
    const items = [];
    Object.keys(LN.KY_CUNG).forEach((can) => {
      items.push({ topic: "Thập Can ký cung", q: `Thiên Can **${can}** ký cung tại Địa Chi nào?`, a: `Ký cung tại **${LN.KY_CUNG[can]}**.` });
    });
    for (let i = 0; i < 32; i++) {
      const ntI = pickInt(rng, 0, 11), gioI = pickInt(rng, 0, 11);
      const tb = LN.thienBanBuilder(ntI, gioI);
      const cungI = pickInt(rng, 0, 11);
      items.push({
        topic: "An Thiên Bàn",
        q: `Nguyệt Tướng = **${fmtChi(ntI)}**, Giờ chiêm = **${fmtChi(gioI)}**. Sau khi an Thiên Bàn, cung Địa Bàn **${fmtChi(cungI)}** mang chữ Thiên Bàn gì?`,
        a: `Thiên Bàn tại cung ${fmtChi(cungI)} = **${fmtChi(tb.at(cungI))}** (độ lệch = ${tb.offset}).`,
      });
    }
    for (let i = 0; i < 30; i++) {
      const ntI = pickInt(rng, 0, 11), gioI = pickInt(rng, 0, 11);
      const tb = LN.thienBanBuilder(ntI, gioI);
      const { canI, chiI } = randomValidCanChiNgay(rng);
      const khoa = LN.tuKhoa(canI, chiI, tb);
      const kIdx = pickInt(rng, 0, 3);
      const k = khoa[kIdx];
      const haLabel = k.haCan !== null ? fmtCan(k.haCan) : fmtChi(k.haChi);
      items.push({
        topic: "Tứ Khóa",
        q: `Ngày **${fmtCan(canI)} ${fmtChi(chiI)}**, Nguyệt Tướng **${fmtChi(ntI)}**, Giờ chiêm **${fmtChi(gioI)}**. Tính **${k.label}** (Thượng/Hạ).`,
        a: `${k.label} = **${fmtChi(k.thuongChi)} / ${haLabel}**.`,
      });
    }
    for (let i = 0; i < 20; i++) {
      const tkI = pickInt(rng, 0, 23);
      const nt = LN.nguyetTuongOf(tkI);
      items.push({ topic: "Nguyệt Tướng", q: `Tiết khí **${LN.TIET_KHI[tkI].name}** dùng Nguyệt Tướng nào?`, a: `Nguyệt Tướng **${nt} (${LN.NGUYET_TUONG_TEN[nt]})**.` });
    }
    for (let i = 0; i < 18; i++) {
      const ntI = pickInt(rng, 0, 11), gioI = pickInt(rng, 0, 11);
      const tb = LN.thienBanBuilder(ntI, gioI);
      const label = tb.offset === 0 ? "Phục Ngâm (Thiên Bàn trùng Địa Bàn)" : tb.offset === 6 ? "Phản Ngâm (Thiên Bàn đối xung Địa Bàn)" : "trường hợp bình thường (không Phục/Phản Ngâm)";
      items.push({ topic: "Nhận diện nhanh", q: `Nguyệt Tướng **${fmtChi(ntI)}**, Giờ chiêm **${fmtChi(gioI)}** — đây có phải Phục Ngâm hay Phản Ngâm không?`, a: `Độ lệch = ${tb.offset} → **${label}**.` });
    }
    return items;
  }

  // ============================================================================
  // BÀI 2 — Tam Truyền & Thập Nhị Thiên Tướng
  // ============================================================================
  function randomCleanTacKhac(rng, maxTry = 60) {
    for (let t = 0; t < maxTry; t++) {
      const ntI = pickInt(rng, 0, 11), gioI = pickInt(rng, 0, 11);
      const tb = LN.thienBanBuilder(ntI, gioI);
      if (tb.offset === 0 || tb.offset === 6) continue; // bỏ Phục/Phản Ngâm ở đây
      const { canI, chiI } = randomValidCanChiNgay(rng);
      const khoa = LN.tuKhoa(canI, chiI, tb);
      const tk = LN.tacKhac(khoa, canI);
      if (tk.chosen) return { ntI, gioI, tb, canI, chiI, khoa, tk };
    }
    return null;
  }
  function bank2(rng) {
    const items = [];
    for (let i = 0; i < 34; i++) {
      const r = randomCleanTacKhac(rng);
      if (!r) continue;
      const modeLabel = r.tk.mode === "tac" ? "Tặc (Hạ khắc Thượng)" : "Khắc (Thượng khắc Hạ)";
      const bd = r.tk.note === "bi-dung" ? " (phân định bằng Bỉ Dụng Pháp — so Âm/Dương Chi Thượng thần với Can Ngày)" : "";
      items.push({
        topic: "Tặc Khắc Pháp",
        q: `Ngày **${fmtCan(r.canI)} ${fmtChi(r.chiI)}**, Nguyệt Tướng **${fmtChi(r.ntI)}**, Giờ chiêm **${fmtChi(r.gioI)}**. Áp dụng Tặc Khắc Pháp, tìm **Sơ Truyền**.`,
        a: `Sơ Truyền = **${fmtChi(r.tk.chosen.thuongChi)}** — lấy Thượng của ${r.tk.chosen.label}, trường hợp ${modeLabel}${bd}.`,
      });
    }
    for (let i = 0; i < 22; i++) {
      const r = randomCleanTacKhac(rng);
      if (!r) continue;
      const tt = LN.tamTruyen(r.tk.chosen.thuongChi, r.tb);
      items.push({
        topic: "Tam Truyền đầy đủ",
        q: `Tiếp câu trên (ngày **${fmtCan(r.canI)} ${fmtChi(r.chiI)}**, NT **${fmtChi(r.ntI)}**, Giờ **${fmtChi(r.gioI)}**): cho biết Sơ Truyền = **${fmtChi(tt.so)}**. Tìm Trung Truyền và Mạt Truyền.`,
        a: `Sơ **${fmtChi(tt.so)}** → Trung **${fmtChi(tt.trung)}** → Mạt **${fmtChi(tt.mat)}**.`,
      });
    }
    LN.CAN.forEach((c) => {
      [true, false].forEach((isDay) => {
        const cung = LN.quyNhanCungOf(c.name, isDay);
        items.push({ topic: "Quý Nhân", q: `Can Ngày **${c.name}**, giờ chiêm ban ${isDay ? "ngày" : "đêm"} — Quý Nhân an tại cung nào?`, a: `Cung **${fmtChi(cung)}**.` });
      });
    });
    for (let i = 0; i < 20; i++) {
      const canI = pickInt(rng, 0, 9), gioI = pickInt(rng, 0, 11);
      const tt = LN.thienTuongMap(canI, gioI);
      items.push({
        topic: "Thuận / Nghịch Thiên Tướng",
        q: `Can Ngày **${fmtCan(canI)}**, giờ chiêm **${fmtChi(gioI)}**. Quý Nhân an tại cung nào, và 11 Thiên Tướng còn lại xếp thuận hay nghịch?`,
        a: `Quý Nhân tại **${fmtChi(tt.qCung)}** → nhóm ${tt.thuan ? "Hợi-Tý-Sửu-Dần-Mão-Thìn" : "Tỵ-Ngọ-Mùi-Thân-Dậu-Tuất"} → **${tt.thuan ? "Thuận" : "Nghịch"}**. (Không dùng quy tắc tắt Dương/Âm ngày — xem Bài học 2, mục 2.3.3.)`,
      });
    }
    for (let i = 0; i < 20; i++) {
      const canI = pickInt(rng, 0, 9), gioI = pickInt(rng, 0, 11);
      const tt = LN.thienTuongMap(canI, gioI);
      const cungI = pickInt(rng, 0, 11);
      items.push({ topic: "Tra Thiên Tướng", q: `Can Ngày **${fmtCan(canI)}**, giờ chiêm **${fmtChi(gioI)}**. Thiên Tướng nào đóng tại cung **${fmtChi(cungI)}**?`, a: `**${tt.map[cungI]}** (hành ${LN.THIEN_TUONG_INFO[tt.map[cungI]].hanh} — ${LN.THIEN_TUONG_INFO[tt.map[cungI]].y}).` });
    }
    LN.HANH_ORDER.forEach((canHanh) => {
      LN.HANH_ORDER.forEach((haoHanh) => {
        const lt = LN.lucThanOf(haoHanh, canHanh);
        items.push({ topic: "Lục Thân", q: `Nhật Can hành **${canHanh}**, một hào mang hành **${haoHanh}**. Hào đó là Lục Thân gì?`, a: `**${lt}**.` });
      });
    });
    return items;
  }

  // ============================================================================
  // BÀI 3 — Luận đoán cơ bản
  // ============================================================================
  function bank3(rng) {
    const items = [];
    LN.DUNG_THAN_TABLE.forEach((r) => {
      items.push({ topic: "Dụng Thần", q: `Xem việc **"${r.loai}"** — Dụng Thần chính là Lục Thân nào?`, a: `**${r.lucThan}**.` });
      items.push({ topic: "Dụng Thần (ngược)", q: `Lục Thân **${r.lucThan}** vừa được dùng làm Dụng Thần chính cho loại việc nào trong bảng? (một trong các đáp án đúng: ${LN.DUNG_THAN_TABLE.filter(x=>x.lucThan===r.lucThan).map(x=>x.loai).join("; ")})`, a: `Ví dụ đúng: **${r.loai}**.` });
    });
    LN.MUA_TEN.forEach((mua, mi) => {
      LN.HANH_ORDER.forEach((h) => {
        items.push({ topic: "Vượng Tướng Hưu Tù Tử", q: `Mùa **${mua}**, hành **${h}** đang ở trạng thái nào (Vượng/Tướng/Hưu/Tù/Tử)?`, a: `**${LN.vuongSuyOf(h, mi)}**.` });
      });
    });
    for (let i = 0; i < 25; i++) {
      const { canI, chiI } = randomValidCanChiNgay(rng);
      const kv = LN.khongVongOf(canI, chiI);
      items.push({ topic: "Không Vong", q: `Ngày **${fmtCan(canI)} ${fmtChi(chiI)}** thuộc Tuần nào? 2 Địa Chi Không Vong là gì?`, a: `Tuần **${["Giáp Tý", "Giáp Tuất", "Giáp Thân", "Giáp Ngọ", "Giáp Thìn", "Giáp Dần"][kv.tuan]}** → Không Vong = **${kv.chis.join(", ")}**.` });
    }
    LN.CHI.forEach((c) => {
      const r = LN.QUAN_HE_12CHI[c.name];
      items.push({ topic: "Lục Hợp", q: `Địa Chi **${c.name}** Lục Hợp với chi nào?`, a: `**${r.hop}**.` });
      items.push({ topic: "Lục Xung", q: `Địa Chi **${c.name}** Lục Xung với chi nào?`, a: `**${r.xung}**.` });
      items.push({ topic: "Lục Hại", q: `Địa Chi **${c.name}** Lục Hại với chi nào?`, a: `**${r.hai}**.` });
      items.push({ topic: "Tam Hình", q: `Địa Chi **${c.name}** nằm trong quan hệ Hình với (những) chi nào?`, a: `**${r.hinh.join(", ")}**.` });
    });
    for (let i = 0; i < 20; i++) {
      const aI = pickInt(rng, 0, 11), bI = pickInt(rng, 0, 11);
      if (aI === bI) continue;
      const a = LN.CHI[aI].name, b = LN.CHI[bI].name, r = LN.QUAN_HE_12CHI[a];
      let rel = "không có quan hệ Hình/Xung/Hại/Hợp đặc biệt";
      if (r.hop === b) rel = "**Lục Hợp**";
      else if (r.xung === b) rel = "**Lục Xung**";
      else if (r.hai === b) rel = "**Lục Hại**";
      else if (r.hinh.includes(b)) rel = "**Tam Hình**";
      items.push({ topic: "Quan hệ 2 Chi", q: `Hai Địa Chi **${a}** và **${b}** có quan hệ gì (Hợp/Xung/Hại/Hình/không)?`, a: rel + "." });
    }
    return items;
  }

  // ============================================================================
  // BÀI 4 — Nâng cao và cách cục đặc biệt
  // ============================================================================
  function bank4(rng) {
    const items = [];
    for (let i = 0; i < 30; i++) {
      const ntI = pickInt(rng, 0, 11), gioI = pickInt(rng, 0, 11);
      const tb = LN.thienBanBuilder(ntI, gioI);
      const label = tb.offset === 0 ? "Phục Ngâm" : tb.offset === 6 ? "Phản Ngâm" : "bình thường";
      items.push({ topic: "Phục Ngâm / Phản Ngâm", q: `Nguyệt Tướng **${fmtChi(ntI)}**, Giờ chiêm **${fmtChi(gioI)}** → độ lệch bao nhiêu? Đây là cách cục gì?`, a: `Độ lệch = **${tb.offset}** → **${label}**.` });
    }
    const batChuyenValid = [["Giáp", "Dần"], ["Đinh", "Mùi"], ["Kỷ", "Mùi"], ["Canh", "Thân"], ["Quý", "Sửu"]];
    for (let i = 0; i < 20; i++) {
      let canName, chiName, isBC;
      if (rng() < 0.5) { const p = pick(rng, batChuyenValid); canName = p[0]; chiName = p[1]; isBC = true; }
      else { const { canI, chiI } = randomValidCanChiNgay(rng); canName = fmtCan(canI); chiName = fmtChi(chiI); isBC = LN.KY_CUNG[canName] === chiName; }
      items.push({ topic: "Bát Chuyên", q: `Ngày **${canName} ${chiName}** — Can ký cung tại **${LN.KY_CUNG[canName]}**. Đây có phải điều kiện "đồng cung" của Bát Chuyên không?`, a: isBC ? `**Có** — ${canName} ký cung đúng tại ${chiName}, trùng Chi Ngày → thỏa điều kiện đồng cung của Bát Chuyên Pháp.` : `**Không** — ${canName} ký cung tại ${LN.KY_CUNG[canName]}, khác Chi Ngày (${chiName}).` });
    }
    for (let i = 0; i < 30; i++) {
      const year = pickInt(rng, 1955, 2020);
      const gioiTinh = pick(rng, ["nam", "nu"]);
      const nc = LN.namCanChi(year);
      const tuoiHu = pickInt(rng, 1, 80);
      const hn = LN.hanhNienOf(tuoiHu, gioiTinh);
      items.push({
        topic: "Bản Mệnh / Hành Niên",
        q: `Người **${gioiTinh === "nam" ? "nam" : "nữ"}** sinh năm **${year}**. Bản Mệnh là Chi nào? Ở tuổi hư **${tuoiHu}** tuổi, Hành Niên tại cung nào?`,
        a: `Bản Mệnh = Chi năm sinh = **${fmtChi(nc.chi)}** (năm ${fmtCan(nc.can)} ${fmtChi(nc.chi)}). Hành Niên tuổi ${tuoiHu} = cung **${hn}** (${gioiTinh === "nam" ? "Nam khởi Dần thuận" : "Nữ khởi Thân nghịch"}).`,
      });
    }
    for (let i = 0; i < 30; i++) {
      const chiI = pickInt(rng, 0, 11);
      const chiName = fmtChi(chiI);
      const g = LN.thanSatOf(chiName);
      const which = pick(rng, ["dichMa", "kiepSat", "vongThan", "hoaCai"]);
      const label = { dichMa: "Dịch Mã", kiepSat: "Kiếp Sát", vongThan: "Vong Thần", hoaCai: "Hoa Cái" }[which];
      items.push({ topic: "Thần Sát bổ sung", q: `Chi gốc (Nhật Chi hoặc Niên Chi) là **${chiName}** (thuộc Tam Hợp Cục ${g.chis.join("-")}). **${label}** ở cung nào?`, a: `**${g[which]}**.` });
    }
    return items;
  }

  // ============================================================================
  // BÀI 5 — Thực chiến (đạo đức + ôn tập tổng hợp)
  // ============================================================================
  const DAO_DUC_SCENARIOS = [
    { tinh: "Một người hỏi có nên tin theo kết quả Lục Nhâm để **bỏ hẳn thuốc đang điều trị** theo chỉ định bác sĩ hay không.", dung: false, ly: "Y tế thuộc nhóm 3 lĩnh vực cấm dùng Lục Nhâm thay thế tư vấn chuyên môn (mục 5.4 giáo trình gốc, mục 2.4.2 Bài 5) — chỉ nên tham khảo góc nhìn, không thay thế chỉ định y khoa." },
    { tinh: "Một người bạn hỏi vui \"tuần này xuất hành có thuận không\" trước khi đi du lịch ngắn ngày.", dung: true, ly: "Đây là câu hỏi tham khảo, không có hệ quả pháp lý/y tế/tài chính lớn — thuộc nhóm tình huống phù hợp để tham khảo Lục Nhâm." },
    { tinh: "Một người đang trong vụ kiện tụng hỏi lập quẻ để **quyết định có nên ký một thỏa thuận pháp lý quan trọng** hay không, thay vì hỏi luật sư.", dung: false, ly: "Pháp lý thuộc nhóm lĩnh vực cấm dùng thay thế tư vấn chuyên môn — nên khuyến khích hỏi luật sư, quẻ chỉ mang tính tham khảo góc nhìn." },
    { tinh: "Một người hỏi lập quẻ xem **có nên dồn toàn bộ tiền tiết kiệm vào một khoản đầu tư rủi ro cao** hay không, dựa hoàn toàn vào kết quả quẻ.", dung: false, ly: "Tài chính lớn thuộc nhóm lĩnh vực cấm dùng Lục Nhâm làm căn cứ tuyệt đối — quyết định tài chính lớn cần tư vấn chuyên môn, quẻ chỉ là một góc nhìn tham khảo." },
    { tinh: "Tự lập một quẻ mỗi ngày với một câu hỏi nhỏ (ví dụ hôm nay công việc có thuận không) để luyện phản xạ, có ghi chép đối chiếu kết quả sau đó.", dung: true, ly: "Đúng tinh thần mục 5.2 (Tự lập quẻ mỗi ngày) — dùng để rèn luyện, có đối chiếu kết quả thực tế, không dùng để quyết định việc lớn." },
    { tinh: "Khi tư vấn quẻ cho người khác về một vấn đề nhạy cảm, không nhắc gì đến giới hạn của phương pháp, trình bày kết quả như một điều chắc chắn sẽ xảy ra.", dung: false, ly: "Vi phạm nguyên tắc minh bạch giới hạn (mục 5.4) — luôn cần nhắc đây là công cụ tham khảo, không phải tiên đoán chắc chắn." },
    { tinh: "Ghi lại đầy đủ vào nhật ký luận quẻ: câu hỏi, lá số, luận đoán, và **quay lại đối chiếu kết quả thực tế** sau này, kể cả khi luận sai.", dung: true, ly: "Đúng tinh thần mục 5.1 (Nhật ký luận quẻ) — đối chiếu cả trường hợp sai là bước quan trọng nhất để tiến bộ." },
    { tinh: "Một người hỏi lập quẻ để xem **kết quả xét nghiệm bệnh sắp tới sẽ là gì**, muốn dựa vào đó để quyết định có đi khám hay không.", dung: false, ly: "Liên quan y tế trực tiếp — nên khuyến khích đi khám, không dùng quẻ để quyết định có khám bệnh hay không." },
    { tinh: "Phân tích lại một case study trong cổ thư theo đúng quy trình 7 bước đã học, so sánh cách luận của mình với cách luận trong sách.", dung: true, ly: "Đúng tinh thần mục 5.3 (Học từ case study) — cách học chuẩn, không phải hành nghề thật." },
    { tinh: "Xem quẻ hộ một người hỏi \"tuần này có nên chủ động hỏi chuyện với một người bạn hay không\" (việc giao tiếp thông thường, không có rủi ro lớn).", dung: true, ly: "Thuộc tình huống phù hợp để tham khảo — việc nhỏ, không phải quyết định y tế/pháp lý/tài chính lớn." },
  ];
  function bank5DaoDuc(rng) {
    const items = [];
    for (let i = 0; i < 30; i++) {
      const s = pick(rng, DAO_DUC_SCENARIOS);
      items.push({ topic: "Giới hạn đạo đức", q: `Tình huống: *${s.tinh}* — Theo giới hạn đạo đức đã học (mục 5.4), việc này **có phù hợp** để dựa vào Lục Nhâm không?`, a: `${s.dung ? "**Phù hợp** (có thể tham khảo)" : "**Không phù hợp** — cần thận trọng / nên tìm chuyên môn khác"}. Lý do: ${s.ly}` });
    }
    return items;
  }
  function bank5(rng) {
    const items = bank5DaoDuc(rng);
    // Ôn tập tổng hợp: rút ngẫu nhiên từ toàn bộ 5 bài trước — đúng tinh thần
    // Giai đoạn 5 "thực chiến = ứng dụng lại mọi kiến thức đã học".
    const pools = [bank0(rng), bank1(rng), bank2(rng), bank3(rng), bank4(rng)];
    const combined = [].concat(...pools);
    const sample = shuffle(rng, combined).slice(0, 80).map((it) => ({ ...it, topic: `Ôn tập tổng hợp — ${it.topic}` }));
    return items.concat(sample);
  }

  // ============================================================================
  function buildBank(lessonId, seed) {
    const rng = mulberry32(seed >>> 0);
    const raw = { 0: bank0, 1: bank1, 2: bank2, 3: bank3, 4: bank4, 5: bank5 }[lessonId](rng);
    const withIds = raw.map((it, i) => ({ id: `${lessonId}-${i}`, ...it }));
    return shuffle(mulberry32((seed ^ 0x9e3779b9) >>> 0), withIds);
  }

  global.LN_GEN = { buildBank, mulberry32 };
})(window);
