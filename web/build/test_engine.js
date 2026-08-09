// Node test harness: load engine.js (browser-style, attaches to `window`)
global.window = global;
require("../engine.js");
const LN = global.LN;

let pass = 0, fail = 0;
function check(label, got, expect) {
  const g = JSON.stringify(got), e = JSON.stringify(expect);
  if (g === e) { pass++; console.log(`OK   ${label}`); }
  else { fail++; console.log(`FAIL ${label}\n     got:    ${g}\n     expect: ${e}`); }
}

// ---- Bài 0 worked example: 05/08/2026, giờ Ngọ -> ngày Tân Hợi, giờ Giáp Ngọ
{
  const r = LN.canChiNgay(2026, 8, 5);
  check("Bài0 JDN(2026-08-05)", r.jdn, 2461258);
  check("Bài0 Can Chi Ngày 05/08/2026", [LN.canAt(r.can).name, LN.chiAt(r.chi).name], ["Tân", "Hợi"]);

  const tk = LN.tietKhiIndexOf(8, 5);
  check("Bài0 tiết khí 05/08 = Đại Thử", LN.TIET_KHI[tk].name, "Đại Thử");

  const g = LN.canChiGio(r.can, LN.chiOfHour(12)); // giờ Ngọ ~ 12h
  check("Bài0 giờ 12h -> chi Ngọ", LN.chiAt(LN.chiOfHour(12)).name, "Ngọ");
  check("Bài0 Can Chi Giờ Ngọ ngày Tân Hợi = Giáp Ngọ", [LN.canAt(g.can).name, LN.chiAt(g.chi).name], ["Giáp", "Ngọ"]);
}

// ---- Bài 0 bài tập 6/7/8: mốc 05/08/2026=Tân Hợi -> 20/10/2026 & 25/12/2026 & 01/01/2027
{
  const a = LN.canChiNgay(2026, 10, 20);
  console.log("Bài0-BT6 20/10/2026 =", LN.canAt(a.can).name, LN.chiAt(a.chi).name, "(đối chiếu thủ công: cách mốc 76 ngày)");
  const b = LN.canChiNgay(2026, 12, 25);
  console.log("Bài0-BT7 25/12/2026 =", LN.canAt(b.can).name, LN.chiAt(b.chi).name);
  const c = LN.canChiNgay(2027, 1, 1);
  check("Bài0-BT8 JDN(2027-01-01)=2461407", c.jdn, 2461407);
  console.log("Bài0-BT8 01/01/2027 =", LN.canAt(c.can).name, LN.chiAt(c.chi).name);
}

// ---- Bài 1 mini ví dụ 2.3.4: Nguyệt Tướng=Hợi, Giờ=Tý -> bảng Thiên Bàn ----
{
  const tb = LN.thienBanBuilder(LN.chiIdx("Hợi"), LN.chiIdx("Tý"));
  const row = LN.CHI.map((c, i) => LN.chiAt(tb.at(i)).name);
  check("Bài1 mini-vd Thiên Bàn (NT=Hợi,Giờ=Tý)", row,
    ["Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất"]);
}

// ---- Bài 1 ví dụ chính: tiết Đại Thử (NT=Ngọ), giờ Ngọ, ngày Mậu Thân ------
{
  const tb = LN.thienBanBuilder(LN.chiIdx("Ngọ"), LN.chiIdx("Ngọ"));
  check("Bài1 chính: offset=0 (Phục Ngâm)", tb.offset, 0);
  const row = LN.CHI.map((c, i) => LN.chiAt(tb.at(i)).name);
  check("Bài1 chính: Thiên Bàn trùng Địa Bàn", row, LN.CHI.map((c) => c.name));
}

// ---- Bài 2 ví dụ: ngày Giáp Tý, NT=Ngọ, giờ Mão ----------------------------
{
  const canNgay = LN.canIdx("Giáp"), chiNgay = LN.chiIdx("Tý");
  const tb = LN.thienBanBuilder(LN.chiIdx("Ngọ"), LN.chiIdx("Mão"));
  const row = LN.CHI.map((c, i) => LN.chiAt(tb.at(i)).name);
  check("Bài2 Thiên Bàn (NT=Ngọ,Giờ=Mão)", row,
    ["Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần"]);

  const khoa = LN.tuKhoa(canNgay, chiNgay, tb);
  const khoaNames = khoa.map((k) => LN.chiAt(k.thuongChi).name);
  check("Bài2 Tứ Khóa Thượng (Tỵ,Thân,Mão,Ngọ)", khoaNames, ["Tỵ", "Thân", "Mão", "Ngọ"]);

  const tk = LN.tacKhac(khoa, canNgay);
  console.log("Bài2 Tặc/Khắc rows:", tk.rows.map(r => `${r.label}:${LN.chiAt(r.thuongChi).name}/${r.type}`).join(" | "));
  check("Bài2 chọn Khóa 2 (Tặc duy nhất)", tk.chosen && tk.chosen.label, "Khóa 2");
  check("Bài2 Sơ Truyền = Thân", LN.chiAt(tk.chosen.thuongChi).name, "Thân");

  const tt = LN.tamTruyen(tk.chosen.thuongChi, tb);
  console.log("Bài2 Tam Truyền:", LN.chiAt(tt.so).name, LN.chiAt(tt.trung).name, LN.chiAt(tt.mat).name);
}

