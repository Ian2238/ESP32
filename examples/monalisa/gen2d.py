# 蒙娜麗莎 v1.7.7 接線圖：螢幕已接；B-01 LED＋S8050、Type-C 四線為預定（虛線，待確認）。官方雙麵包板模板，不可改孔位。
# SVG → cairosvg → PNG。執行：python3 gen2d.py（需 cairosvg 與 Noto Sans CJK TC 字型；倉庫只放 SVG）
import cairosvg, os

P = 15
X0 = 95

def X(c):
    return X0 + (c - 1) * P

# 左板 J 排第 2→23 欄、右板 C 排第 2→23 欄（固定模板，不可改）
TOP = ["GND", "5Vin", "14", "13", "12", "11", "10", "9", "46", "3", "8", "18", "17", "16", "15", "7", "6", "5", "4", "RST", "3V3", "3V3"]
BOT = ["GND", "GND", "19", "20", "21", "47", "48", "45", "0", "35", "36", "37", "38", "39", "40", "41", "42", "2", "1", "RX", "TX", "GND"]
# 本圖已接：GND、5Vin、GPIO13/12/11/10/9、3V3（欄 2,3,5,6,7,8,9,23）
USED_TOP = {2, 3, 4, 5, 6, 7, 8, 9, 23}

Y = {}
y = 150
Y["L", "r1"] = y
Y["L", "r2"] = y + P
y += P * 2 + 8
for r in "ABCDE":
    Y["L", r] = y
    y += P
y += 14
for r in "FGHIJ":
    Y["L", r] = y
    y += P
y += 8
Y["L", "r3"] = y
Y["L", "r4"] = y + P
y += P * 2
LB = (120, y)
y += 24
RB0 = y
Y["R", "r1"] = y
Y["R", "r2"] = y + P
y += P * 2 + 8
for r in "ABCDE":
    Y["R", r] = y
    y += P
y += 14
for r in "FGHIJ":
    Y["R", r] = y
    y += P
y += 8
Y["R", "r3"] = y
Y["R", "r4"] = y + P
y += P * 2
RB1 = y
W = 1340
H = y + 620

s = []
a = s.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Noto Sans CJK TC, Noto Sans TC, Noto Sans CJK, sans-serif">')
a(f'<rect width="{W}" height="{H}" fill="#ffffff"/>')
a('<text x="20" y="32" font-size="22" font-weight="bold">蒙娜麗莎 v1.7.7 接線：螢幕＋B-01 LED（S8050 驅動）＋Type-C 四線</text>')
a('<text x="20" y="56" font-size="14" fill="#333">新 S3（CH343 5CF8035586，MAC 98:C3:77:B5:C4:A4）跨兩塊長麵包板。RGB、DHT11、舵機、PIR 都不畫。孔位沿用固定模板（左 J 第 2–23 欄、右 C 第 2–23 欄）。</text>')
a('<text x="20" y="78" font-size="14" fill="#c0392b" font-weight="bold">螢幕 GMT024-08-SPI8P＝ST7789 240×320、SPI 4 MHz：VCC→5Vin、BL→3V3。實線＝已接；虛線＝預定／尚未確認實際已接。</text>')
a('<text x="20" y="100" font-size="13" fill="#555">⚠ 接線前先拔 USB。紅線只接 5Vin；LED、Type-C 的電壓／電流／線色／資料線用途仍待確認（見下方「待確認」）。</text>')


def board(b, y0, y1):
    a(f'<rect x="{X0-45}" y="{y0}" width="{X(63)-X0+75}" height="{y1-y0}" rx="8" fill="#f3efe4" stroke="#bbb"/>')
    for c in range(1, 64):
        if c == 1 or c % 5 == 0:
            a(f'<text x="{X(c)}" y="{y0+11 if b=="L" else y1-3}" font-size="9" text-anchor="middle" fill="#666">{c}</text>')
    for k in ["r1", "r2", "r3", "r4"]:
        yy = Y[b, k]
        pol = {"L": {"r1": "+", "r2": "−", "r3": "−", "r4": "+"}, "R": {"r1": "+", "r2": "−", "r3": "−", "r4": "+"}}[b][k]
        col = "#d33" if pol == "+" else "#225"
        tick = yy - 8 if pol == "+" and k in ("r1", "r3") else yy + 8
        a(f'<line x1="{X(1)}" y1="{tick}" x2="{X(63)}" y2="{tick}" stroke="{col}" stroke-width="1" opacity=".5"/>')
        for c in range(1, 64):
            if c % 6:
                a(f'<circle cx="{X(c)}" cy="{yy}" r="2.2" fill="{col}" opacity=".55"/>')
        a(f'<text x="{X0-40}" y="{yy+4}" font-size="10" fill="{col}">{"左" if b=="L" else "右"}{pol}</text>')
    for r in "ABCDEFGHIJ":
        yy = Y[b, r]
        a(f'<text x="{X0-40}" y="{yy+4}" font-size="11" font-weight="bold" fill="#333">{"左" if b=="L" else "右"}{r}</text>')
        for c in range(1, 64):
            a(f'<rect x="{X(c)-2.5}" y="{yy-2.5}" width="5" height="5" fill="#9a9a9a"/>')
    gy = (Y[b, "F"] + Y[b, "E"]) / 2
    a(f'<rect x="{X(1)-6}" y="{gy-4}" width="{X(63)-X(1)+12}" height="8" fill="#ddd6c3"/>')


