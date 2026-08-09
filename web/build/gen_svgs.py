# -*- coding: utf-8 -*-
"""Generate the radial 12-cung wheel SVG (used as the home-page hero motif)
programmatically, to avoid hand-computing 12 trig positions by hand (error
prone). Output is plain inline SVG using only native shapes + <text>, per
the artifact-diagramming mechanics (no libraries, no paths)."""
import math
import sys

sys.stdout.reconfigure(encoding='utf-8')

CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"]
CARDINAL = {"Tý": "BẮC", "Mão": "ĐÔNG", "Ngọ": "NAM", "Dậu": "TÂY"}

def wheel_svg(size=400, r_outer=145, r_tick_in=130, r_label=109, r_inner_ring=90, stroke=2.2, font=13, cardinal_font=9.5):
    cx = cy = size / 2
    parts = []
    parts.append(f'<svg viewBox="0 0 {size} {size}" role="img" aria-label="Sơ đồ Địa Bàn 12 cung Địa Chi, Tý ở chính Bắc, Ngọ ở chính Nam, Mão ở chính Đông, Dậu ở chính Tây, đi thuận theo chiều kim đồng hồ" xmlns="http://www.w3.org/2000/svg">')
    parts.append(f'<circle cx="{cx}" cy="{cy}" r="{r_outer}" fill="none" stroke="currentColor" stroke-width="{stroke}" opacity="0.9"/>')
    parts.append(f'<circle cx="{cx}" cy="{cy}" r="{r_inner_ring}" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.35"/>')
    parts.append(f'<circle cx="{cx}" cy="{cy}" r="3.2" fill="currentColor"/>')
    for k, name in enumerate(CHI):
        ang = math.radians(-90 + 30 * k)
        c, s = math.cos(ang), math.sin(ang)
        x1, y1 = cx + r_outer * c, cy + r_outer * s
        x2, y2 = cx + r_tick_in * c, cy + r_tick_in * s
        lx, ly = cx + r_label * c, cy + r_label * s
        parts.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="currentColor" stroke-width="{stroke}"/>')
        parts.append(f'<text x="{lx:.1f}" y="{ly:.1f}" font-size="{font}" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-family="Be Vietnam Pro, sans-serif" font-weight="600">{name}</text>')
        if name in CARDINAL:
            cxo, cyo = cx + (r_outer + 17) * c, cy + (r_outer + 17) * s
            anchor = "middle"
            if abs(c) > 0.9:
                anchor = "start" if c > 0 else "end"
                cxo = cx + (r_outer + 10) * c
            parts.append(f'<text x="{cxo:.1f}" y="{cyo:.1f}" font-size="{cardinal_font}" letter-spacing="1.2" text-anchor="{anchor}" dominant-baseline="middle" fill="currentColor" opacity="0.55" font-family="Be Vietnam Pro, sans-serif" font-weight="700">{CARDINAL[name]}</text>')
    parts.append('</svg>')
    return "".join(parts)

def small_wheel_icon(size=48, r_outer=19, r_inner=11, stroke=2.4):
    cx = cy = size / 2
    parts = [f'<svg viewBox="0 0 {size} {size}" fill="none" xmlns="http://www.w3.org/2000/svg">']
    parts.append(f'<circle cx="{cx}" cy="{cy}" r="{r_outer}" stroke="currentColor" stroke-width="{stroke}"/>')
    parts.append(f'<circle cx="{cx}" cy="{cy}" r="{r_inner}" stroke="currentColor" stroke-width="{stroke*0.7}" opacity="0.6"/>')
    for k in range(12):
        ang = math.radians(-90 + 30 * k)
        c, s = math.cos(ang), math.sin(ang)
        len_ = 3.2 if k % 3 == 0 else 1.8
        x1, y1 = cx + r_outer * c, cy + r_outer * s
        x2, y2 = cx + (r_outer + len_) * c, cy + (r_outer + len_) * s
        parts.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="currentColor" stroke-width="{stroke*0.8}" stroke-linecap="round"/>')
    parts.append('</svg>')
    return "".join(parts)

OUT_DIR = r"c:\Users\Admin\OneDrive\Máy tính\Lục Nhâm\web\build"
with open(OUT_DIR + r"\svg_hero.html", "w", encoding="utf-8") as f:
    f.write(wheel_svg())
with open(OUT_DIR + r"\svg_brand.html", "w", encoding="utf-8") as f:
    f.write(small_wheel_icon())

print("wheel_svg length:", len(wheel_svg()))
print("small icon length:", len(small_wheel_icon()))
print("OK — written svg_hero.html, svg_brand.html")
