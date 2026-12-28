---
layout: post
title: "Building two Chrome extensions and publishing them to the Web Store (Dusk · Inkline)"
section: frontend
tags:
- chrome-extension
- typescript
- vite
- manifest-v3
---

This is my first post in a long while, since 2022. Over about three weeks from late November 2026, I built two Chrome extensions and published them to the Chrome Web Store.
I'll go through what they are, how I built them, and how to get an extension into the store, in that order.

| Extension | In one line | Store |
|---|---|---|
| **Dusk dark mode** | Turns any site into a dark theme that is easy on the eyes | [Install](https://chromewebstore.google.com/detail/hfhamkbkofcpfomefgehknhdmnbjoomm?hl=en) |
| **Inkline pen & highlighter** | Lets you mark up the web page you are viewing with a pen or highlighter | [Install](https://chromewebstore.google.com/detail/ggkfhhfjnmemkgjdhndbogcbfgennofb?hl=en) |

The source is on [GitHub](https://github.com/joelweon/chrome-extension).

---

## 1. What I built

### Dusk dark mode

![Dusk: the original page compared with the page after applying Dusk](/assets/img/chrome-extension/dusk-before-after.png)

It darkens sites that have no dark mode of their own.

- **On or off per site**: Click the toolbar icon and a settings panel appears at the top right of the page. `Ctrl+Shift+S` toggles the current site only. Dusk remembers which sites you turned on
- **Two modes**
  - Dynamic mode (default): analyzes the page's colors by role (background, text, border) and changes them to dark ones. Photos and videos are left alone
  - Filter mode: inverts the whole page. It is the escape hatch for sites where dynamic mode looks off
- **Per-site adjustments**: brightness, contrast, sepia and grayscale are saved for each site
- **Leaves dark sites as they are**: sites that already have a dark theme are detected and not touched. You can also have it follow the system dark mode
- **No white flash**: a dark background is laid down before the page is painted

![Dusk settings panel: site switch, dynamic/filter, brightness, contrast, sepia and grayscale](/assets/img/chrome-extension/dusk-panel.png)

### Inkline pen & highlighter

![Inkline: highlighter and underlines on a light page](/assets/img/chrome-extension/inkline-light.png)

Use it when you are reading and want to underline something important. It also works for pointing things out while sharing your screen.

- Open the toolbar with `Ctrl+Shift+X` or the toolbar icon, and press again to close it
- Eight tools: pen, highlighter, eraser, rectangle, circle, arrow, text and hand (move). Number keys switch tools and `Q`–`T` switch colors
- Hold `Shift` while drawing for straight lines, squares, perfect circles and 45° arrows. Press the selected tool once more to lock it in that state
- Sizes are in pt and remembered separately for the pen, highlighter, text and eraser
- **Area capture**: press the capture button and drag across the screen to copy that area to the clipboard, drawings included. The last 10 captures stay in the history
- When you scroll the page, your lines move with the text
- The highlighter blends with multiply on light pages and with a lightening blend on dark pages, so the text stays readable everywhere

![Inkline: a highlighter that stays visible on a dark page](/assets/img/chrome-extension/inkline-dark.png)

### What the two have in common

- **19 languages**: English, Korean, Japanese, Chinese (Simplified and Traditional), Spanish, German, French and more. The UI follows the browser language
- **No data collected**: settings stay inside the browser (`chrome.storage.local`). There are no analytics, ads or remote code
- **Free**: the only extra is a single Buy Me a Coffee button in the toolbar and settings panel

---

## 2. Development

### Stack

| Role | Choice |
|---|---|
| Language | TypeScript |
| Bundler | Vite |
| Extension platform | Chrome Manifest V3 (also works in Edge) |
| Repository layout | npm workspaces monorepo (`dusk/`, `inkline/`) |
| Testing | Vitest (unit) + Playwright (E2E with the extension actually loaded) |

The two extensions share a repository but do not import code from each other. Each has its own build output (`dist/`) and is uploaded to the store separately.

### Timeline

| Date | What I did |
|---|---|
| 11/24 | Researched dark mode extensions: analyzed how competitors work and what users complain about, and settled the design of the Dusk engine |
| 12/07 | First commit (Dusk and Inkline) |
| 12/09 | Prepared for Web Store release, localization (4 → 9 languages) |
| 12/10 | Submitted Inkline 1.0.0 (first release) |
| 12/11 | Dusk 0.1.0 live in the store |
| 12/14 | Dusk 1.0.0 (19 languages), Inkline 1.1.0 (hand tool, pt sizes) |
| 12/15 | Inkline 1.2.0 (area capture), Dusk 1.0.1 (donation link) |
| 12/16 | Inkline 1.2.1 (highlighter stays visible on bright images within dark pages) |

I split the work into issues. Each issue got its own branch; once the tests passed I merged it into main, bumped the version and submitted it to the store.
Over three weeks that added up to 57 issues and around 70 commits.

### Dusk: dark mode is harder than it looks

Before starting, I looked into how existing extensions such as Dark Reader work and what their users are unhappy about.
I took no code from them, only studied the approaches. There are broadly three ways to do dark mode.

| Approach | Pros | Cons |
|---|---|---|
| CSS filter inversion | Simple and works anywhere | Photos and maps turn into negatives and colors are distorted |
| Rewriting the CSS (dynamic) | Keeps the feel of the original colors and leaves photos alone | Hard to build, because you have to keep up with all of the page's CSS |
| Built into the browser | Fastest | Extensions cannot turn it on or adjust it |

Dusk uses **the dynamic approach by default, with the filter as a fallback**. The top user complaints were slowness, the white flash, changing sites that are already dark, and damaged images. So I designed it to tackle those four first.

- **OKLCH color space**: with HSL lightness, perceived brightness differs from color to color, so yellows and blues stick out. OKLCH is a color space that is even to the human eye, so the hue holds when you change the lightness. A red button becomes dark red, not teal
- **Conversion by role**: light backgrounds are flipped, dark text is made light, and borders are made slightly lighter than the background. Unit tests check for a text contrast of 4.5:1
- **The original is never touched**: rules with only the colors changed are added right after the page's `<style>`. To turn Dusk off, removing what was added restores the page
- **Preventing the flash**: reading settings is asynchronous, which is too late for the first paint. So the service worker registers a static dark CSS in advance with `registerContentScripts`, and it is removed once the engine is ready
- **Detecting dark sites**: it measures the actual background brightness at 7 points on the screen and treats the site as dark only when 70% or more are dark. If a light site were mistaken for a dark one, it would get no theme at all, so the check is deliberately conservative
- **Security**: the extension fetches cross-origin CSS on the page's behalf, and I blocked pages from using that channel to read internal network addresses

### Inkline: as few permissions as possible

For site access, Inkline uses **only `activeTab`** (its other permissions are `scripting` and `storage`). It does not sit on every site; it enters a tab only at the moment you press the icon or shortcut there.
That means no "Read and change all your data on all websites" warning at install time, and a quicker review.

- It does not modify the page's DOM, only appends its own element at the end of `<html>`. It draws inside a closed shadow root, so neither the page nor other extensions can change the line colors
- Lines are drawn as SVG. It finds the scrolling area and attaches the lines to it, so they follow the text when you scroll
- The highlighter picks its blend mode (multiply or lighten) by a majority vote on the brightness of the background the stroke passed over

### Problems I hit with Manifest V3

| Problem | Solution |
|---|---|
| The service worker shuts down after 30 seconds idle and global variables are lost | Keep state in `chrome.storage` and register listeners directly at the top level |
| Reloading the extension leaves the old content script behind in a broken state | The new script sends an event telling the old one to step aside |
| Right after installation, tabs that are already open have no content script | Inject it with `executeScript` in `onInstalled` |
| Chrome refuses to load the extension if a content script contains characters such as U+FFFF | The build script checks for them and fails |
| Recent Chromium ignores the `--load-extension` option (E2E) | Load it through the DevTools Protocol with `Extensions.loadUnpacked` |

### Testing

- Unit tests (Vitest): the parts pulled out as pure functions, such as color conversion, line smoothing and shape detection
- E2E (Playwright): loads the built `dist/` into a real Chromium, opens test pages and judges the result. Shortcuts do not work in headless mode, so a click on the toolbar icon is simulated through the DevTools Protocol
- Localization: a test checks that the keys in `messages.json` match across all 19 languages

---

## 3. Publishing

### 1) Try it locally first

Before uploading to the store, load the built folder straight into Chrome.

```bash
npm install
npm run build -w inkline     # creates inkline/dist
```

1. Open `chrome://extensions`
2. Turn on **Developer mode** at the top right
3. Click **Load unpacked** and choose the `dist` folder that contains `manifest.json`
4. After changing the code and rebuilding, just click the reload button (↻) on the extension card

### 2) Create a developer account (once)

1. Sign in to the [Chrome Web Store developer dashboard](https://chrome.google.com/webstore/devconsole) with a Google account
2. Pay the **$5** registration fee. You only pay it once
3. Verify a contact email. It is shown publicly on the store page, so use an address you don't mind making public
4. Choose whether you are a trader. For a free extension that takes no money, that is **non-trader**

### 3) Build the zip to upload

You upload the `dist/` folder to the store as a zip. I wrote a script that does everything from checks to the zip in one go.

```bash
npm run release -- inkline patch   # if type check, unit tests, build and E2E pass, bumps the version and zips
# → release/inkline-1.2.1.zip
```

- `version` in `manifest.json` must be higher than the version already uploaded. The store does not accept the same or a lower number
- Keep UI text in `_locales/<language>/messages.json` and refer to it in the manifest as `__MSG_extName__`. The name and summary in the store then appear in each language automatically

### 4) Fill in the store listing

In the dashboard: **New item** → upload the zip → fill in each tab.

| Field | What I entered |
|---|---|
| Detailed description | What it does. Switch languages and enter one for each |
| Category | Accessibility for Dusk, Tools for Inkline |
| Icon | 128×128 PNG |
| Screenshots | 1280×800, up to 5 per language |
| Small promo tile | 440×280 (optional) |

With 19 languages × 2 screenshots, taking them by hand was out of the question. So I made a script (`npm run store-assets`) that opens a demo page in each language and captures it with Playwright.
Japanese, Chinese and Thai text shows up as boxes if the fonts are missing, so you need to have the Noto Sans fonts installed.

### 5) The privacy tab

This is what the review looks at most, and where most rejections come from.

- **Single purpose**: what the extension does, in one sentence. For example: "Mark up the web page you are viewing with a pen or highlighter, and copy a selected area as an image together with those marks"
- **Permission justification**: explain why each permission in the manifest is needed. Inkline has `activeTab`, `scripting` and `storage`; Dusk adds access to all sites (`<all_urls>`) on top of these
- **Remote code**: whether any code is fetched from outside and executed. "No" for both
- **Data usage**: if you collect no data, say so, and tick all three compliance boxes
- **Privacy policy URL**: it has to be a public address. I used the URL of a markdown file in the GitHub repository

This tab takes only one language, so I wrote it in English to make it easy for reviewers to read.

### 6) Submission and review

- In the **Distribution** tab, set visibility to **Public** and regions to all regions, then click **Submit for review**
- Inkline 1.1.0 was published in the store the day after I submitted it. Extensions with access to all sites (`<all_urls>`) may take longer to review
- If it is rejected, you get the reason by email. Check again that your permission justifications match what the extension really does

### 7) Updates

- Upload a zip with a higher version in the **Package** tab and submit again. Once it passes, everyone who has it installed is updated automatically
- If you add permissions, Chrome disables the extension after the update and asks the user to approve it again. So I tried hard to keep the permissions unchanged even when adding features
- When you change a feature, the store description, screenshots and privacy policy have to change with it. If the description and the behavior differ, it gets rejected
- **Analytics** in the dashboard shows weekly users, installs and uninstalls

---

## Wrapping up

**Publishing** took more work than building. There were descriptions in 19 languages, screenshots for each language, a justification for every permission, and a privacy policy to take care of.
Because I had scripted the repetitive parts from the start, I was able to ship a new version almost every day from December 14.

If you try them and something bothers you, I'd be glad to hear about it in a store review or on [GitHub](https://github.com/joelweon/chrome-extension).

- [Install Dusk dark mode](https://chromewebstore.google.com/detail/hfhamkbkofcpfomefgehknhdmnbjoomm?hl=en)
- [Install Inkline pen & highlighter](https://chromewebstore.google.com/detail/ggkfhhfjnmemkgjdhndbogcbfgennofb?hl=en)