// ---- Bài 0 đáp án BT6/7/8 (đối chiếu với đáp án gốc trong bài học) --------
{
  const a = LN.canChiNgay(2026, 10, 20);
  check("Bài0-BT6 20/10/2026 = Đinh Mão", [LN.canAt(a.can).name, LN.chiAt(a.chi).name], ["Đinh", "Mão"]);
  const b = LN.canChiNgay(2026, 12, 25);
  check("Bài0-BT7 25/12/2026 = Quý Dậu", [LN.canAt(b.can).name, LN.chiAt(b.chi).name], ["Quý", "Dậu"]);
  const c = LN.canChiNgay(2027, 1, 1);
  check("Bài0-BT8 01/01/2027 = Canh Thìn", [LN.canAt(c.can).name, LN.chiAt(c.chi).name], ["Canh", "Thìn"]);
}
// ---- Bài 0 BT9: Canh, giờ Dậu = Ất Dậu -------------------------------------
{
  const g = LN.canChiGio(LN.canIdx("Canh"), LN.chiIdx("Dậu"));
  check("Bài0-BT9 Canh, giờ Dậu = Ất Dậu", [LN.canAt(g.can).name, LN.chiAt(g.chi).name], ["Ất", "Dậu"]);
}
// ---- Bài 0 BT10: Quý, giờ Sửu = Quý Sửu; tiết khí 25/12 = Đông Chí --------
{
  const g = LN.canChiGio(LN.canIdx("Quý"), LN.chiIdx("Sửu"));
  check("Bài0-BT10c Quý, giờ Sửu = Quý Sửu", [LN.canAt(g.can).name, LN.chiAt(g.chi).name], ["Quý", "Sửu"]);
  const tk = LN.tietKhiIndexOf(12, 25);
  check("Bài0-BT10b tiết khí 25/12 = Đông Chí", LN.TIET_KHI[tk].name, "Đông Chí");
}
// ---- Nguyệt Tướng sanity: Đại Thử -> Ngọ; Đông Chí -> Sửu ------------------
{
  check("NguyệtTướng(Đại Thử)=Ngọ", LN.nguyetTuongOf(LN.TIET_KHI.findIndex(t=>t.name==="Đại Thử")), "Ngọ");
  check("NguyệtTướng(Đông Chí)=Sửu", LN.nguyetTuongOf(LN.TIET_KHI.findIndex(t=>t.name==="Đông Chí")), "Sửu");
  check("NguyệtTướng(Đại Hàn)=Tý", LN.nguyetTuongOf(LN.TIET_KHI.findIndex(t=>t.name==="Đại Hàn")), "Tý");
  check("NguyệtTướng(Vũ Thủy)=Hợi", LN.nguyetTuongOf(LN.TIET_KHI.findIndex(t=>t.name==="Vũ Thủy")), "Hợi");
}
// ---- Không Vong sanity: ngày Giáp Tý -> Tuất,Hợi; ngày Quý Dậu(k=9)-> Tuất,Hợi
{
  const kv1 = LN.khongVongOf(LN.canIdx("Giáp"), LN.chiIdx("Tý"));
  check("KhôngVong(Giáp Tý)=[Tuất,Hợi]", kv1.chis, ["Tuất", "Hợi"]);
  const kv2 = LN.khongVongOf(LN.canIdx("Quý"), LN.chiIdx("Dậu")); // k=9, vẫn tuần Giáp Tý
  check("KhôngVong(Quý Dậu, k=9)=[Tuất,Hợi]", kv2.chis, ["Tuất", "Hợi"]);
  const kv3 = LN.khongVongOf(LN.canIdx("Giáp"), LN.chiIdx("Dần")); // Giáp Dần, tuần cuối
  check("KhôngVong(Giáp Dần)=[Tý,Sửu]", kv3.chis, ["Tý", "Sửu"]);
}
// ---- Vượng suy sanity: Mộc mùa Xuân = Vượng; Thủy mùa Hạ = Tù -------------
{
  check("VuongSuy(Mộc,Xuân)=Vượng", LN.vuongSuyOf("Mộc", 0), "Vượng");
  check("VuongSuy(Thủy,Hạ)=Tù", LN.vuongSuyOf("Thủy", 1), "Tù");
  check("VuongSuy(Kim,Thu)=Vượng", LN.vuongSuyOf("Kim", 2), "Vượng");
}
// ---- Thiên Tướng sanity: phản ví dụ đã nêu trong Bài 2 mục 2.3.3 ----------
{
  // Nhâm, Dương, ban ngày -> Quý Nhân tại Tỵ -> nhóm Tỵ-Tuất -> Nghịch
  const tt1 = LN.thienTuongMap(LN.canIdx("Nhâm"), LN.chiIdx("Ngọ")); // Ngọ là giờ ban ngày
  check("ThienTuong(Nhâm,ngày): Quý Nhân tại Tỵ", LN.chiAt(tt1.qCung).name, "Tỵ");
  check("ThienTuong(Nhâm,ngày): Nghịch", tt1.thuan, false);
  // Tân, Âm, ban đêm -> Quý Nhân tại Dần -> nhóm Hợi-Thìn -> Thuận
  const tt2 = LN.thienTuongMap(LN.canIdx("Tân"), LN.chiIdx("Tý")); // Tý là giờ ban đêm
  check("ThienTuong(Tân,đêm): Quý Nhân tại Dần", LN.chiAt(tt2.qCung).name, "Dần");
  check("ThienTuong(Tân,đêm): Thuận", tt2.thuan, true);
}
// ---- Hành Niên sanity: Nam tuổi 11 = Bính Tý (chi Tý, cần ghép thêm can nếu muốn) --
{
  check("HanhNien(Nam,11)=Tý", LN.hanhNienOf(11, "nam"), "Tý");
}

console.log(`\n${pass} PASS, ${fail} FAIL`);
process.exit(fail > 0 ? 1 : 0);
