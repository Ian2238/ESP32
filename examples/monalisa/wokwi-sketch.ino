// 蒙娜麗莎 v1.7.8 腳位測試（不是正式韌體，只給 Wokwi／對線用，未燒錄）
// 螢幕 ST7789 240x320（Wokwi 用 ILI9341 代替），VCC→5Vin、BL→3V3。
// HW-478 共陰：R＝GPIO17、G＝GPIO16、B＝GPIO15，各串 220Ω，COM 接 GND。
// 共陰：腳位 HIGH 才亮。Type-C 四線在這個模擬裡不驅動任何東西。
#include <SPI.h>
#include <Adafruit_ILI9341.h>

constexpr int TFT_SCK = 12, TFT_MOSI = 11, TFT_CS = 10;
constexpr int TFT_DC = 9, TFT_RST = 13;
constexpr int LED_R = 17, LED_G = 16, LED_B = 15;

Adafruit_ILI9341 tft(&SPI, TFT_DC, TFT_CS, TFT_RST);

void setup() {
  Serial.begin(115200);
  delay(200);
  Serial.println("v1.7.8 pin check: TFT 12/11/10/9/13, RGB R17 G16 B15, 220 ohm each");
  SPI.begin(TFT_SCK, -1, TFT_MOSI, TFT_CS);
  tft.begin(4000000);  // 4 MHz
  tft.fillScreen(0x07FF);
  ledcAttach(LED_R, 5000, 8);
  ledcAttach(LED_G, 5000, 8);
  ledcAttach(LED_B, 5000, 8);
}

void loop() {
  const uint8_t seq[][3] = {{180, 0, 0}, {0, 180, 0}, {0, 0, 180}, {180, 90, 20}};
  for (uint8_t i = 0; i < 4; i++) {
    ledcWrite(LED_R, seq[i][0]);
    ledcWrite(LED_G, seq[i][1]);
    ledcWrite(LED_B, seq[i][2]);
    delay(700);
  }
}
