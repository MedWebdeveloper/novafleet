# NovaFleet — Smart Vehicle Locator

A responsive fleet-management web application for the GALYNOVA portfolio, inspired by a vehicle locator project from a web and mobile application development program.

## Features

- Fleet overview with status and utilization summaries
- Interactive street map of London, Ontario, with selectable vehicle markers, zoom and panning
- Vehicle search, status filters and detail views
- Simulated refresh and trip history
- Vehicle management and CSV export
- Browser-local demo persistence and reset
- Responsive desktop and mobile navigation

## Tech stack

React, Vite, JavaScript (ES modules), CSS, OpenStreetMap map tiles and browser localStorage.

## Getting started

Use a current Node.js release compatible with Vite 8 (Node.js 22.12+ or 24+).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a static build:

```bash
npm run build
```

Deploy the generated `dist/` folder to static web hosting.

Run the included data and filtering tests with:

```bash
npm test
```

## Project structure

```text
src/
  main.jsx       Application views and state
  FleetMap.jsx   Interactive map and vehicle markers
  data.js        Simulated fleet data and helpers
  icons.jsx      UI icons
  style.css     Responsive visual system
```

## Demo scope

All vehicles, drivers, positions, metrics and trips are fictitious. The application does not collect real GPS data, use a backend, or provide live fleet monitoring. The map uses OpenStreetMap tiles when available and includes a schematic fallback. It is not intended for navigation.

## Portfolio

GALYNOVA — [galynova.com](https://galynova.com)

Created as a reconstructed portfolio demonstration rather than a recovery of the original Android project.
