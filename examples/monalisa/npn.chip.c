/* Digital low-side NPN switch for Wokwi (not an analog BJT model).
   When B is HIGH, C is pulled LOW (assumes E tied to GND).
   When B is LOW, C is high-impedance. Enough for LED PWM dimming demo. */
#include "wokwi-api.h"
#include <stdio.h>
#include <stdlib.h>

typedef struct {
  pin_t c;
  pin_t b;
  pin_t e;
  timer_t timer;
} chip_state_t;

static void on_timer(void *data) {
  chip_state_t *chip = (chip_state_t *)data;
  uint32_t base = pin_read(chip->b);
  if (base) {
    pin_mode(chip->c, OUTPUT);
    pin_write(chip->c, LOW);
  } else {
    pin_mode(chip->c, INPUT);
  }
}

void chip_init(void) {
  chip_state_t *chip = malloc(sizeof(chip_state_t));
  chip->c = pin_init("C", INPUT);
  chip->b = pin_init("B", INPUT);
  chip->e = pin_init("E", INPUT);
  const timer_config_t cfg = { .callback = on_timer, .user_data = chip };
  chip->timer = timer_init(&cfg);
  timer_start(chip->timer, 50, true); /* 50 us poll — tracks PWM edges roughly */
}
