# GlassPlay
# GlassPlay

**Modern Windows frontend / launcher for retro games**

GlassPlay automatically detects your games across all drives, downloads and configures missing emulators, fetches cover art, and provides a clean controller-friendly interface with intelligent graphics presets.

## Supported Systems

| System                    | Emulator       |
|---------------------------|----------------|
| PlayStation               | DuckStation    |
| PlayStation 2             | PCSX2          |
| PlayStation 3             | RPCS3          |
| Xbox                      | xemu           |
| Xbox 360                  | Xenia Canary   |
| Nintendo DS               | melonDS        |
| Nintendo 3DS              | Azahar         |
| Wii / GameCube            | Dolphin        |
| Wii U                     | Cemu           |
| PSP                       | PPSSPP         |
| Nintendo Switch           | Eden           |
| Master System / Mega Drive| ares           |

## Features

- Multi-drive automatic game detection (folder name + content signature)
- Automatic download and setup of missing emulators
- Cover art from libretro + priority for local images
- “Box coming out” hover effect
- Favorites, play history, playtime, Resume button
- Full keyboard + XInput controller support (up to 4 players)
- Hardware analysis → smart graphics presets (Auto / Performance / Balanced / Quality / Ultra)
- Borderless Windows window
- Multilingual: English, French, Spanish, German, Italian, Portuguese

## Quick Start

1. Double-click `Lancer GlassPlay.bat`  
   (Python 3.10+ required — dependencies install automatically)

2. To build a standalone executable:  
   Double-click `Construire EXE.bat` → `dist\GlassPlay\GlassPlay.exe`

## Project Structure

- `main.py` — User interface (PySide6)
- `core.py` — Core logic (scanning, emulators, covers, graphics)
- `widgets.py` — Custom UI components
- `lang.py` — Translations

## Important Notes

- BIOS, firmwares and keys are **never** downloaded (especially for Switch and 3DS).
- Place your dumps in folders named `ps2`, `wii`, `xbox 360`, etc.
- User data is stored in `%APPDATA%\GlassPlay`.

## License

To be defined.
