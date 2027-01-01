#pragma once
#include <stdint.h>

#include "Settings.h"

namespace Leds {
void begin(const tally::Settings &settings);
/// shows green and red on the stage and then the operator light. Blocks for about a second.
void selfTest();
/// call from loop(): advances flash patterns
void loop();

void initial();
void waitForWifiConnection();
void waitForWifiIp();
void waitForServerConnection();
void invalidSettingsFile();

void showStatic(uint8_t opR, uint8_t opG, uint8_t opB, uint8_t stR, uint8_t stG, uint8_t stB);
void showFlash(uint8_t opR, uint8_t opG, uint8_t opB, uint8_t stR, uint8_t stG, uint8_t stB,
               const bool *pattern, uint8_t patternLength, uint16_t stepDuration);
/// test mode: flashes both lights between the given colors and off
void showTest(uint8_t opR, uint8_t opG, uint8_t opB, uint8_t stR, uint8_t stG, uint8_t stB);
}  // namespace Leds
