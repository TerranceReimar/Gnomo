# Gnomo

A browser extension that hides YouTube Shorts shelves from your feed.

## Installation

### Chrome

1. Go to `chrome://extensions`
2. Enable **Developer mode** (toggle in the top right)
3. Click **Load unpacked**
4. Select the `gnomo` folder

### Brave

1. Go to `brave://extensions`
2. Enable **Developer mode** (toggle in the top right)
3. Click **Load unpacked**
4. Select the `gnomo` folder

### Firefox

Firefox requires Manifest V2 extensions to be temporarily loaded or submitted to AMO.

**Temporary install (resets on browser restart):**

1. Go to `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on...**
3. Select any file inside the `gnomo` folder (e.g. `manifest.json`)

**Persistent install:**

Sign and distribute the extension via [Firefox Add-on Developer Hub](https://addons.mozilla.org/developers/), or use Firefox Developer Edition / Nightly which allow unsigned extensions via `about:config` → set `xpinstall.signatures.required` to `false`.
