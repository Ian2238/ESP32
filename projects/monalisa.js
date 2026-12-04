/* 蒙娜麗莎 v1.7.7 目前接線（新 S3：一般 44 腳 ESP32-S3，CH343 序號 5CF8035586，MAC 98:C3:77:B5:C4:A4）
 * 已接：GMT024-08-SPI8P（ST7789 240×320，SPI 4 MHz）八條線，VCC→5Vin、BL→3V3。
 * 預定（虛線，尚未確認實際已接）：B-01 LED ＋ B-02 S8050 ＋ 220Ω／1kΩ；USB Type-C 四線。
 * 來源：monalisa-devtest-v177-wifi/monalisa_player/board_config.h；BOM v0.3 B-01～B-04；LED 電路 r3.2；monalisa-typec-power。
 * 孔位寫法 'L:I17' = 左麵包板 I 排第 17 欄；'R:G59' = 右麵包板 G 排第 59 欄。
 * 麵包板模板不可改：上排＝左 J 第 2–23 欄，下排＝右 C 第 2–23 欄，USB 在第 2 欄那一端。
 */
WD.addProject({
  id: 'monalisa',
  title: '蒙娜麗莎：目前接線（v1.7.7）',
  short: '蒙娜麗莎 v1.7.7',
  subtitle: 'ST7789 螢幕已接；LED＋S8050、Type-C 四線為預定（待確認）',
  status: 'ok',
  intro: '新 S3（一般 44 腳 ESP32-S3，CH343 序號 5CF8035586，MAC 98:C3:77:B5:C4:A4）跨在兩塊麵包板中間：上排插左 J 第 2–23 欄，下排插右 C 第 2–23 欄，USB 在第 2 欄那一端。對應韌體 v1.7.7。螢幕是 GMT024-08-SPI8P（ST7789 240×320，SPI 4 MHz），八條線已接：VCC→5Vin、BL→3V3、SCL＝GPIO12、SDA＝GPIO11、RST＝GPIO13、DC＝GPIO9、CS＝GPIO10。條紋線是「預定、尚未確認實際已接」：B-01 LED（B-02 S8050 低邊開關，220Ω／1kΩ，GPIO14）與 USB Type-C 四線（紅 5V、黑 GND、綠 D+、白 D−，線色是一般配色）。電壓、電流、線色、D+／D− 用途都是待確認，不是定案。RGB、DHT11、舵機、PIR 這張圖不畫。',
  board: { type: 's3_44', top: 'L:J2', bottom: 'R:C2' },
  modules: [
    { id: 'tft', type: 'tft', name: '2.4 吋 GMT024-08-SPI8P（ST7789 240×320，SPI 4 MHz）', short: 'TFT', at: 'L:E50',
      pins: ['GND', 'VCC', 'SCL', 'SDA', 'RST', 'DC', 'CS', 'BL'], screen: 'monalisa',
      desc: 'SPI 螢幕。VCC 接 5Vin（模組上有穩壓），BL（背光）接 3V3，模組上電晶體控制，沒有背光 GPIO，不能 PWM 調光。' },
    { id: 'led', type: 'generic', name: 'B-01 LED ＋ B-02 S8050（合併示意）', short: 'LED＋S8050', at: 'L:D30',
      pins: ['A', 'K=C', 'B', 'E'], label: 'LED+S8050', pcbColor: '#5d4037', height: 0.8, ledColor: '#ffd89b', status: 'planned',
      desc: '實際：LED 插左 A30（A 陽極）、A31（K 陰極），S8050 插左 D31（C）、D32（B）、D33（E）；K 與 C 在左第 31 欄同欄相通。這裡合成一塊示意。S8050 腳序（圓面朝自己 C-B-E）依資料表推定，待確認。', tbd: 'S8050 腳序、LED 極性、電流（估 5V 經 220Ω 約 7–9 mA）都要實測／對資料表確認' },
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
    { id: 'led_5v', label: 'LED 供電 5Vin（預定）', func: 'pwr', color: '#d62728', from: 'L:G3', to: 'L:E26', pin: '5Vin', via: '→ 220Ω → LED A', status: 'planned', note: '5V 先經 220Ω 才到 LED 陽極' },
    { id: 'led_r', kind: 'resistor', label: 'B-03 220Ω（LED 限流）', value: '220Ω', from: 'L:B26', to: 'L:B30', modPin: 'A', func: 'sig', color: '#8d6e63', status: 'planned', note: '左 B26 → B30（A 陽極那一欄）' },
    { id: 'led_gnd', label: 'S8050 E → GND（預定）', func: 'gnd', from: 'L:G2', to: 'L:E33', modPin: 'E', status: 'planned', note: '左第 2 欄 GND → S8050 E（左第 33 欄）' },
    { id: 'led_rb', kind: 'resistor', label: 'B-04 1kΩ（S8050 基極）', value: '1kΩ', from: 'L:B37', to: 'L:B32', modPin: 'B', func: 'sig', color: '#8d6e63', status: 'planned', note: '左 B37 → B32（S8050 B 那一欄）' },
    { id: 'led_gpio', label: 'GPIO14 → 1kΩ（預定）', func: 'sig', color: '#ff9800', from: 'L:I4', to: 'L:E37', pin: '14', via: '→ 1kΩ → S8050 B', status: 'tbd', tbd: 'GPIO14 只來自 BOM／LED 電路 r3.2；v1.7.7 韌體寫「GPIO14 不使用」，要韌體加驅動腳才會亮', note: 'LEDC PWM 設計；v1.7.7 韌體尚未驅動' },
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
    { title: '（預定）LED＋S8050 放上去', modules: ['led'], status: 'planned', text: 'LED 插左 A30（陽極）／A31（陰極），S8050 插左 D31（C）、D32（B）、D33（E）。K 與 C 同在第 31 欄。', warn: 'S8050 腳序要對資料表（平面朝自己 E-B-C；圓面朝自己 C-B-E），插反不會亮。待確認。' },
    { title: '（預定）LED 供電＋220Ω', wires: ['led_5v', 'led_r'], status: 'planned', text: '從左 G3（5Vin）接到左 E26，220Ω 從 B26 跨到 B30（LED 陽極那欄）。' },
    { title: '（預定）S8050 E→GND', wires: ['led_gnd'], status: 'planned', text: '從左 G2（GND）接到左 E33（S8050 E 那一欄）。' },
    { title: '（預定）GPIO14→1kΩ→B', wires: ['led_gpio', 'led_rb'], status: 'planned', text: '從左 I4（GPIO14）接到左 E37，1kΩ 從 B37 跨到 B32（S8050 B 那一欄）。', warn: 'v1.7.7 韌體沒有驅動 GPIO14，接了也不會亮；腳位待確認。' },
    { title: '（預定）Type-C 四線', modules: ['usbc'], status: 'planned', text: 'Type-C 四線轉接插右 I42–I45，左到右 5V（紅）、D+（綠）、D−（白）、GND（黑）。線色是一般配色，實際未經 Ian 確認，要用電表量。' },
    { title: '（預定）Type-C 紅＝5V、黑＝GND', wires: ['tc_red', 'tc_blk'], status: 'planned', text: '右 G42 → 左 F3（5Vin）；右 G45 → 右 D2（GND）。', warn: '不要同時插板子 USB 和這條 5V（backfeed）。' },
    { title: '（待確認）Type-C 綠 D+／白 D−', wires: ['tc_grn', 'tc_wht'], status: 'planned', text: '右 G43 → 右 D5（GPIO20）；右 G44 → 右 D4（GPIO19）。這是原生 USB 腳的落點，是否要接待確認；若只供電，這兩條不接。' }
  ],
  callouts: [
    { target: 'board', title: 'ESP32-S3 44 腳', text: '跨兩塊麵包板，上排在左 J、下排在右 C。', dx: -60, dy: 110 },
    { target: 'usb', title: 'USB-C ×2', text: 'CH343 序列口＋原生 USB。接線前先拔掉。', dx: -40, dy: -130 },
    { target: 'antenna', title: '天線', text: '上面不要壓線。', dx: 30, dy: -120 },
    { target: 'module:tft', title: 'GMT024-08-SPI8P', text: 'SCL12・SDA11・CS10・DC9・RST13；VCC→5Vin、BL→3V3。', dx: 70, dy: -40 },
    { target: 'module:led', title: 'LED＋S8050（預定）', text: 'GPIO14→1kΩ→B；5Vin→220Ω→LED。待確認。', color: '#c2410c', dx: -20, dy: -150 },
    { target: 'module:usbc', title: 'Type-C 四線（預定）', text: '紅 5V、黑 GND、綠 D+、白 D−（一般配色）。', color: '#c2410c', dx: 40, dy: 40 }
  ],
  safety: [
    '接線、拔線前先拔掉 USB。',
    'TFT VCC 接左板第 3 欄 5Vin；BL 接 3V3（第 23 欄），兩個不要接反。',
    'LED 一定要串 220Ω；S8050 基極一定要串 1kΩ，GPIO 不能直接接 S8050 B。',
    'Type-C 的 5V 和板子 USB 不要同時插（backfeed）。線色未確認，先用電表量。',
    '同一欄 A–E（或 F–J）五個孔是相通的，不同模組的腳不要插在同一欄（LED K 與 S8050 C 是刻意同欄）。',
    '燒錄只燒 app（0x10000），Wi‑Fi 設定會保留。'
  ],
  tbd: [
    'LED 的 GPIO14 只來自 BOM／LED 電路 r3.2；v1.7.7 韌體寫「GPIO14 不使用」，目前不會驅動 LED。',
    'LED 電壓／電流：5V 經 220Ω 估約 7–9 mA（Vf 3.0–3.4V），僅估算，沒有電表量測，不要當定案。LED 極性、0402 預焊線是否漆包線待確認。',
    'S8050 腳序（圓面朝自己 C-B-E）依資料表推定，賣家規格書未核對。基極 1kΩ 在 3.3V 約 2.6 mA（估算）。',
    'Type-C 線色：紅 5V／黑 GND／綠 D+／白 D− 是一般配色，實際未經 Ian 確認。',
    'Type-C 用途：11/21 起的對話紀錄本次無法讀取；目前只找到 monalisa-typec-power「只供電、紅黑、不接資料線」。D+／D− 要不要接、接去哪待確認。',
    'LED／Type-C 是否已實際接上也待確認，所以用虛線。RGB、DHT11、舵機、PIR 這張圖沒畫；新 S3 上是否還插著待確認。'
  ],
  sources: '腳位：monalisa-devtest-v177-wifi/monalisa_player/board_config.h（TFT、RGB LED 17／16／15、DHT 7；GPIO4／14 不使用）。LED：BOM v0.3 B-01～B-04、LED 電路 r3.2。Type-C：monalisa-typec-power。螢幕與新 S3 資料由 Ian 提供。',
  code: `// 蒙娜麗莎 v1.7.7 螢幕腳位（摘自 board_config.h）
constexpr int TFT_SCK = 12, TFT_MOSI = 11, TFT_CS = 10;
constexpr int TFT_DC = 9, TFT_RST = 13;        // VCC→5Vin、BL→3V3（無背光 GPIO）
constexpr uint32_t TFT_SPI_HZ = 4000000;        // 4 MHz
// B-01 LED 預定接 GPIO14，但 v1.7.7 韌體「GPIO14 不使用」，待加驅動：
// constexpr int LED_B01_GPIO = 14;             // 待確認；經 1kΩ 到 S8050 B

#include <Adafruit_GFX.h>
#include <Adafruit_ST7789.h>
Adafruit_ST7789 tft(&SPI, TFT_CS, TFT_DC, TFT_RST);  // ST7789 建構子：CS, DC, RST

void setup() {
  Serial.begin(115200);
  SPI.begin(TFT_SCK, -1, TFT_MOSI, TFT_CS);
  tft.init(240, 320, SPI_MODE0);
  tft.setSPISpeed(TFT_SPI_HZ);
  tft.setRotation(2);
  tft.invertDisplay(true);
}`,
  sim: {
    label: 'SPI 訊號（螢幕）',
    run: async (api) => {
      api.log('v1.7.7 模擬：螢幕 ST7789、SPI 4 MHz，VCC→5Vin、BL→3V3');
      for (let i = 0; i < 4 && api.running; i++) {
        api.pulse(['tft_sck', 'tft_mosi', 'tft_cs', 'tft_dc'], 3);
        api.log('[tft] GPIO12 時脈、GPIO11 資料、GPIO10 CS、GPIO9 DC');
        await api.wait(1200);
      }
      api.log('LED（GPIO14）與 Type-C 是預定接法，韌體 v1.7.7 尚未驅動，這裡不模擬。');
    }
  }
});