board("L", LB[0], LB[1])
board("R", RB0 - 10, RB1 + 8)
a(f'<text x="{X0-45}" y="{LB[0]-6}" font-size="12" font-weight="bold" fill="#555">左麵包板（A 側電源軌保留；ESP32 上排插 J 排第 2–23 欄）</text>')
a(f'<text x="{X0-45}" y="{RB1+26}" font-size="12" font-weight="bold" fill="#555">右麵包板（ESP32 下排插 C 排第 2–23 欄；LED 電路在左板 A–E 第 26–37 欄；Type-C 四線轉接在右板 I42–I45（預定））</text>')
ey0 = Y["L", "J"] - 8
ey1 = Y["R", "C"] + 8
a(f'<rect x="{X(1)-9}" y="{ey0}" width="{X(23)-X(1)+18}" height="{ey1-ey0}" fill="#1b4f8a" opacity=".25" stroke="#1b4f8a" stroke-dasharray="5 3"/>')
a(f'<rect x="{X(1)-30}" y="{(ey0+ey1)/2-20}" width="26" height="40" fill="#999" stroke="#555"/><text x="{X(1)-17}" y="{(ey0+ey1)/2+4}" font-size="10" text-anchor="middle">USB</text>')
gapy = (LB[1] + RB0 - 10) / 2 + 4
a(f'<text x="{X(24)+6}" y="{gapy}" font-size="13" font-weight="bold" fill="#1b4f8a">← ESP32-S3（一般 44 腳）跨兩板：上排＝左 J 第 2→23 欄、下排＝右 C 第 2→23 欄；USB 在第 2 欄端</text>')

for i, t in enumerate(TOP):
    c = i + 2
    yy = Y["L", "J"]
    if c == 3:
        col = "#c0392b"  # 5Vin（本基線 VCC 已接此欄）
    elif c in (22, 23):
        col = "#e67e22"  # 3V3
    elif c in USED_TOP:
        col = "#1b4f8a"
    else:
        col = None
    a(f'<rect x="{X(c)-5}" y="{yy-5}" width="10" height="10" fill="{col or "#1b4f8a"}" stroke="#fff"/>')
    a(f'<text transform="translate({X(c)},{yy+22}) rotate(-90)" font-size="9" text-anchor="end" font-weight="{"bold" if col else "normal"}" fill="{col or "#0d2f57"}">{t}</text>')

for i, t in enumerate(BOT):
    c = i + 2
    yy = Y["R", "C"]
    col = "#111" if c == 2 else ("#2e7d32" if c in (4, 5) else None)
    a(f'<rect x="{X(c)-5}" y="{yy-5}" width="10" height="10" fill="{col or "#1b4f8a"}" stroke="#fff"/>')
    a(f'<text transform="translate({X(c)},{yy-20}) rotate(-90)" font-size="9" text-anchor="start" font-weight="{"bold" if col else "normal"}" fill="{col or "#0d2f57"}">{t}</text>')


def P_(b, c, r):
    return X(c), Y[b, r]


def module(b, c0, c1, r0, r1, title, fill, stroke, sub=None):
    y0 = Y[b, r0] - 10
    y1 = Y[b, r1] + 10
    a(f'<rect x="{X(c0)-8}" y="{y0}" width="{X(c1)-X(c0)+16}" height="{y1-y0}" rx="4" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>')
    a(f'<text x="{(X(c0)+X(c1))/2}" y="{y0-4}" font-size="11" font-weight="bold" fill="{stroke}" text-anchor="middle">{title}</text>')
    if sub:
        a(f'<text x="{(X(c0)+X(c1))/2}" y="{y1+12}" font-size="9" fill="{stroke}" text-anchor="middle">{sub}</text>')


