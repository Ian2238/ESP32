/* 蒙娜麗莎 v1.7.8 目前接線（新 S3：一般 44 腳 ESP32-S3，CH343 序號 5CF8035586，MAC 98:C3:77:B5:C4:A4）
 * 已接：GMT024-08-SPI8P（ST7789 240×320，SPI 4 MHz）八條線，VCC→5Vin、BL→3V3。
 * 已接：HW-478 RGB 共陰。R＝GPIO17、G＝GPIO16、B＝GPIO15，各串 220Ω；共陰接 GND。
 *   孔位沿用 v1.7.1 圖（左 C30–C33：− R G B）。S8050／1kΩ／GPIO14 只服務舊的暖白燈，已移除。
 * 預定（虛線）：USB Type-C 四線。
 * 來源：board_config.h（v1.7.7 腳位）；Ian 2026-12-13 實機確認燈為 HW-478。
 * 孔位寫法 'L:I17' = 左麵包板 I 排第 17 欄；'R:G59' = 右麵包板 G 排第 59 欄。
 * 麵包板模板不可改：上排＝左 J 第 2–23 欄，下排＝右 C 第 2–23 欄，USB 在第 2 欄那一端。
 */
WD.addProject({
  id: 'monalisa',
  title: '蒙娜麗莎：目前接線（v1.7.8）',
  short: '蒙娜麗莎 v1.7.8',
  subtitle: 'ST7789 與 HW-478 RGB 已接；Type-C 四線為預定（待確認）',
  status: 'ok',
  intro: '新 S3（一般 44 腳 ESP32-S3，CH343 序號 5CF8035586，MAC 98:C3:77:B5:C4:A4）跨在兩塊麵包板中間：上排插左 J 第 2–23 欄，下排插右 C 第 2–23 欄，USB 在第 2 欄那一端。韌體腳位同 v1.7.7，接線圖版次 v1.7.8。螢幕是 GMT024-08-SPI8P（ST7789 240×320，SPI 4 MHz），八條線已接：VCC→5Vin、BL→3V3、SCL＝GPIO12、SDA＝GPIO11、RST＝GPIO13、DC＝GPIO9、CS＝GPIO10。燈是 HW-478 四腳 RGB、共陰（Ian 2026-12-13 實機確認）：左 C30–C33 為 −、R、G、B；R＝GPIO17、G＝GPIO16、B＝GPIO15，每一路串 220Ω，共陰接 GND。條紋線是預定的 USB Type-C 四線（紅 5V、黑 GND、綠 D+、白 D−，線色是一般配色）。DHT11、舵機、PIR 這張圖不畫。',
  board: { type: 's3_44', top: 'L:J2', bottom: 'R:C2' },
  modules: [
    { id: 'tft', type: 'tft', name: '2.4 吋 GMT024-08-SPI8P（ST7789 240×320，SPI 4 MHz）', short: 'TFT', at: 'L:E50',
      pins: ['GND', 'VCC', 'SCL', 'SDA', 'RST', 'DC', 'CS', 'BL'], screen: 'monalisa',
      desc: 'SPI 螢幕。VCC 接 5Vin（模組上有穩壓），BL（背光）接 3V3，模組上電晶體控制，沒有背光 GPIO，不能 PWM 調光。' },
    { id: 'rgb', type: 'rgbled', name: 'HW-478 RGB（共陰）', short: 'RGB', at: 'L:C30',
      pins: ['−', 'R', 'G', 'B'], ledColor: '#ffd89b',
      desc: '四腳共陰，左到右 −、R、G、B（孔位同 v1.7.1 圖）。R／G／B 各串 220Ω，直接接 GPIO17／16／15，共陰接 GND。不要接 5Vin。' },
    { id: 'usbc', type: 'generic', name: 'USB Type-C 四線轉接（預定）', short: 'Type-C', at: 'R:I42',
      pins: ['5V', 'D+', 'D−', 'GND'], label: 'Type-C 4線', pcbColor: '#424242', height: 0.8, status: 'planned',
      desc: '一般配色：紅 5V、黑 GND、綠 D+、白 D−。實際線色未經 Ian 確認，插上前要用三用電表量。D+／D− 是否真的要接板子待確認。' }
  ],
  wires: [
    { id: 'tft_gnd', label: 'TFT GND', func: 'gnd', from: 'L:H2', to: 'L:D50', pin: 'GND', modPin: 'GND' },
    { id: 'tft_vcc', label: 'TFT VCC', func: 'pwr', color: '#d62728', from: 'L:I3', to: 'L:D51', pin: '5Vin', modPin: 'VCC', note: 'VCC 接 5Vin（左第 3 欄）' },
    { id: 'tft_sck', label: 'TFT SCL（SPI 時脈）', func: 'sig', color: '#f39c12', from: 'L:I6', to: 'L:D52', pin: '12', modPin: 'SCL' },
    { id: 'tft_mosi', label: 'TFT SDA（SPI 資料）', func: 'sig', color: '#27ae60', from: 'L:I7', to: 'L:D53', pin: '11', modPin: 'SDA' },
    { id: 'tft_rst', label: 'TFT RST（重置）', func: 'sig', color: '#8e44ad', from: 'L:I5', to: 'L:D54', pin: '13', modPin: 'RST' },
    { id: 'tft_dc', label: 'TFT DC', func: 'sig', color: '#2980b9', from: 'L:I9', to: 'L:D55', pin: '9', modPin: 'DC' },
    { id: 'tft_cs', label: 'TFT CS', func: 'sig', color: '#e84393', from: 'L:I8', to: 'L:D56', pin: '10', modPin: 'CS' },
    { id: 'tft_bl', label: 'TFT BL（背光）', func: 'pwr', color: '#e67e22', from: 'L:I23', to: 'L:D57', pin: '3V3', modPin: 'BL', note: '背光常亮，接 3V3，沒有 GPIO' },
    { id: 'rgb_gnd', label: 'RGB 共陰 → GND', func: 'gnd', from: 'L:I2', to: 'L:E30', pin: 'GND', modPin: '−', note: '左 I2（GND）→ 左 E30（− 在左 C30，同欄）' },
    { id: 'rgb_r', label: 'GPIO17 → R 的 220Ω', func: 'sig', color: '#e53935', from: 'L:I14', to: 'L:E34', pin: '17', via: '→ 220Ω → R', note: '再經 220Ω（A34→A31）到 R' },
    { id: 'rgb_rr', kind: 'resistor', label: '220Ω（R）', value: '220Ω', from: 'L:A34', to: 'L:A31', func: 'sig', color: '#8d6e63', note: '左 A34 → A31（R 在左 C31，同欄）' },
    { id: 'rgb_g', label: 'GPIO16 → G 的 220Ω', func: 'sig', color: '#2e7d32', from: 'L:I15', to: 'L:E35', pin: '16', via: '→ 220Ω → G', note: '再經 220Ω（B35→B32）到 G' },
    { id: 'rgb_rg', kind: 'resistor', label: '220Ω（G）', value: '220Ω', from: 'L:B35', to: 'L:B32', func: 'sig', color: '#8d6e63', note: '左 B35 → B32（G 在左 C32，同欄）' },
    { id: 'rgb_b', label: 'GPIO15 → B 的 220Ω', func: 'sig', color: '#1565c0', from: 'L:I16', to: 'L:E36', pin: '15', via: '→ 220Ω → B', note: '再經 220Ω（D36→D33）到 B' },
    { id: 'rgb_rb', kind: 'resistor', label: '220Ω（B）', value: '220Ω', from: 'L:D36', to: 'L:D33', func: 'sig', color: '#8d6e63', note: '左 D36 → D33（B 在左 C33，同欄）' },
    { id: 'tc_red', label: 'Type-C 紅（5V）', func: 'pwr', color: '#d62728', from: 'R:G42', to: 'L:F3', pin: '5Vin', modPin: '5V', status: 'planned', note: '5V 接左第 3 欄 5Vin（F–J 同欄）；接線前先拔 USB' },
    { id: 'tc_blk', label: 'Type-C 黑（GND）', func: 'gnd', from: 'R:G45', to: 'R:D2', pin: 'GND', modPin: 'GND', status: 'planned' },
    { id: 'tc_grn', label: 'Type-C 綠（D+）', func: 'sig', color: '#2e9b3e', from: 'R:G43', to: 'R:D5', pin: '20', modPin: 'D+', status: 'tbd', tbd: 'D+／D− 是否要接、接去哪未確認；GPIO20／GPIO19 是 S3 原生 USB 腳，與板上原生 USB 口並聯', note: '一般配色綠＝D+，實際線色待確認' },
    { id: 'tc_wht', label: 'Type-C 白（D−）', func: 'sig', color: '#eeeeee', from: 'R:G44', to: 'R:D4', pin: '19', modPin: 'D−', status: 'tbd', tbd: '同 D+：用途待確認', note: '一般配色白＝D−，實際線色待確認' }
  ],
  steps: [
    { title: '拔 USB、放好板子', modules: [], text: '先拔掉 USB。ESP32-S3 上排插左麵包板 J2–J23，下排插右麵包板 C2–C23，USB 朝左。', warn: '接線前一定先拔 USB，接好檢查完再插回。' },
    { title: '插上 TFT', modules: ['tft'], text: 'GMT024-08-SPI8P 的 8 支腳插左麵包板 E50–E57，左到右 GND、VCC、SCL、SDA、RST、DC、CS、BL，螢幕朝自己。' },
    { title: 'TFT GND', wires: ['tft_gnd'], text: '黑線從左 H2（ESP32 GND）接到左 D50（和 TFT GND 同一欄）。' },
    { title: 'TFT VCC＝5Vin', wires: ['tft_vcc'], text: '從左 I3（5Vin）接到左 D51。', warn: 'VCC 接 5Vin；BL 是另一條，接 3V3。' },
    { title: 'TFT SCL＝GPIO12', wires: ['tft_sck'], text: '從左 I6（GPIO12）接到左 D52。' },
    { title: 'TFT SDA＝GPIO11', wires: ['tft_mosi'], text: '從左 I7（GPIO11）接到左 D53。' },
    { title: 'TFT RST＝GPIO13', wires: ['tft_rst'], text: '從左 I5（GPIO13）接到左 D54。' },
    { title: 'TFT DC＝GPIO9', wires: ['tft_dc'], text: '從左 I9（GPIO9）接到左 D55。' },
    { title: 'TFT CS＝GPIO10', wires: ['tft_cs'], text: '從左 I8（GPIO10）接到左 D56。' },
    { title: 'TFT BL 背光＝3V3', wires: ['tft_bl'], text: '從左 I23（3V3）接到左 D57，背光常亮。沒有背光 GPIO，不能用 PWM 調光。' },
    { title: '插上 HW-478', modules: ['rgb'], text: 'HW-478 四腳插左 C30–C33，左到右 −、R、G、B。共陰在最左。' },
    { title: '共陰 − → GND', wires: ['rgb_gnd'], text: '從左 I2（GND）接到左 E30（和 − 同一欄）。' },
    { title: 'R＝GPIO17＋220Ω', wires: ['rgb_r', 'rgb_rr'], text: '從左 I14（GPIO17）接到左 E34，220Ω 從 A34 跨到 A31（R 那一欄）。' },
    { title: 'G＝GPIO16＋220Ω', wires: ['rgb_g', 'rgb_rg'], text: '從左 I15（GPIO16）接到左 E35，220Ω 從 B35 跨到 B32（G 那一欄）。' },
    { title: 'B＝GPIO15＋220Ω', wires: ['rgb_b', 'rgb_rb'], text: '從左 I16（GPIO15）接到左 E36，220Ω 從 D36 跨到 D33（B 那一欄）。', warn: '每一路都要有自己的 220Ω。GPIO 不要直接碰 LED，也不要接 5Vin。' },
    { title: '（預定）Type-C 四線', modules: ['usbc'], status: 'planned', text: 'Type-C 四線轉接插右 I42–I45，左到右 5V（紅）、D+（綠）、D−（白）、GND（黑）。線色是一般配色，實際未經 Ian 確認，要用電表量。' },
    { title: '（預定）Type-C 紅＝5V、黑＝GND', wires: ['tc_red', 'tc_blk'], status: 'planned', text: '右 G42 → 左 F3（5Vin）；右 G45 → 右 D2（GND）。', warn: '不要同時插板子 USB 和這條 5V（backfeed）。' },
    { title: '（待確認）Type-C 綠 D+／白 D−', wires: ['tc_grn', 'tc_wht'], status: 'planned', text: '右 G43 → 右 D5（GPIO20）；右 G44 → 右 D4（GPIO19）。這是原生 USB 腳的落點，是否要接待確認；若只供電，這兩條不接。' }
  ],
  callouts: [
    { target: 'board', title: 'ESP32-S3 44 腳', text: '跨兩塊麵包板，上排在左 J、下排在右 C。', dx: -60, dy: 110 },
    { target: 'usb', title: 'USB-C ×2', text: 'CH343 序列口＋原生 USB。接線前先拔掉。', dx: -40, dy: -130 },
    { target: 'antenna', title: '天線', text: '上面不要壓線。', dx: 30, dy: -120 },
    { target: 'module:tft', title: 'GMT024-08-SPI8P', text: 'SCL12・SDA11・CS10・DC9・RST13；VCC→5Vin、BL→3V3。', dx: 70, dy: -40 },
    { target: 'module:rgb', title: 'HW-478 共陰', text: 'R＝17・G＝16・B＝15，各串 220Ω；− 接 GND。', dx: -20, dy: -150 },
    { target: 'module:usbc', title: 'Type-C 四線（預定）', text: '紅 5V、黑 GND、綠 D+、白 D−（一般配色）。', color: '#c2410c', dx: 40, dy: 40 }
  ],
  safety: [
    '接線、拔線前先拔掉 USB。',
    'TFT VCC 接左板第 3 欄 5Vin；BL 接 3V3（第 23 欄），兩個不要接反。',
    'RGB 每一路（R／G／B）都要串自己的 220Ω，GPIO 不能直接接 LED。共陰接 GND，不要接 5Vin。',
    'Type-C 的 5V 和板子 USB 不要同時插（backfeed）。線色未確認，先用電表量。',
    '同一欄 A–E（或 F–J）五個孔是相通的，不同模組的腳不要插在同一欄。',
    '燒錄只燒 app（0x10000），Wi‑Fi 設定會保留。'
  ],
  tbd: [
    'Type-C 線色：紅 5V／黑 GND／綠 D+／白 D− 是一般配色，實際未經 Ian 確認。',
    'Type-C 用途：目前只找到 monalisa-typec-power「只供電、紅黑、不接資料線」。D+／D− 要不要接、接去哪待確認。',
    'Type-C 是否已實際接上也待確認，所以用虛線。DHT11、舵機、PIR 這張圖沒畫。'
  ],
  sources: '腳位：monalisa-devtest-v177-wifi/monalisa_player/board_config.h（TFT、RGB LED 17／16／15）。燈：Ian 2026-12-13 確認實機為 HW-478 共陰，R／G／B 各一顆 220Ω，直接接 GPIO。孔位沿用 v1.7.1 圖。Type-C：monalisa-typec-power。螢幕與 S3 資料由 Ian 提供。',
  code: `// 蒙娜麗莎 v1.7.8（螢幕與 RGB 腳位同 v1.7.7 board_config.h）
constexpr int TFT_SCK = 12, TFT_MOSI = 11, TFT_CS = 10;
constexpr int TFT_DC = 9, TFT_RST = 13;          // VCC→5Vin、BL→3V3（無背光 GPIO）
constexpr uint32_t TFT_SPI_HZ = 4000000;          // 4 MHz
constexpr int LED_R = 17, LED_G = 16, LED_B = 15; // HW-478 共陰；各串 220Ω，− 接 GND

#include <Adafruit_GFX.h>
#include <Adafruit_ST7789.h>
Adafruit_ST7789 tft(&SPI, TFT_CS, TFT_DC, TFT_RST);

void setup() {
  Serial.begin(115200);
  SPI.begin(TFT_SCK, -1, TFT_MOSI, TFT_CS);
  tft.init(240, 320, SPI_MODE0);
  tft.setSPISpeed(TFT_SPI_HZ);
  tft.setRotation(2);
  tft.invertDisplay(true);
  ledcAttach(LED_R, 5000, 8);
  ledcAttach(LED_G, 5000, 8);
  ledcAttach(LED_B, 5000, 8);
}`,
  sim: {
    label: 'SPI 與 RGB（示意）',
    run: async (api) => {
      api.log('v1.7.8：螢幕 ST7789；HW-478 共陰，R17／G16／B15，各串 220Ω');
      const colors = [[220, 30, 30], [30, 180, 50], [40, 70, 220], [220, 160, 40]];
      for (let i = 0; i < colors.length && api.running; i++) {
        api.pulse(['tft_sck', 'tft_mosi', 'tft_cs', 'tft_dc', 'rgb_r', 'rgb_g', 'rgb_b'], 2);
        api.led('rgb', colors[i]);
        api.log(`[rgb] R=${colors[i][0]} G=${colors[i][1]} B=${colors[i][2]}`);
        await api.wait(900);
      }
    }
  }
});
