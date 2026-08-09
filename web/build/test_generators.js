global.window = global;
require("../engine.js");
require("../generators.js");
const LN = global.LN, GEN = global.LN_GEN;

let allOk = true;
for (let lesson = 0; lesson <= 5; lesson++) {
  const bank = GEN.buildBank(lesson, 12345 + lesson);
  const n = bank.length;
  const ok = n >= 100;
  if (!ok) allOk = false;
  console.log(`Bài ${lesson}: ${n} bài tập ${ok ? "OK (>=100)" : "*** THIẾU ***"}`);
  // in thử 3 câu đầu để soát thủ công
  bank.slice(0, 3).forEach((it, i) => {
    console.log(`   [${it.topic}] Q: ${it.q.replace(/\*\*/g, "")}`);
    console.log(`            A: ${it.a.replace(/\*\*/g, "")}`);
  });
}

// thử lại với seed khác để chắc "làm đề mới" vẫn ra >=100 và không lỗi
for (let lesson = 0; lesson <= 5; lesson++) {
  const bank = GEN.buildBank(lesson, 999 + lesson * 7);
  if (bank.length < 100) { allOk = false; console.log(`Bài ${lesson} seed2: CHỈ ${bank.length}`); }
}

console.log(allOk ? "\n=> TẤT CẢ ĐẠT >=100 bài/phần" : "\n=> CÓ PHẦN CHƯA ĐẠT 100 — CẦN SỬA");
process.exit(allOk ? 0 : 1);
