# Al Fursan Cafe POS

Fully offline desktop Point of Sale (POS) system for restaurant billing and order history.

## Features

- Fast category-based order entry
- Touch-friendly cart controls
- Automatic invoice generation
- SQLite local persistence
- Thermal receipt printing via ESC/POS
- Windows silent print fallback
- Order history with date filters
- Daily sales and most sold items summary
- Quick item search
- Keyboard shortcuts for fast billing

## Stack

- Electron
- HTML/CSS/JavaScript
- Node.js
- SQLite (`better-sqlite3`)
- Thermal printing (`node-thermal-printer`)

## Run

Recommended environment:

- Node.js 20.x or 22.x LTS
- npm 10+
- Windows: Visual Studio Build Tools with C++ workload (required if prebuilt native binaries are unavailable)

1. Install dependencies:

```bash
npm install
```

2. Start app:

```bash
npm start
```

## Build Windows Installer

```bash
npm run dist
```

Installer will be generated in `dist/`.

## Optional Printer Settings

Set environment variables if needed:

- `POS_PRINTER_INTERFACE` (examples: `tcp://192.168.1.90`, `printer:EPSON TM-T82`)
- `POS_PRINTER_NAME` (Windows printer device name)

If ESC/POS printing fails, app automatically uses Windows silent print.

## Native Module Note

This project uses `better-sqlite3` which is a native module. If install fails on Windows with `node-gyp` errors:

1. Install Visual Studio Build Tools with "Desktop development with C++"
2. Use Node.js 20.x or 22.x LTS
3. Run:

```bash
npm install
npm run rebuild
```