# 螢幕模組：左板 D/E 第 50–57 欄，左到右 GND VCC SCL SDA RST DC CS BL
# 標題分兩行，避免與腳名重疊；「驅動 IC 待確認」放模組右側
module("L", 50, 57, "D", "E", "", "#d6eaf8", "#1a5276")
cx = (X(50) + X(57)) / 2
y0 = Y["L", "D"] - 10
a(f'<text x="{cx}" y="{y0-16}" font-size="11" font-weight="bold" fill="#1a5276" text-anchor="middle">GMT024-08-SPI8P VER1.3</text>')
a(f'<text x="{cx}" y="{y0-4}" font-size="10" font-weight="bold" fill="#1a5276" text-anchor="middle">2.4吋 ST7789 240×320（已接）</text>')
a(f'<text x="{X(57)+18}" y="{Y["L","D"]+2}" font-size="11" font-weight="bold" fill="#1a5276">ST7789・SPI 4 MHz</text>')
a(f'<text x="{X(57)+18}" y="{Y["L","D"]+16}" font-size="9" fill="#1a5276">腳序左→右：GND, VCC, SCL, SDA,</text>')
a(f'<text x="{X(57)+18}" y="{Y["L","D"]+28}" font-size="9" fill="#1a5276">RST, DC, CS, BL</text>')


GAP_L = (Y["L", "E"] + Y["L", "F"]) / 2
GAP_R = (Y["R", "E"] + Y["R", "F"]) / 2


def dot(x, y, col, r=4.2):
    a(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}" stroke="#111" stroke-width="0.8"/>')


def jumper(b1, c1, r1, b2, c2, r2, col, nudge=0, dash=False, outline=False):
    x1, y1 = P_(b1, c1, r1)
    x2, y2 = P_(b2, c2, r2)
    gap = GAP_L if b1 == "L" else GAP_R
    mid = gap + nudge
    ds = ' stroke-dasharray="7 4"' if dash else ""
    d = f"M{x1},{y1} L{x1},{mid} L{x2},{mid} L{x2},{y2}"
    if outline:
        a(f'<path d="{d}" fill="none" stroke="#888" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>')
    a(f'<path d="{d}" fill="none" stroke="{col}" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round"{ds}/>')
    dot(x1, y1, col)
    dot(x2, y2, col)


def cross_jumper(c1, r1, c2, r2, col, nudge=0, dash=False):
    """右板孔 -> 左板孔：走兩板之間，再從左側外緣（第 1 欄）繞進左板，避免壓過 ESP32 腳。"""
    x1, y1 = P_("R", c1, r1)
    x2, y2 = P_("L", c2, r2)
    mid = LB[1] + 12 + nudge
    xe = X(1)
    ds = ' stroke-dasharray="7 4"' if dash else ""
    a(f'<path d="M{x1},{y1} L{x1},{mid} L{xe},{mid} L{xe},{y2} L{x2},{y2}" fill="none" stroke="{col}" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round"{ds}/>')
    dot(x1, y1, col)
    dot(x2, y2, col)


# ---------- TFT 八條線（實線，已接；同 v1.7.5 基線）----------
jumper("L", 2, "H", "L", 50, "D", "#111111", nudge=0)      # GND
jumper("L", 3, "I", "L", 51, "D", "#c0392b", nudge=4)      # VCC → 5Vin
jumper("L", 6, "I", "L", 52, "D", "#f39c12", nudge=-4)     # SCL → GPIO12
jumper("L", 7, "I", "L", 53, "D", "#27ae60", nudge=8)      # SDA → GPIO11
jumper("L", 5, "I", "L", 54, "D", "#8e44ad", nudge=-8)     # RST → GPIO13
jumper("L", 9, "I", "L", 55, "D", "#2980b9", nudge=12)     # DC  → GPIO9
jumper("L", 8, "I", "L", 56, "D", "#e84393", nudge=-12)    # CS  → GPIO10
jumper("L", 23, "I", "L", 57, "D", "#e67e22", nudge=16)    # BL  → 3V3

