// 蒙娜麗莎 v1.7.1-lowpwr 腳位測試（不是正式韌體，只給 Wokwi／對線用）
// TFT VCC／BLK 直接接 3V3；無舵機；DHT11 預定 GPIO7（尚未接）。
#include <SPI.h>
#include <Adafruit_ILI9341.h>
#include <DHT.h>

constexpr int TFT_SCK = 12, TFT_MOSI = 11, TFT_CS = 10;
constexpr int TFT_DC = 9, TFT_RST = 13;
constexpr int LED_R_GPIO = 17, LED_G_GPIO = 16, LED_B_GPIO = 15;
constexpr int DHT_GPIO = 7;

Adafruit_ILI9341 tft(&SPI, TFT_DC, TFT_CS, TFT_RST);
DHT dht(DHT_GPIO, DHT22);  // Wokwi 沒有 DHT11，模擬器用 DHT22

void setColor(uint8_t r, uint8_t g, uint8_t b) {
  ledcWrite(LED_R_GPIO, r * 4);
  ledcWrite(LED_G_GPIO, g * 4);
  ledcWrite(LED_B_GPIO, b * 4);
}

void setup() {
  Serial.begin(115200);
  delay(200);
  Serial.println("v1.7.1-lowpwr pin check: TFT BLK=3V3, no servo, DHT planned");
  SPI.begin(TFT_SCK, -1, TFT_MOSI, TFT_CS);
  tft.begin(40000000);
  tft.fillScreen(0x07FF);
  ledcAttach(LED_R_GPIO, 5000, 10);
  ledcAttach(LED_G_GPIO, 5000, 10);
  ledcAttach(LED_B_GPIO, 5000, 10);
  dht.begin();
}

void loop() {
  setColor(0, 220, 255);
  Serial.println("[led] cyan");
  delay(1000);
  setColor(255, 200, 0);
  Serial.println("[led] yellow");
  delay(1000);
  float t = dht.readTemperature();
  if (isnan(t)) Serial.println("[dht] -- (planned / not connected on real board)");
  else Serial.printf("[dht] sim T=%.1f\n", t);
}
