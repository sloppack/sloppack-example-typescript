# Demo · Lunar Tide

[![Download on sloppack](https://sloppack.github.io/badge.svg)](https://sloppack.github.io/apps/sloppack/sloppack-example-typescript/)

A topographic field of waves. A small interactive typescript example in the [sloppack](https://sloppack.github.io/) art series.

[Open the artwork](https://sloppack.github.io/sloppack-example-typescript/) · Move **Tide** and save a standalone SVG print.

![Lunar Tide preview](preview.png)

## Build locally

Use Node.js 24 and npm to build, then serve the output with Python or any static web server.

```sh
npm ci && npm run build
python3 -m http.server --directory dist 8080
```

Open http://localhost:8080/. The browser renders the SVG locally. No server or database is required after the build.

The Pages workflow deploys the static build on pushes to main. This is a web example. To package it for Linux, follow the [publisher guide](https://sloppack.github.io/AGENTS.md).

## Local smoke test

Install the test dependency and Chromium once, then run the same build and browser check used for this example:

```sh
python3 -m pip install -r requirements-test.txt
python3 -m playwright install chromium
make test
```

The SVG export is saved directly to your Downloads folder in the desktop Flatpak.