# ---------- B-01 LED 電路（虛線＝預定／尚未確認實際已接）----------
LEDC = "#ff5252"
# 零件外框
module("L", 30, 31, "A", "A", "", "#fff3d6", "#b7791f")          # LED A30 / K31
module("L", 31, 33, "D", "D", "", "#e8e8e8", "#444444")          # S8050 圓面朝自己：C31 B32 E33
for nm, c in (("A", 30), ("K", 31)):
    a(f'<text x="{X(c)}" y="{Y["L","A"]+3.5}" font-size="9" font-weight="bold" fill="#7a4f00" text-anchor="middle">{nm}</text>')
for nm, c in (("C", 31), ("B", 32), ("E", 33)):
    a(f'<text x="{X(c)}" y="{Y["L","D"]+3.5}" font-size="9" font-weight="bold" fill="#222" text-anchor="middle">{nm}</text>')
a(f'<text x="{X(31)+16}" y="{Y["L","A"]+4}" font-size="10.5" font-weight="bold" fill="#b7791f">B-01 暖白 LED　A30／K31</text>')
a(f'<text x="{X(33)+16}" y="{Y["L","D"]+4}" font-size="10.5" font-weight="bold" fill="#444">B-02 S8050　C31／B32／E33（待確認）</text>')


def resistor(c0, r, c1, label, col="#6d4c41"):
    x1, y1 = P_("L", c0, r)
    x2, y2 = P_("L", c1, r)
    a(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" stroke-width="2" stroke-dasharray="5 3"/>')
    mx = (x1 + x2) / 2
    a(f'<rect x="{mx-17}" y="{y1-6}" width="34" height="12" rx="3" fill="#f5e6c8" stroke="{col}" stroke-dasharray="3 2"/>')
    a(f'<text x="{mx}" y="{y1+3.5}" font-size="9" font-weight="bold" text-anchor="middle" fill="#4e342e">{label}</text>')
    dot(x1, y1, "#8d6e63", 3.6)
    dot(x2, y2, "#8d6e63", 3.6)


resistor(26, "B", 30, "220Ω")
resistor(32, "B", 37, "1kΩ")
jumper("L", 3, "G", "L", 26, "E", LEDC, nudge=22, dash=True)          # 5Vin → R220
jumper("L", 2, "G", "L", 33, "E", "#111111", nudge=26, dash=True)     # GND → S8050 E
jumper("L", 4, "I", "L", 37, "E", "#8d6e63", nudge=30, dash=True)     # GPIO14 → R1k

# ---------- Type-C 四線（右板 I42–I45 轉接，預定）----------
TC = {"5V": ("#d62728", 42), "D+": ("#2e9e4f", 43), "D−": ("#ffffff", 44), "GND": ("#111111", 45)}
module("R", 42, 45, "I", "I", "", "#fdecea", "#7b241c")
a(f'<text x="{X(43.5)}" y="{Y["R","J"]+20}" font-size="10" font-weight="bold" fill="#7b241c" text-anchor="middle">USB Type-C 四線（示意位置）</text>')
for nm, (col, c) in TC.items():
    a(f'<text x="{X(c)}" y="{Y["R","I"]+3.5}" font-size="8.5" font-weight="bold" fill="#333" text-anchor="middle">{nm}</text>')
# 紅 5V → 左 H3；黑 GND → 右 D2；綠 D+ → 右 D5(GPIO20)；白 D− → 右 D4(GPIO19)
cross_jumper(42, "G", 3, "F", "#d62728", nudge=0, dash=True)
jumper("R", 45, "G", "R", 2, "D", "#111111", nudge=4, dash=True)
jumper("R", 43, "G", "R", 5, "D", "#2e9e4f", nudge=-6, dash=True)
jumper("R", 44, "G", "R", 4, "D", "#ffffff", nudge=10, dash=True, outline=True)
for nm, (col, c) in TC.items():
    yy = Y["R", "G"]
    dot(X(c), yy, col)
# 待確認標記
a(f'<text x="{X(48.5)}" y="{Y["R","I"]-6}" font-size="11" font-weight="bold" fill="#c0392b">綠 D+／白 D− 用途待確認</text>')
a(f'<text x="{X(48.5)}" y="{Y["R","I"]+8}" font-size="9" fill="#555">（一般配色，實際線色未經 Ian 確認）</text>')

# ---------- 對照表 ----------
ly = RB1 + 50
a(f'<rect x="20" y="{ly}" width="810" height="520" rx="8" fill="#fafafa" stroke="#ccc"/>')
a(f'<text x="34" y="{ly+22}" font-size="14" font-weight="bold">接點表（實線＝已接；虛線＝預定／尚未確認實際已接）</text>')
tx, ty = 34, ly + 44
cols_w = [88, 84, 92, 40, 470]
headers = ["零件腳", "接到", "麵包板孔", "欄", "走線"]
a(f'<rect x="{tx-8}" y="{ty-16}" width="794" height="22" fill="#eaf2f8"/>')
x = tx
for w, h in zip(cols_w, headers):
    a(f'<text x="{x}" y="{ty}" font-size="11" font-weight="bold" fill="#1a5276">{h}</text>')
    x += w

rows = [
    ("grp", "螢幕 GMT024-08-SPI8P（ST7789，已接）"),
    ("#111111", "TFT GND", "GND", "左 H2", "2", "左 H2（GND）→ 左 D50", False),
    ("#c0392b", "TFT VCC", "5Vin", "左 I3", "3", "左 I3（5Vin）→ 左 D51", False),
    ("#f39c12", "TFT SCL", "GPIO12", "左 I6", "6", "左 I6 → 左 D52", False),
    ("#27ae60", "TFT SDA", "GPIO11", "左 I7", "7", "左 I7 → 左 D53", False),
    ("#8e44ad", "TFT RST", "GPIO13", "左 I5", "5", "左 I5 → 左 D54", False),
    ("#2980b9", "TFT DC", "GPIO9", "左 I9", "9", "左 I9 → 左 D55", False),
    ("#e84393", "TFT CS", "GPIO10", "左 I8", "8", "左 I8 → 左 D56", False),
    ("#e67e22", "TFT BL", "3V3", "左 I23", "23", "左 I23（3V3）→ 左 D57　背光常亮，無 GPIO", False),
    ("grp", "B-01 LED ＋ B-02 S8050 ＋ B-03 220Ω ＋ B-04 1kΩ（預定，待確認）"),
    (LEDC, "LED 供電", "5Vin", "左 G3", "3", "左 G3 → 左 E26 → 220Ω（B26→B30）→ LED A（左 A30）", True),
    ("#b7791f", "LED K", "—", "左 A31", "31", "LED 陰極 左 A31 ＝ S8050 C（左 D31，同欄）", True),
    ("#111111", "S8050 E", "GND", "左 G2", "2", "左 G2（GND）→ 左 E33（S8050 E 在 D33）", True),
    ("#8d6e63", "S8050 B", "GPIO14", "左 I4", "4", "左 I4 → 左 E37 → 1kΩ（C37→C32）→ S8050 B（左 D32）", True),
    ("grp", "USB Type-C 四線（預定，線色／用途待確認）"),
    ("#d62728", "紅 5V", "5Vin", "右 G42", "3", "右 G42 → 左 F3（5Vin，左第 3 欄 F–J 同欄）", True),
    ("#111111", "黑 GND", "GND", "右 G45", "2", "右 G45 → 右 D2（GND，右第 2 欄）", True),
    ("#2e9e4f", "綠 D+", "GPIO20", "右 G43", "5", "右 G43 → 右 D5（GPIO20＝原生 USB D+）　待確認", True),
    ("#ffffff", "白 D−", "GPIO19", "右 G44", "4", "右 G44 → 右 D4（GPIO19＝原生 USB D−）　待確認", True),
]
yrow = ty + 22
n = 0
for r in rows:
    if r[0] == "grp":
        a(f'<rect x="{tx-8}" y="{yrow-15}" width="794" height="20" fill="#e3e9ef"/>')
        a(f'<text x="{tx}" y="{yrow}" font-size="12" font-weight="bold" fill="#1a3a5c">{r[1]}</text>')
        yrow += 22
        n = 0
        continue
    col, pin, dest, hole, coln, path, dashed = r
    if n % 2:
        a(f'<rect x="{tx-8}" y="{yrow-15}" width="794" height="20" fill="#f4f7fa"/>')
    ds = ' stroke-dasharray="5 3"' if dashed else ""
    if col == "#ffffff":
        a(f'<line x1="{tx}" y1="{yrow-5}" x2="{tx+16}" y2="{yrow-5}" stroke="#888" stroke-width="5.4"/>')
    a(f'<line x1="{tx}" y1="{yrow-5}" x2="{tx+16}" y2="{yrow-5}" stroke="{col}" stroke-width="3.4"{ds}/>')
    vals = [pin, dest, hole, coln, path]
    x = tx
    for j, (w, v) in enumerate(zip(cols_w, vals)):
        weight = "bold" if j == 0 else "normal"
        a(f'<text x="{x if j else x+22}" y="{yrow}" font-size="11.5" font-weight="{weight}" fill="#222">{v}</text>')
        x += w
    yrow += 20
    n += 1
a(f'<text x="34" y="{yrow+14}" font-size="11" fill="#555">A–E 同欄相通、F–J 同欄相通、中間槽不相通。RGB／DHT11／舵機／PIR 不畫。麵包板模板不可改（左 J2–23／右 C2–23）。</text>')

# ---------- 待確認／注意 ----------
a(f'<rect x="850" y="{ly}" width="470" height="520" rx="8" fill="#fff8e8" stroke="#e67e22"/>')
a(f'<text x="866" y="{ly+24}" font-size="14" font-weight="bold" fill="#c0392b">待確認（不要當成定案）</text>')
notes = [
    ("LED", "GPIO14 與電阻值來自 BOM v0.3／LED 電路 r3.2 文件；"),
    ("", "韌體 v1.7.7 沒有驅動 GPIO14（board_config.h 寫「GPIO14 不使用」）；"),
    ("", "韌體 v1.7.7 的燈是 RGB（GPIO17/16/15），實體已拔。→ 待確認"),
    ("LED", "電壓／電流：LED 標 DC3V、未標額定電流。5V－220Ω 估約 9 mA"),
    ("", "（Vf 3.0V 時；Vf 3.4V 約 7 mA）。無電表量測 → 待確認，電阻不要再降。"),
    ("LED", "LED 極性（A／K）要實測；0402 預焊線是否漆包線待確認。"),
    ("S8050", "腳序待確認：圖按「圓面朝自己 左→右 C、B、E」畫；"),
    ("", "賣家規格書（平面朝自己 E、B、C）為準，裝反整條電路不工作。"),
    ("S8050", "基極 1kΩ：3.3V 時 Ib 約 2.6 mA（估算），夠推約 9 mA。"),
    ("Type-C", "11/21 起的對話紀錄無法在本次工作階段讀取。目前只找到"),
    ("", "monalisa-typec-power：紅黑「只供電、不接資料線」。"),
    ("", "綠 D+／白 D− 要不要接、接哪裡 → 待確認。"),
    ("Type-C", "若真要接資料：D+→GPIO20、D−→GPIO19（S3 原生 USB 腳，"),
    ("", "與板上原生 USB 口並聯）。韌體是否用原生 USB 待確認。"),
    ("Type-C", "線色：紅5V／黑GND／綠D+／白D− 是一般配色，實際線色"),
    ("", "未經 Ian 確認，插上去前先用三用電表量。"),
    ("Type-C", "不要同時插板子 USB 和這條電源線（backfeed）。"),
    ("共通", "LED／Type-C 是否已實際接上也待確認（故用虛線）。"),
]
yy = ly + 50
for k, t in notes:
    if k:
        a(f'<text x="866" y="{yy}" font-size="11.5" font-weight="bold" fill="#8a4b00">【{k}】</text>')
        a(f'<text x="{866+ (56 if len(k)<4 else 70)}" y="{yy}" font-size="11.5" fill="#333">{t}</text>')
    else:
        a(f'<text x="866" y="{yy}" font-size="11.5" fill="#333">　　{t}</text>')
    yy += 22
a(f'<text x="866" y="{ly+500}" font-size="10.5" fill="#666">來源：v1.7.7 board_config.h；BOM v0.3；LED 電路 r3.2；typec-power。</text>')

a("</svg>")
svg = "\n".join(s)

out_png = os.path.join(os.path.dirname(os.path.abspath(__file__)), "wiring-monalisa-v177-led-typec.png")
out_svg = os.path.join(os.path.dirname(os.path.abspath(__file__)), "wiring-monalisa-v177-led-typec.svg")
open(out_svg, "w", encoding="utf-8").write(svg)
cairosvg.svg2png(url=out_svg, write_to=out_png, output_width=2680, output_height=int(H * 2680 / W))
print("W", W, "H", H)
print("wrote", out_png, os.path.getsize(out_png))
assert TOP[0] == "GND" and TOP[1] == "5Vin" and TOP[2] == "14" and TOP[4] == "12"
assert BOT[0] == "GND" and BOT[2] == "19" and BOT[3] == "20"
print("label lists ok")
