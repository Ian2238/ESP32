# 蒙娜麗莎 v1.7.1-lowpwr 目前接線圖（官方雙麵包板模板）。SVG → cairosvg → PNG
# TFT／RGB 已接；BLK 直接接 3V3；SG90 已拔（不畫）；DHT11 預定（虛線）。
import cairosvg, os
P=15; X0=95
def X(c): return X0+(c-1)*P
TOP=["GND","5Vin","14","13","12","11","10","9","46","3","8","18","17","16","15","7","6","5","4","RST","3V3","3V3"]
BOT=["GND","GND","19","20","21","47","48","45","0","35","36","37","38","39","40","41","42","2","1","RX","TX","GND"]
# 使用中／預定腳（左板上排欄號）
USED_TOP={2,5,6,7,8,9,14,15,16,17,22,23}  # 17=GPIO7 預定
Y={}
y=150
Y['L','r1']=y; Y['L','r2']=y+P; y+=P*2+8
for r in "ABCDE": Y['L',r]=y; y+=P
y+=14
for r in "FGHIJ": Y['L',r]=y; y+=P
y+=8; Y['L','r3']=y; Y['L','r4']=y+P; y+=P*2
LB=(120,y)
y+=24
RB0=y
Y['R','r1']=y; Y['R','r2']=y+P; y+=P*2+8
for r in "ABCDE": Y['R',r]=y; y+=P
y+=14
for r in "FGHIJ": Y['R',r]=y; y+=P
y+=8; Y['R','r3']=y; Y['R','r4']=y+P; y+=P*2
RB1=y
W=1340; H=y+430
s=[]; a=s.append
a(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Noto Sans CJK TC, Noto Sans TC, Noto Sans CJK, sans-serif">')
a(f'<rect width="{W}" height="{H}" fill="#ffffff"/>')
a('<text x="20" y="32" font-size="22" font-weight="bold">蒙娜麗莎 v1.7.1-lowpwr 目前接線（一般 44 腳 ESP32-S3）</text>')
a('<text x="20" y="56" font-size="14" fill="#333">TFT 背光 BLK 直接接 3V3（無背光 GPIO）。SG90 舵機已拔掉，不畫。DHT11 為預定、尚未接（虛線）。</text>')
a('<text x="20" y="78" font-size="14" fill="#c0392b" font-weight="bold">⚠ 接線前先拔 USB。TFT 的 VCC／BLK 與 DHT11 的 + 只接 3V3，不要接第 3 欄 5Vin。</text>')
a('<text x="20" y="100" font-size="13" fill="#555">腳位對應韌體 board_config.h；孔位沿用 v0.5 模板（左 J 第 2–23 欄、右 C 第 2–23 欄，不可改）。</text>')

def board(b,y0,y1):
    a(f'<rect x="{X0-45}" y="{y0}" width="{X(63)-X0+75}" height="{y1-y0}" rx="8" fill="#f3efe4" stroke="#bbb"/>')
    for c in range(1,64):
        if c==1 or c%5==0: a(f'<text x="{X(c)}" y="{y0+11 if b=="L" else y1-3}" font-size="9" text-anchor="middle" fill="#666">{c}</text>')
    for k in ['r1','r2','r3','r4']:
        yy=Y[b,k]; pol={'L':{'r1':'+','r2':'−','r3':'−','r4':'+'},'R':{'r1':'+','r2':'−','r3':'−','r4':'+'}}[b][k]
        col='#d33' if pol=='+' else '#225'
        a(f'<line x1="{X(1)}" y1="{yy-8 if pol=="+" and k in("r1","r3") else yy+8}" x2="{X(63)}" y2="{yy-8 if pol=="+" and k in("r1","r3") else yy+8}" stroke="{col}" stroke-width="1" opacity=".5"/>')
        for c in range(1,64):
            if c%6: a(f'<circle cx="{X(c)}" cy="{yy}" r="2.2" fill="{col}" opacity=".55"/>')
        a(f'<text x="{X0-40}" y="{yy+4}" font-size="10" fill="{col}">{"左" if b=="L" else "右"}{pol}</text>')
    for r in "ABCDEFGHIJ":
        yy=Y[b,r]
        a(f'<text x="{X0-40}" y="{yy+4}" font-size="11" font-weight="bold" fill="#333">{"左" if b=="L" else "右"}{r}</text>')
        for c in range(1,64): a(f'<rect x="{X(c)-2.5}" y="{yy-2.5}" width="5" height="5" fill="#9a9a9a"/>')
    gy=(Y[b,'F']+Y[b,'E'])/2
    a(f'<rect x="{X(1)-6}" y="{gy-4}" width="{X(63)-X(1)+12}" height="8" fill="#ddd6c3"/>')

board('L',LB[0],LB[1]); board('R',RB0-10,RB1+8)
a(f'<text x="{X0-45}" y="{LB[0]-6}" font-size="12" font-weight="bold" fill="#555">左麵包板（A 側電源軌保留；ESP32 上排插 J 排第 2–23 欄）</text>')
a(f'<text x="{X0-45}" y="{RB1+26}" font-size="12" font-weight="bold" fill="#555">右麵包板（ESP32 下排插 C 排第 2–23 欄；DHT11 預定插 I59–I61）</text>')
ey0=Y['L','J']-8; ey1=Y['R','C']+8
a(f'<rect x="{X(1)-9}" y="{ey0}" width="{X(23)-X(1)+18}" height="{ey1-ey0}" fill="#1b4f8a" opacity=".25" stroke="#1b4f8a" stroke-dasharray="5 3"/>')
a(f'<rect x="{X(1)-30}" y="{(ey0+ey1)/2-20}" width="26" height="40" fill="#999" stroke="#555"/><text x="{X(1)-17}" y="{(ey0+ey1)/2+4}" font-size="10" text-anchor="middle">USB</text>')
gapy=(LB[1]+RB0-10)/2+4
a(f'<text x="{X(24)+6}" y="{gapy}" font-size="13" font-weight="bold" fill="#1b4f8a">← ESP32-S3（一般 44 腳）跨兩板：上排＝左J 第2→23欄、下排＝右C 第2→23欄；USB 在第 2 欄端</text>')

for i,t in enumerate(TOP):
    c=i+2; yy=Y['L','J']
    if c==3: col='#c0392b'          # 5Vin 警示
    elif c in (22,23): col='#e67e22' # 3V3
    elif c==17: col='#f9a825'        # GPIO7 預定
    elif c in USED_TOP: col='#1b4f8a'
    else: col=None
    a(f'<rect x="{X(c)-5}" y="{yy-5}" width="10" height="10" fill="{col or "#1b4f8a"}" stroke="#fff"/>')
    a(f'<text transform="translate({X(c)},{yy+22}) rotate(-90)" font-size="9" text-anchor="end" font-weight="{"bold" if col else "normal"}" fill="{col or "#0d2f57"}">{t}</text>')
for i,t in enumerate(BOT):
    c=i+2; yy=Y['R','C']
    col='#111' if c in (2,3,23) else None
    a(f'<rect x="{X(c)-5}" y="{yy-5}" width="10" height="10" fill="{col or "#1b4f8a"}" stroke="#fff"/>')
    a(f'<text transform="translate({X(c)},{yy-20}) rotate(-90)" font-size="9" text-anchor="start" font-weight="{"bold" if col else "normal"}" fill="{col or "#0d2f57"}">{t}</text>')

def hole(b,r,c,fill,stroke='#222'):
    yy=Y[b,r]; a(f'<circle cx="{X(c)}" cy="{yy}" r="4.2" fill="{fill}" stroke="{stroke}" stroke-width="1.2"/>')
def module(b,c0,c1,r0,r1,title,fill,stroke,sub=None,dash=False):
    y0=Y[b,r0]-10; y1=Y[b,r1]+10
    dashattr=' stroke-dasharray="5 3"' if dash else ''
    a(f'<rect x="{X(c0)-8}" y="{y0}" width="{X(c1)-X(c0)+16}" height="{y1-y0}" rx="4" fill="{fill}" stroke="{stroke}" stroke-width="1.6"{dashattr}/>')
    a(f'<text x="{(X(c0)+X(c1))/2}" y="{y0-4}" font-size="11" font-weight="bold" fill="{stroke}" text-anchor="middle">{title}</text>')
    if sub: a(f'<text x="{(X(c0)+X(c1))/2}" y="{y1+12}" font-size="9" fill="{stroke}" text-anchor="middle">{sub}</text>')

# TFT：E50–E57，左到右 GND VCC SCL SDA RES DC CS BLK
module('L',50,57,'D','E','2.4吋 TFT ILI9341（已接）','#d6eaf8','#1a5276')
# RGB：C30–C33，左到右 − R G B
module('L',30,33,'C','C','','#fdebd0','#af601a')
a(f'<text x="{X(29)-4}" y="{Y["L","C"]+4}" font-size="11" font-weight="bold" fill="#af601a" text-anchor="end">RGB HW-478 共陰（已接）</text>')
# DHT11 預定
module('R',59,61,'I','I','DHT11（預定／未接）','#fef9e7','#b9770e',dash=True)

def P_(b,c,r): return X(c),Y[b,r]
def wire(p1,p2,col,w=3.2,dash=False,via=None):
    x1,y1=P_(*p1); x2,y2=P_(*p2)
    ds=' stroke-dasharray="6 4"' if dash else ''
    # 先垂直再水平，避開跨溝時穿過無關孔：從腳位列走到中間通道再橫走
    if via:
        pts=f'{x1},{y1} ' + ' '.join(f'{X(c) if isinstance(c,int) else c},{Y[b,r] if isinstance(r,str) else r}' if False else f'{pt[0]},{pt[1]}' for pt in via) + f' {x2},{y2}'
        # via is list of (x,y)
        d=' '.join(f'{x},{y}' for x,y in [(x1,y1)]+via+[(x2,y2)])
        a(f'<polyline points="{d}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"{ds}/>')
    else:
        a(f'<path d="M{x1},{y1} L{x1},{y2} L{x2},{y2}" fill="none" stroke="{col}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"{ds}/>')
    a(f'<circle cx="{x1}" cy="{y1}" r="4.2" fill="{col}" stroke="#111" stroke-width="0.8"/>')
    a(f'<circle cx="{x2}" cy="{y2}" r="4.2" fill="{col}" stroke="#111" stroke-width="0.8"/>')

# 走 F/G 通道（左板上半信號列下方）或 I 列旁邊，避免線疊在一起：每條線用不同的水平通道 y
chan = Y['L','I'] + 18  # 左板 J 上方、往模組側的通道在 I 和 J 之間其實是腳；改走 F 上方？
# 模組在 A–E 側，ESP 腳在 J。線從 I（J 旁邊可插孔）走到 D（模組旁）。
# 用「先往溝槽、再橫走、再進目標欄」：溝槽 y
GAP_L=(Y['L','E']+Y['L','F'])/2

def jumper(b1,c1,r1,b2,c2,r2,col,dash=False,nudge=0):
    x1,y1=P_(b1,c1,r1); x2,y2=P_(b2,c2,r2)
    ds=' stroke-dasharray="6 4"' if dash else ''
    if b1==b2=='L':
        # 從 I 列（靠近 J）往上穿過溝槽到 A–E
        mid=GAP_L+nudge
        a(f'<path d="M{x1},{y1} L{x1},{mid} L{x2},{mid} L{x2},{y2}" fill="none" stroke="{col}" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round"{ds}/>')
    elif b1!=b2:
        # 跨左右板：先垂直到左板下緣通道，再往右板
        midL=LB[1]+6+nudge
        midR=RB0-6+nudge
        a(f'<path d="M{x1},{y1} L{x1},{midL} L{x2},{midL} L{x2},{y2}" fill="none" stroke="{col}" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round"{ds}/>')
    else:
        mid=(y1+y2)/2+nudge
        a(f'<path d="M{x1},{y1} L{x1},{mid} L{x2},{mid} L{x2},{y2}" fill="none" stroke="{col}" stroke-width="3.1" stroke-linejoin="round" stroke-linecap="round"{ds}/>')
    a(f'<circle cx="{x1}" cy="{y1}" r="4.2" fill="{col}" stroke="#111" stroke-width="0.8"/>')
    a(f'<circle cx="{x2}" cy="{y2}" r="4.2" fill="{col}" stroke="#111" stroke-width="0.8"/>')

# TFT 線（左 I/H → 左 D）
jumper('L',2,'H','L',50,'D','#111',nudge=0)          # GND
jumper('L',22,'I','L',51,'D','#e67e22',nudge=4)      # VCC 3V3
jumper('L',6,'I','L',52,'D','#f39c12',nudge=-4)      # SCL GPIO12
jumper('L',7,'I','L',53,'D','#27ae60',nudge=8)       # SDA GPIO11
jumper('L',5,'I','L',54,'D','#8e44ad',nudge=-8)      # RES GPIO13
jumper('L',9,'I','L',55,'D','#2980b9',nudge=12)      # DC GPIO9
jumper('L',8,'I','L',56,'D','#e84393',nudge=-12)     # CS GPIO10
jumper('L',23,'I','L',57,'D','#c62828',nudge=16)     # BLK 3V3

# RGB：跳線到電阻外側，電阻跨到模組腳
# R: I14 → A34，電阻 A34–A31
jumper('L',14,'I','L',34,'A','#ff7043',nudge=-16)
# G: I15 → B35，電阻 B35–B32
jumper('L',15,'I','L',35,'B','#2e7d32',nudge=20)
# B: I16 → D36，電阻 D36–D33
jumper('L',16,'I','L',36,'D','#1565c0',nudge=-20)
# RGB GND I2 → E30
jumper('L',2,'I','L',30,'E','#111',nudge=24)

def resistor(b,c0,r0,c1,r1,label='220Ω'):
    x1,y1=P_(b,c0,r0); x2,y2=P_(b,c1,r1)
    # 水平電阻
    ym=y1
    a(f'<line x1="{x1}" y1="{ym}" x2="{x2}" y2="{ym}" stroke="#6d4c41" stroke-width="2"/>')
    mx,my=(x1+x2)/2, ym-8
    rw,rh=22,10
    a(f'<rect x="{mx-rw/2}" y="{my-rh/2}" width="{rw}" height="{rh}" rx="2" fill="#f5e6c8" stroke="#6d4c41"/>')
    a(f'<text x="{mx}" y="{my+3}" font-size="8" text-anchor="middle" fill="#4e342e">{label}</text>')
    a(f'<circle cx="{x1}" cy="{y1}" r="3.6" fill="#8d6e63" stroke="#111" stroke-width="0.7"/>')
    a(f'<circle cx="{x2}" cy="{y2}" r="3.6" fill="#8d6e63" stroke="#111" stroke-width="0.7"/>')

resistor('L',34,'A',31,'A')
resistor('L',35,'B',32,'B')
resistor('L',36,'D',33,'D')

# DHT11 預定虛線（跨板）
jumper('L',17,'I','R',59,'G','#f9a825',dash=True,nudge=2)   # S GPIO7
jumper('L',22,'G','R',60,'G','#e67e22',dash=True,nudge=8)   # + 3V3
# GND 在右板內：D3 → G61
x1,y1=P_('R',3,'D'); x2,y2=P_('R',61,'G')
a(f'<path d="M{x1},{y1} L{x1},{y2} L{x2},{y2}" fill="none" stroke="#111" stroke-width="3.1" stroke-dasharray="6 4" stroke-linejoin="round" stroke-linecap="round"/>')
a(f'<circle cx="{x1}" cy="{y1}" r="4.2" fill="#111" stroke="#111" stroke-width="0.8"/>')
a(f'<circle cx="{x2}" cy="{y2}" r="4.2" fill="#111" stroke="#111" stroke-width="0.8"/>')

# 模組腳標
tft_pins=['GND','VCC','SCL','SDA','RES','DC','CS','BLK']
for i,name in enumerate(tft_pins):
    a(f'<text x="{X(50+i)}" y="{Y["L","E"]+16}" font-size="8" text-anchor="middle" fill="#1a5276">{name}</text>')
rgb_pins=['−','R','G','B']
for i,name in enumerate(rgb_pins):
    a(f'<text x="{X(30+i)}" y="{Y["L","C"]-16}" font-size="9" text-anchor="middle" fill="#af601a">{name}</text>')
for i,name in enumerate(['S','+','−']):
    a(f'<text x="{X(59+i)}" y="{Y["R","I"]-16}" font-size="9" text-anchor="middle" fill="#b9770e">{name}</text>')

# 圖例與待確認
ly=RB1+50
a(f'<rect x="20" y="{ly}" width="800" height="240" rx="8" fill="#fafafa" stroke="#ccc"/>')
a(f'<text x="34" y="{ly+22}" font-size="14" font-weight="bold">已接線（實線）</text>')
rows=[
    ('#111','TFT GND','左 H2（GND）→ 左 D50'),
    ('#e67e22','TFT VCC','左 I22（3V3）→ 左 D51'),
    ('#f39c12','TFT SCL','左 I6（GPIO12）→ 左 D52'),
    ('#27ae60','TFT SDA','左 I7（GPIO11）→ 左 D53'),
    ('#8e44ad','TFT RES','左 I5（GPIO13）→ 左 D54'),
    ('#2980b9','TFT DC','左 I9（GPIO9）→ 左 D55'),
    ('#e84393','TFT CS','左 I8（GPIO10）→ 左 D56'),
    ('#c62828','TFT BLK','左 I23（3V3）→ 左 D57　背光常亮，無 GPIO'),
    ('#ff7043','RGB R','左 I14（GPIO17）→ 左 A34 → 220Ω → 左 A31'),
    ('#2e7d32','RGB G','左 I15（GPIO16）→ 左 B35 → 220Ω → 左 B32'),
    ('#1565c0','RGB B','左 I16（GPIO15）→ 左 D36 → 220Ω → 左 D33'),
    ('#111','RGB −','左 I2（GND）→ 左 E30'),
]
for i,(col,lab,desc) in enumerate(rows):
    coln=i//6; row=i%6
    x=34+coln*260; y=ly+42+row*16
    a(f'<line x1="{x}" y1="{y-3}" x2="{x+18}" y2="{y-3}" stroke="{col}" stroke-width="3.2"/>')
    a(f'<text x="{x+24}" y="{y}" font-size="11" fill="#222"><tspan font-weight="bold">{lab}</tspan>  {desc}</text>')

a(f'<text x="34" y="{ly+148}" font-size="13" font-weight="bold" fill="#b9770e">預定（虛線，尚未接）</text>')
a(f'<text x="34" y="{ly+166}" font-size="12" fill="#333">DHT11　S：左 I17（GPIO7）→ 右 G59　　+：左 G22（3V3）→ 右 G60　　−：右 D3（GND）→ 右 G61</text>')
a(f'<text x="34" y="{ly+186}" font-size="12" fill="#c0392b">待確認：DHT11 右 I59–I61 是否被 TFT 擋住；若擋住可改插右板其他空的 3 欄。</text>')
a(f'<text x="34" y="{ly+204}" font-size="12" fill="#c0392b">舊 PIR（GPIO4）／HW-485（GPIO14）／HW-494 實體是否還插著（韌體已停用，建議拔掉）。</text>')
a(f'<text x="34" y="{ly+222}" font-size="12" fill="#c0392b">兩個 USB-C 哪個是 CH343、哪個是原生 USB，上下位置尚未對過（不影響接線）。</text>')

# 右側注意框
a(f'<rect x="840" y="{ly}" width="480" height="240" rx="8" fill="#fff5f5" stroke="#e74c3c"/>')
a(f'<text x="856" y="{ly+24}" font-size="14" font-weight="bold" fill="#c0392b">注意／本版不接</text>')
notes=[
    'SG90 舵機已拔掉，圖上不畫；韌體沒有舵機腳。',
    '背光 BLK 直接接 3V3，不能 PWM 調光。',
    'GPIO4、GPIO14 本版不使用。',
    '不要把 3V3 零件接到第 3 欄 5Vin。',
    'RGB 每一路都要串 220Ω。',
    '麵包板模板不可改（左 J2–23／右 C2–23）。',
    '舊圖 HW-485 四腳同欄（左 B40–E40）會短路，勿照接。',
    '來源：v1.7.1-lowpwr board_config.h；孔位同 v0.5。',
]
for i,t in enumerate(notes):
    a(f'<text x="856" y="{ly+46+i*18}" font-size="12" fill="#333">{t}</text>')

a('</svg>')
svg='\n'.join(s)
here=os.path.dirname(os.path.abspath(__file__))
svg_path=os.path.join(here,'wiring-monalisa-v171.svg')
png_path=os.path.join(here,'wiring-monalisa-v171.png')
open(svg_path,'w',encoding='utf-8').write(svg)
# 指定 CJK 字型，避免方框
cairosvg.svg2png(url=svg_path, write_to=png_path, output_width=2680, output_height=int(H*2680/W))
print('wrote', svg_path, png_path, 'svg_bytes', os.path.getsize(svg_path), 'png_bytes', os.path.getsize(png_path))
