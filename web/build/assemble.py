# -*- coding: utf-8 -*-
import sys, os

sys.stdout.reconfigure(encoding='utf-8')

BASE = r"c:\Users\Admin\OneDrive\Máy tính\Lục Nhâm\web"
BUILD = BASE + r"\build"

def read(p):
    with open(p, encoding='utf-8') as f:
        return f.read()

LESSONS = [
    {"id": 0, "file": "00_Nen_Tang.html", "title": "Chuẩn bị nền tảng", "giai": "Giai đoạn 0 · 2–3 tuần",
     "sub": "Thiên Can – Địa Chi, Ngũ Hành sinh khắc, Bát Quái Hậu Thiên, và cách tự tính Can Chi Ngày/Giờ bằng tay."},
    {"id": 1, "file": "01_Cau_Truc_Ban.html", "title": "Cấu trúc bàn Lục Nhâm", "giai": "Giai đoạn 1 · 4–6 tuần",
     "sub": "Dựng Địa Bàn, tra Nguyệt Tướng, an Thiên Bàn theo giờ chiêm, và rút Tứ Khóa."},
    {"id": 2, "file": "02_Tam_Truyen_Thien_Tuong.html", "title": "Tam Truyền và Thập Nhị Thiên Tướng", "giai": "Giai đoạn 2 · 6–8 tuần",
     "sub": "Tặc Khắc Pháp rút Tam Truyền, an 12 Thiên Tướng đúng chiều thuận/nghịch, gán Lục Thân."},
    {"id": 3, "file": "03_Luan_Doan_Co_Ban.html", "title": "Luận đoán cơ bản", "giai": "Giai đoạn 3 · 8–10 tuần",
     "sub": "Chọn Dụng Thần, xét vượng suy, Không Vong, Hình-Xung-Hại-Hợp, và quy trình luận đoán 7 bước."},
    {"id": 4, "file": "04_Nang_Cao_Cach_Cuc.html", "title": "Nâng cao và cách cục đặc biệt", "giai": "Giai đoạn 4 · 8–12 tuần",
     "sub": "8 cách cục còn lại của Cửu Tông Môn, Cách Cục Danh Xưng, Niên Mệnh, Thần Sát bổ sung."},
    {"id": 5, "file": "05_Thuc_Chien.html", "title": "Thực chiến và tích lũy kinh nghiệm", "giai": "Giai đoạn 5 · liên tục",
     "sub": "Template nhật ký luận quẻ, kế hoạch thực chiến 4 tuần, giới hạn đạo đức khi hành nghề."},
]

VIEW_TMPL = """<div class="page view" id="view-{id}" data-view="{id}" data-lesson="{id}" style="display:none">
  <div class="eyebrow">{giai}</div>
  <div class="lesson-head">
    <svg class="motif" viewBox="0 0 48 48"><use href="#icon-{id}"/></svg>
    <div>
      <h1 class="lesson-title">Bài {id} — {title}</h1>
      <p class="lesson-sub">{sub}</p>
    </div>
  </div>
  <div class="tabs">
    <button class="tab-btn active" data-tab="theory">Lý thuyết</button>
    <button class="tab-btn" data-tab="practice">Luyện tập</button>
  </div>
  <div class="tab-panel theory-content active" data-panel="theory">
{frag}
  </div>
  <div class="tab-panel" data-panel="practice">
    <div class="practice-toolbar">
      <select class="topic-filter" id="topic-{id}" data-topic-filter="{id}"></select>
      <input type="search" placeholder="Tìm trong câu hỏi/đáp án…" data-search="{id}" style="flex:1;min-width:160px">
      <button class="btn primary" type="button" data-shuffle="{id}"><svg><use href="#icon-shuffle"/></svg>Làm đề mới</button>
      <span class="practice-count" id="count-{id}"></span>
    </div>
    <div class="quiz-grid" id="quiz-grid-{id}"></div>
  </div>
</div>"""

fragments_dir = BUILD + r"\fragments"
views_html = []
for L in LESSONS:
    frag = read(os.path.join(fragments_dir, L["file"]))
    views_html.append(VIEW_TMPL.format(id=L["id"], giai=L["giai"], title=L["title"], sub=L["sub"], frag=frag))

skeleton = read(BUILD + r"\skeleton.html")
styles = read(BASE + r"\styles.css")
icons = read(BUILD + r"\svg_icons.html")
hero = read(BUILD + r"\svg_hero.html")
brand_icon_svg = read(BUILD + r"\svg_brand.html")
engine_js = read(BASE + r"\engine.js")
gen_js = read(BASE + r"\generators.js")

# chèn symbol "icon-brand" vào sprite (dùng lại hình small wheel icon)
icons = icons.replace(
    '</svg>\n',
    '  <symbol id="icon-brand" viewBox="0 0 48 48">' + brand_icon_svg.replace('<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">', '').replace('</svg>', '') + '</symbol>\n</svg>\n',
    1,
)

out = skeleton
out = out.replace("__STYLES__", styles)
out = out.replace("__ICONS__", icons)
out = out.replace("__HERO__", hero)
out = out.replace("__LESSON_VIEWS__", "\n".join(views_html))
out = out.replace("__ENGINE_JS__", engine_js)
out = out.replace("__GENERATORS_JS__", gen_js)

out_path = BASE + r"\index.html"
with open(out_path, "w", encoding="utf-8") as f:
    f.write(out)

print("Wrote", out_path)
print("Total size:", len(out), "chars", f"(~{len(out.encode('utf-8'))/1024/1024:.2f} MB)")

# sanity: no leftover placeholders
leftover = [tok for tok in ["__STYLES__", "__ICONS__", "__HERO__", "__LESSON_VIEWS__", "__ENGINE_JS__", "__GENERATORS_JS__"] if tok in out]
print("Leftover placeholders:", leftover)
