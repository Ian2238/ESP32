// 蒙娜麗莎 v1.7.7 腳位測試（不是正式韌體，只給 Wokwi／對線用，未燒錄）
// 螢幕 ST7789 240x320（Wokwi 用 ILI9341 代替），VCC→5Vin、BL→3V3。
// B-01 LED 經 S8050：GPIO14 → 1kΩ → B（預定、待確認；v1.7.7 正式韌體 GPIO14 不使用）。
// Type-C 四線在這個模擬裡不驅動任何東西。
#include <SPI.h>
#include <Adafruit_ILI9341.h>

constexpr int TFT_SCK = 12, TFT_MOSI = 11, TFT_CS = 10;
constexpr int TFT_DC = 9, TFT_RST = 13;
constexpr int LED_B01_GPIO = 14;  // 待確認

Adafruit_ILI9341 tft(&SPI, TFT_DC, TFT_CS, TFT_RST);

void setup() {
  Serial.begin(115200);
  delay(200);
  Serial.println("v1.7.7 pin check: TFT 12/11/10/9/13, LED B-01 on GPIO14 (TBD)");
  SPI.begin(TFT_SCK, -1, TFT_MOSI, TFT_CS);
  tft.begin(4000000);  // 4 MHz
  tft.fillScreen(0x07FF);
  ledcAttach(LED_B01_GPIO, 5000, 10);
}

void loop() {
  ledcWrite(LED_B01_GPIO, 100);   // 低亮度
  delay(1000);
  ledcWrite(LED_B01_GPIO, 600);
  delay(1000);
}
