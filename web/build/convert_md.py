# -*- coding: utf-8 -*-
"""Convert the 6 lesson markdown files into HTML fragments for embedding
into the single-page learning site. Strips the in-file 'Mục lục' block
(the site provides its own navigation) and the leading H1 (the site
supplies its own page header per lesson)."""
import re
import sys
import os
import markdown

sys.stdout.reconfigure(encoding='utf-8')

SRC_DIR = r"c:\Users\Admin\OneDrive\Máy tính\Lục Nhâm\Bai_Hoc"
OUT_DIR = r"c:\Users\Admin\OneDrive\Máy tính\Lục Nhâm\web\build\fragments"

FILES = [
    "00_Nen_Tang.md",
    "01_Cau_Truc_Ban.md",
    "02_Tam_Truyen_Thien_Tuong.md",
    "03_Luan_Doan_Co_Ban.md",
    "04_Nang_Cao_Cach_Cuc.md",
    "05_Thuc_Chien.md",
]

for fname in FILES:
    path = os.path.join(SRC_DIR, fname)
    with open(path, encoding='utf-8') as f:
        text = f.read()

    lines = text.split('\n')

    # Drop line 0 (H1 title) and line 1 (subtitle "### Thuộc Giai đoạn...")
    # Then drop the "## Mục lục" block: from the "## Mục lục" line up to
    # (and including) the next "---" separator line.
    out_lines = []
    skipping_toc = False
    started = False
    for i, line in enumerate(lines):
        if i == 0 and line.startswith('# '):
            continue
        if i == 1 and re.match(r'^#{2,3}\s*Thuộc Giai đoạn', line):
            continue
        if re.match(r'^##\s*Mục lục\s*$', line):
            skipping_toc = True
            continue
        if skipping_toc:
            if line.strip() == '---':
                skipping_toc = False
            continue
        out_lines.append(line)

    cleaned = '\n'.join(out_lines)
    html = markdown.markdown(cleaned, extensions=['extra', 'sane_lists'])

    out_name = fname.replace('.md', '.html')
    out_path = os.path.join(OUT_DIR, out_name)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(html)

    print(f"OK {fname} -> {out_name} ({len(html)} chars)")
