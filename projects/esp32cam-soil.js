/* AI-Thinker ESP32-CAM＋0.96 吋 SPI OLED＋LM393 濕度計
 * 腳位依這次決定的對照表。麵包板：上排＝左排插左 J2–J9，下排＝右排插右 C2–C9。
 * 鏡頭朝上時，左排由上到下＝圖上上排由左到右。
 */
WD.addProject({
  id: 'esp32cam-soil',
  title: 'ESP32-CAM＋OLED＋濕度計',
  short: 'CAM＋濕度',
  subtitle: 'SPI OLED・LM393 濕度計 DO',
  status: 'ok',
  intro: 'AI-Thinker ESP32-CAM。0.96 吋 7 針 SPI OLED 與藍色 LM393 濕度計都接 3V3。板子由 USB-TTL 從 5V 供電。感測器 AO 不接。IO0、U0R、U0T 留給燒錄；IO4 是閃光燈；IO16 是 PSRAM。',
  board: { type: 'esp32cam', top: 'L:J2', bottom: 'R:C2' },
  modules: [
    { id: 'oled', type: 'oled', name: '0.96 吋 OLED（7 針 SPI SSD1306）', short: 'OLED', at: 'L:E40',
      pins: ['GND', 'VDD', 'SCK', 'SDA', 'RES', 'DC', 'CS'], screenText: '乾',
      desc: '7 針 SPI：GND、VDD、SCK、SDA、RES、DC、CS。VDD 只接 3V3。CS 接 GND，一直選取。' },
    { id: 'soil', type: 'generic', name: 'LM393 濕度計（土壤）', short: '濕度計', at: 'R:I40',
      pins: ['AO', 'DO', 'GND', 'VCC'], label: '濕度計', pcbColor: '#1565c0', height: 1.35, knob: true,
      desc: '藍色比較板：AO、DO、GND、VCC。VCC 只接 3V3。DO 接 IO13。AO 不接。門檻用藍色可變電阻調。' }
  ],
  wires: [
    { id: 'o_gnd', label: 'OLED GND', func: 'gnd', from: 'L:I3', to: 'L:D40', pin: 'GND', modPin: 'GND' },
    { id: 'o_vdd', label: 'OLED VDD', func: 'pwr', from: 'R:D2', to: 'L:D41', pin: '3V3', modPin: 'VDD', note: '接 3V3，不要接 5V' },
    { id: 'o_sck', label: 'OLED SCK', func: 'sig', color: '#f9a825', from: 'L:I7', to: 'L:D42', pin: 'IO14', modPin: 'SCK' },
    { id: 'o_sda', label: 'OLED SDA', func: 'sig', color: '#27ae60', from: 'L:I6', to: 'L:D43', pin: 'IO15', modPin: 'SDA', note: 'SDA＝SPI MOSI' },
    { id: 'o_res', label: 'OLED RES', func: 'sig', color: '#78909c', from: 'L:I4', to: 'L:D44', pin: 'IO12', modPin: 'RES' },
    { id: 'o_dc', label: 'OLED DC', func: 'sig', color: '#8e44ad', from: 'L:I8', to: 'L:D45', pin: 'IO2', modPin: 'DC' },
    { id: 'o_cs', label: 'OLED CS', func: 'gnd', from: 'L:H3', to: 'L:D46', pin: 'GND', modPin: 'CS', note: 'CS 接 GND，一直選取' },
    { id: 's_vcc', label: '濕度計 VCC', func: 'pwr', from: 'R:E2', to: 'R:G43', pin: '3V3', modPin: 'VCC', note: '只接 3V3。接 5V 時 DO／AO 會出 5V，會傷 3.3V 腳' },
    { id: 's_gnd', label: '濕度計 GND', func: 'gnd', from: 'R:D5', to: 'R:G42', pin: 'GND', modPin: 'GND' },
    { id: 's_do', label: '濕度計 DO', func: 'sig', color: '#1e88e5', from: 'L:I5', to: 'R:G41', pin: 'IO13', modPin: 'DO', note: '數位門檻，INPUT' }
  ],
  steps: [
    { title: '拔電、放好 ESP32-CAM', text: '先拔掉 USB-TTL。鏡頭朝上：左排插左麵包板 J2–J9，右排插右麵包板 C2–C9。圖上上排左到右＝左排由上到下。', warn: '接線前先拔電。' },
    { title: '插上 OLED', modules: ['oled'], text: 'OLED 插左麵包板 E40–E46，左到右 GND、VDD、SCK、SDA、RES、DC、CS。先對絲印。' },
    { title: 'OLED GND', wires: ['o_gnd'], text: '從左 I3（左排第 2 腳 GND）接到左 D40。' },
    { title: 'OLED VDD＝3V3', wires: ['o_vdd'], text: '從右 D2（右排第 1 腳 3V3）接到左 D41。', warn: '只接 3V3。' },
    { title: 'OLED SCK＝IO14', wires: ['o_sck'], text: '從左 I7（IO14）接到左 D42。' },
    { title: 'OLED SDA＝IO15', wires: ['o_sda'], text: '從左 I6（IO15）接到左 D43。SDA 在這裡是 SPI MOSI。' },
    { title: 'OLED RES＝IO12', wires: ['o_res'], text: '從左 I4（IO12）接到左 D44。' },
    { title: 'OLED DC＝IO2', wires: ['o_dc'], text: '從左 I8（IO2）接到左 D45。' },
    { title: 'OLED CS＝GND', wires: ['o_cs'], text: '從左 H3（同一欄 GND）接到左 D46。CS 接 GND，螢幕一直選取。' },
    { title: '插上濕度計', modules: ['soil'], text: '濕度計插右麵包板 I40–I43，左到右 AO、DO、GND、VCC。不要把模組直接插上 ESP32-CAM 排針。', warn: '不要直接插上板子排針。' },
    { title: '濕度計 VCC＝3V3', wires: ['s_vcc'], text: '從右 E2（同一支 3V3）接到右 G43。', warn: '只接 3V3，不要接 5V。' },
    { title: '濕度計 GND', wires: ['s_gnd'], text: '從右 D5（右排 GND）接到右 G42。' },
    { title: '濕度計 DO＝IO13', wires: ['s_do'], text: '從左 I5（IO13）接到右 G41。程式用 INPUT 讀 DO。' },
    { title: '濕度計 AO 不接', text: 'AO 留空。ESP32-CAM 排針沒有 ADC1；ADC2 在 Wi‑Fi 開啟時不能用。' },
    { title: 'USB-TTL 供電與燒錄', text: '板子 5V 與 GND 接 USB-TTL。IO0、U0R、U0T 只給燒錄，不要接模組。插電前再對一次：模組電源都是 3V3。', warn: '模組不要接 5V。' }
  ],
  callouts: [
    { target: 'board', title: 'ESP32-CAM', text: '5V 由 USB-TTL 供電。IO0、U0R、U0T 留給燒錄。', dx: -70, dy: 100 },
    { target: 'camera', title: 'OV5640', text: '鏡頭。IO4 是閃光燈，這次空著。', dx: 40, dy: -120 },
    { target: 'module:oled', title: 'SPI OLED', text: 'SCK14・SDA15・RES12・DC2・CS＝GND。VDD 接 3V3。', dx: 60, dy: -50 },
    { target: 'module:soil', title: '濕度計', text: 'VCC→3V3、DO→IO13、AO 不接。', color: '#c2410c', dx: 40, dy: -50 }
  ],
  safety: [
    '接線、拔線前先拔掉 USB-TTL。',
    'OLED VDD 與濕度計 VCC 都接 3V3，不要接 5V 或 VCC。',
    '濕度計接 5V 時，DO／AO 會輸出 5V，會損壞 3.3V GPIO。',
    'IO0、U0R、U0T 留給燒錄。IO4 是閃光燈，空著。IO16 是 PSRAM，不要用。',
    '濕度計 AO 不接。'
  ],
  notes: [
    '這組腳位會用到 IO2、IO12–IO15，SD 卡不能用。',
    '不要把濕度計直接插上 ESP32-CAM 排針：那樣 DO 會接到 IO12（strap 腳），板子開不了機，而且模組會吃到 5V。',
    'IO12、IO15、IO2 是 strap 腳。這裡只當 OLED 輸入，開機時安全。'
  ],
  sources: '腳序：AI-Thinker ESP32-CAM 絲印。腳位對照：這次決定的接法。程式與腳位表：examples/esp32cam-soil/。',
  introHTML: (C) => `<div class="sh"><span class="big">${C.steps.length}</span><div><b>ESP32-CAM＋OLED＋濕度計</b><small>按「下一步」一條一條接</small></div></div><p>SPI OLED 與 LM393 濕度計都接 3V3。AO 不接。板子由 USB-TTL 供電。</p><details class="notes"><summary>注意事項</summary><ul><li>這組腳位會用到 IO2、IO12–IO15，SD 卡不能用。</li><li>不要把濕度計直接插上 ESP32-CAM 排針：那樣 DO 會接到 IO12（strap 腳），板子開不了機，而且模組會吃到 5V。</li><li>IO12、IO15、IO2 是 strap 腳。這裡只當 OLED 輸入，開機時安全。</li></ul></details><p><a href="examples/esp32cam-soil/" target="_blank" rel="noopener"><b>腳位表與程式 ›</b></a></p>`,
  code: `// AI-Thinker ESP32-CAM + 0.96" SPI OLED + LM393 濕度計
// 板子：esp32cam（AI Thinker ESP32-CAM）
// OLED：軟體 SPI  SCK=14 MOSI=15 DC=2 RST=12 CS=-1（CS 已接 GND）
// 濕度計：DO=IO13，INPUT。多數模組 DO=LOW 為濕，門檻用藍色可變電阻調。

#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

static const int OLED_MOSI = 15;
static const int OLED_SCK  = 14;
static const int OLED_DC   = 2;
static const int OLED_RST  = 12;
static const int OLED_CS   = -1;
static const int PIN_DO    = 13;

Adafruit_SSD1306 oled(128, 64, OLED_MOSI, OLED_SCK, OLED_DC, OLED_RST, OLED_CS);

// 24×24：濕、乾
static const uint8_t BMP_SHI[] PROGMEM = {
  0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x1C, 0x7F, 0xF8, 0x0E, 0x60, 0x38,
  0x06, 0x7F, 0xF8, 0x00, 0x7F, 0xF8, 0x00, 0x60, 0x18, 0x38, 0x7F, 0xF8,
  0x1C, 0x7F, 0xF0, 0x0C, 0x30, 0xC0, 0x00, 0x6C, 0xD8, 0x00, 0xFD, 0xF0,
  0x04, 0xF9, 0xE0, 0x06, 0x3C, 0x78, 0x0C, 0x6C, 0xF8, 0x0C, 0xFF, 0xFC,
  0x1C, 0xE7, 0x88, 0x18, 0x49, 0x90, 0x38, 0xED, 0x98, 0x38, 0xCC, 0xDC,
  0x10, 0xCC, 0xC8, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00
};
static const uint8_t BMP_GAN[] PROGMEM = {
  0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x03, 0x03, 0x00, 0x03, 0x03, 0x00,
  0x3F, 0xF3, 0x00, 0x3F, 0xF7, 0xFC, 0x03, 0x07, 0xFC, 0x1F, 0xEE, 0x00,
  0x1F, 0xEC, 0x00, 0x18, 0x7F, 0xF8, 0x18, 0x63, 0xF8, 0x1F, 0xE0, 0x30,
  0x18, 0x60, 0x60, 0x18, 0x60, 0xE0, 0x1F, 0xE1, 0xC0, 0x1F, 0xE1, 0x80,
  0x03, 0x03, 0x00, 0x3F, 0xF7, 0x00, 0x3F, 0xF6, 0x0C, 0x03, 0x0E, 0x0C,
  0x03, 0x07, 0xFC, 0x03, 0x03, 0xF0, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00
};

void setup() {
  Serial.begin(115200);
  pinMode(PIN_DO, INPUT);
  if (!oled.begin(SSD1306_SWITCHCAPVCC)) {
    Serial.println("OLED 失敗");
    for (;;) delay(1000);
  }
  oled.clearDisplay();
  oled.display();
}

void loop() {
  const bool wet = digitalRead(PIN_DO) == LOW;
  oled.clearDisplay();
  oled.setTextColor(SSD1306_WHITE);
  oled.setTextSize(1);
  oled.setCursor(0, 0);
  oled.print("DO IO13");
  oled.drawBitmap(52, 22, wet ? BMP_SHI : BMP_GAN, 24, 24, SSD1306_WHITE);
  oled.display();
  Serial.println(wet ? "濕" : "乾");
  delay(300);
}`,
  sim: {
    label: 'OLED 顯示濕／乾（示意）',
    run: async (api) => {
      const seq = ['乾', '乾', '濕', '濕', '乾'];
      api.log('ESP32-CAM 濕度計模擬…');
      api.pulse(['o_sck', 'o_sda', 'o_dc'], 3);
      api.log('[oled] SPI SCK=14 MOSI=15 DC=2 RST=12 CS=-1');
      await api.wait(700);
      for (let i = 0; i < seq.length && api.running; i++) {
        const t = seq[i];
        api.pulse(['s_do'], 2);
        api.pulse(['o_sck', 'o_sda'], 3);
        api.screen('oled', (c, w, h) => {
          c.fillStyle = '#05070a'; c.fillRect(0, 0, w, h);
          c.fillStyle = '#7fd4ff'; c.font = 'bold 42px sans-serif';
          c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText(t, w / 2, h / 2);
        });
        api.log('[do] IO13 → ' + t);
        await api.wait(1200);
      }
      api.log('模擬結束');
    }
  }
});
