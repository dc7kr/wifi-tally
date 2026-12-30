# vTally Light

This is the firmware for the Tally Light. It is a [PlatformIO](https://platformio.org) project
using the Arduino framework and runs on ESP8266 (NodeMCU v3, Wemos D1 mini) and ESP32.

[Full documentation at wifi-tally.github.io](https://wifi-tally.github.io/)

## Build & flash

```sh
cp data/tally-settings.ini.example data/tally-settings.ini   # then edit it

pio run -e nodemcuv3 -t upload      # or: -e d1_mini, -e esp32dev
pio run -e nodemcuv3 -t uploadfs    # uploads the settings file (LittleFS)
pio device monitor
```

## Pin usage

Pins are defined in `src/Board.h`. NodeMCU v3 and Wemos D1 mini use the same ones.

| function | ESP8266 label | ESP8266 GPIO | ESP32 GPIO |
| --- | --- | --- | --- |
| operator light, red | `D2` | 4 | 17 |
| operator light, green | `D1` | 5 | 16 |
| operator light, blue | `D3` | 0 | 18 |
| stage light, red | `D6` | 12 | 21 |
| stage light, green | `D5` | 14 | 19 |
| stage light, blue | `D7` | 13 | 22 |
| WS2812 data | `D8` | 15 | 4 |
| onboard LED (`LED_BUILTIN`) | `D4` | 2 (active low) | board specific, 2 on `esp32dev` |

On the ESP8266, `D3`, `D4` and `D8` select the boot mode: `D3` and `D4` have to be high and `D8` low
while the board starts. Do not wire anything to them that pulls them the other way.

## Tests

Parsing, protocol, log buffer and LED math live in `lib/tally_core` without any Arduino
dependency and are tested on the host:

```sh
pio test -e native
```

## Layout

- `lib/tally_core/` – platform independent logic (settings, hub protocol, log buffer, LED math)
- `src/` – hardware glue: `Leds` (PWM + WS2812), `WifiManager`, `TallyLink` (UDP), `Log`
- `src/Board.h` – pin assignments per chip family (the ESP8266 LED strip pins match the previous NodeMCU wiring)

## Adding another board

Copy an `[env:...]` section in `platformio.ini` and change `board`. If it is neither ESP8266 nor ESP32,
add pins to `src/Board.h`.
