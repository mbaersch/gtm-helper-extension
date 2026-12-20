# GTM & CMP Helper - Chrome Extension

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Install-blue?logo=google-chrome&logoColor=white)](https://chromewebstore.google.com/detail/gtm-helper/kbnbkogeeackdjiibllebnpdccbmepil)
[![Version](https://img.shields.io/badge/version-3.10-blue.svg)](#)

GTM & CMP Helper is a Chrome Extension for resetting Consent Management Platform (CMP) data, injecting Google Tag Manager containers, and managing data during development and debugging.

---

## Installation

### Primary Method (Recommended)
**[Install via Chrome Web Store](https://chromewebstore.google.com/detail/gtm-helper/kbnbkogeeackdjiibllebnpdccbmepil)**

### For Developers
To load the extension manually from this repository:
1. Download or clone this repository.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **"Developer mode"**.
4. Click **"Load unpacked"** and select the project folder.

---

## Features

### 1. GTM Container Injection
Injects GTM container code into the current page.
- **Advanced Parameters:** Supports `gtm_auth` and `gtm_preview` environment tokens.
- **GA4 Debugging:** Allows using GA4 DebugView by providing preview tokens without the official Tag Assistant.
- **Positioning:** Options for injection in `<head>` or `<body>`.

### 2. CMP Detection & Reset
Identifies the active Consent Management Platform on a website.
- **Specific Reset:** Clears cookies and storage keys for the identified CMP.
- **Global Reset:** Option to clear all known consent-related data (supports 130+ CMPs).

### 3. Google Tag & Container Detection
Automatically detects Google tags loaded on the current page — always on, no configuration, no extra permissions.
- **What:** GTM containers and gtag.js tags (GA4, Google Ads, etc.), identified via `window.google_tag_manager` and resource timings.
- **How:** Classifies where the loader comes from, relative to the page — `Standard` (googletagmanager.com), `Same-Origin` (a path on the same host, e.g. Google Tag Gateway; the path is shown), `Same-Site` (a subdomain of the site, e.g. server-side GTM), or `Cross-Site` (a foreign domain). A `base64` tunnel or `custom path` is named in addition. Obfuscated loaders are resolved through the URL Google itself records for the container.
- **Destinations:** containers that send to GA4, Google Ads, or Floodlight directly — instead of loading a separate Google tag — list those destinations indented below their container ID. They show what the container is configured for, not whether a request was sent.
- **Where:** Container count on the toolbar badge, a "Detected Google tags & containers" popup section (ID · origin, e.g. `GTM-XXXX · Same-Site (sst.example.com)`), and a console log per new detection.

### 4. GTM Interface Comfort
Display and usability helpers on `tagmanager.google.com` — no extra permissions, no access to container data.
- **Pinned navigation:** the section navigation stays visible while scrolling long lists instead of scrolling out of view.
- **Pinnable search bar:** a toggle in the title bar of the tag, trigger, and variable lists keeps title, search, and buttons at the top while scrolling (default: off).
- **Sorting for parameter tables:** lookup tables, event parameters, and comparable key/value lists can be sorted alphabetically in both directions — by input or output column, custom templates included. The control only appears on tables that can be sorted without data loss.
- **Hide built-in variables:** a switch permanently collapses the rarely needed list so the user-defined variables are reachable without scrolling.
- **Submit dialog warning:** colors the submit button orange whenever the selected action only creates a version instead of publishing.
- **Edit variables straight from input fields:** when a field of a tag or trigger contains a reference such as `{{My Variable}}`, a chip appears below it for each variable. Clicking it opens the variable's definition right on top — closing it returns you to the tag, with no section switch and no detour through the variable picker. Combined references in one field are handled as well.
- **Search by keyboard shortcut:** `Alt+S` jumps to the workspace search, puts the cursor in it, and selects any term already there — even when scrolling has long pushed the field out of view. While a dialog is open the key stays inert and belongs to the browser again. The shortcut can be chosen freely in the popup.
- **Section switching by keyboard:** `Alt+1`, `Alt+2`, and `Alt+3` open tags, triggers, and variables without reaching for the mouse. Each of the three shortcuts can be set individually in the popup.
- **Copy the container ID:** a copy icon next to the container ID in the GTM header puts the bare `GTM-…` ID on the clipboard.
- **Settings expanded:** groups that only show their first few options behind "Show more" — such as the tag settings under the new Settings tab — open on their own. A group you collapse yourself stays collapsed. Comes with the pinned navigation.
- **Individually switchable:** the "Enhance the GTM interface" card in the popup turns each of these features off on its own, plus a master switch for all of them. Off means gone: the controls in the interface disappear as well, so nothing collides with other GTM extensions. Everything is on by default. The card is operable while a `tagmanager.google.com` tab is active — that is where the settings live, and without a new permission there is no way in from outside.

The toggles remember their state; their labels follow the language of the GTM interface.

### 5. User Interface
- **Theme:** Dark mode by default with an optional light mode toggle.
- **Language:** Available in English and German.
- **Architecture:** Built with CSS Grid and modern extension standards (Manifest V3).

---

## Usage

1. **GTM Injection:** Enter the container code in the text area, flip the switch, and click **Save & Reload**.
2. **Advanced Settings:** Open the accordion to enter environment-specific tokens.
3. **Consent Reset:** Use the **reset this one only** link in the detection box (clears just the detected CMP) or the **Clear Consent** button in the footer (clears every known one).

---

## Changelog

> Available on the Chrome Web Store since 2019; this changelog covers the 3.x refactor onwards.

### 3.10
- **New — copy the container ID from the GTM interface:** the ID of the open container sits in the GTM header, but selecting it out of there is fiddly — and the detection list in the popup shows what is loaded on a site, not the container being edited. A copy icon next to the ID now puts it on the clipboard with one click and confirms with a brief checkmark. It survives GTM rebuilding its header on every section change. Can be switched off in the "Enhance the GTM interface" card.
- **New — "Show more" opens on its own:** the new Settings tab (tag settings and more) shows only the first few options of each group, like the Google tag in GA4 or Google Ads, and hides the rest behind "Show more". These groups now open automatically. If you collapse one yourself, it stays collapsed until you leave the section. No switch of its own: it comes with "Keep the section navigation visible while scrolling".
- **Change — current GTM snippet:** Google has changed the GTM installation code: instead of the familiar inline loader there are now two tags, an `<script async src="…/gtm.js?id=…">` and a short inline part with `gtag('js', new Date())`. A bare container ID entered in the popup now expands to exactly this snippet. Code pasted in the new form used to end in a syntax error, because only the first pair of script tags was removed and the rest was run as one inline script. Each tag is now rebuilt on its own — the external one with its `src`, the inline one with its code. Environment parameters (`gtm_auth`, `gtm_preview`) are attached to the `src` URL as well. Old snippets and saved settings keep working unchanged. No new permissions.

### 3.9.1
- **Change — where a loader comes from:** the detection list used to say "first-party (sGTM)" for every loader outside googletagmanager.com — including ones served from a completely different domain, where that was simply wrong. And for loaders whose URL does not give itself away (Stape's custom loader now obfuscates its parameter), only "First-Party" without a host was left. Each entry now states the origin relative to the page, with the one detail that matters: `Standard (www.googletagmanager.com)`, `Same-Origin (/metrics/)` for a path on the same host such as Google Tag Gateway, `Same-Site (sst.example.com)` for a subdomain, `Cross-Site (…)` for a foreign domain. A base64 tunnel or custom path is appended. The host comes from the loaded URL that Google records for each container, so obfuscated loaders are covered without decoding them. The console log uses the same labels. No new permissions.
- **Fix — no duplicate Google tag for tunneled hits:** Stape can tunnel GA4 hits base64-encoded. The measurement ID read from them used to appear as a "Google tag" of its own next to the container, although it is only one of its destinations. Such IDs now appear only where they belong: indented below the container.
- **New — current Usercentrics versions:** newer Usercentrics banners store their consent as `ucData`/`ucString` in the page's localStorage and additionally as `ucData_<ID>` in the storage of an embedded frame from `web.cmp.usercentrics.eu`. Such sites were neither detected nor reset so far. Both work now, including the entry in the frame — without new permissions.
- **Fix — "reset only this CMP" now resets completely:** the reset for the detected CMP only knew cookies and storage entries with fixed names. For CMPs with a site or account ID in the cookie name it left remnants behind or deleted nothing at all — with Real Cookie Banner and Consentmanager.net the banner therefore did not come back. It now takes the same path as the general reset. Concord, iubenda, MyAgilePrivacy, MND Cookie Notice, and BigID/illow are also detected as CMPs and can be reset individually.

### 3.9
- **New — destinations below the container:** GTM containers can now send to GA4, Google Ads, and Floodlight directly as destinations, without a Google tag of their own. No separate `gtag.js` is loaded any more — the container is the Google tag. The popup so far only showed the GTM ID, which was correct but only half the story. The destinations configured in the container now appear indented below its ID, each with a copy icon and its type (GA4, Google Ads, Floodlight). They are known as soon as the container has loaded, regardless of consent and of whether a tag has fired — the tooltip says so. The same applies to classic Google tags: a `GT-` tag now shows the Google Ads ID it sends to, which did not appear anywhere before. No new permissions.

### 3.8
- **New — tags, triggers, and variables by keyboard shortcut:** switching between the three lists is the most common move through the interface, and every time it costs a reach for the mouse. `Alt+1`, `Alt+2`, and `Alt+3` do it from the keyboard. The menu entry itself is clicked, so GTM takes its own route and carries the selection in the menu along — jumping via the address bar would leave it behind. The overview is deliberately left out. While the menu is covered or a dialog is open, the keys stay inert and belong to the browser again. Can be switched off in the "Enhance the GTM interface" card; the menu entries name their shortcut in the tooltip.
- **New — all four shortcuts can be chosen freely:** if `Alt+S` or `Alt+1` to `Alt+3` are already taken — by another extension or by the operating system — you can now change them in the popup: click the field below the matching switch, press the combination, done. Each shortcut stands on its own, so `Ctrl+Ü` for tags and `Alt+Ü` for variables are possible. At least `Alt`, `Ctrl`, or `Cmd` has to be part of it: without one of those modifiers the shortcut would fire while typing into a GTM field. A click on ↺ restores the default. The combination is shown the way the key is labelled — umlauts included, and on macOS, where `Alt+S` arrives as `ß`.
- **New — detected IDs can be copied:** taking a detected container or tag ID elsewhere used to mean selecting it out of the line — between method and host, and across a line break. The "Detected Google tags & containers" list now carries a copy icon in place of the bullet: one click puts the bare ID on the clipboard, without method and host, and the icon confirms it with a brief checkmark.

### 3.7
- **New — workspace search on `Alt+S`:** The search sits at the very top of the header and has long scrolled out of view while you work through long lists. `Alt+S` brings it back: the page jumps to the top, the cursor lands in the field, and any term already there is selected, so the next keystroke replaces it. The combination is unassigned in Chrome, Edge, and Firefox and works regardless of keyboard layout — including macOS, where `Alt+S` arrives as `ß`. While a dialog is open the key stays inert and belongs to the browser again: focus must not jump into a covered field. Can be switched off in the "Enhance the GTM interface" card; the search field itself names the shortcut in its tooltip.
- **New — pending changes stand out in the overview:** Since the GTM interface was redesigned, the overview page only signals pending work through three small counters on the right-hand side. If at least one of them is not zero, the entire "Pending changes" header is now tinted — in the same colours as the hint in the submit dialog, so both warnings read as the same signal. Detection is based on the numbers, not on their labels: it therefore works regardless of the interface language and in server containers alike. Can be switched off in the "Enhance the GTM interface" card.
- **New — List sorting is remembered:** GTM resets the tag, trigger, and variable lists to name-ascending on every section change. Sort by "Last Edited" or "Type" to find something, and after the next switch you start over. The sort order you chose last is now stored per list and restored when you return — after a reload as well. To get back to the default, simply sort there. Because columns are identified by their internal names rather than their labels, the remembered order also carries across container types — web to server — and is independent of the interface language.
- **New — List search terms are remembered (off by default):** the filter field of the tag, trigger, and variable lists is cleared on every section change. Filter the tag list for something, jump to a trigger, come back — and you type it again. The term now survives for as long as the tab stays open, reloads included. A new tab starts empty, and closing the tab discards it. A restored term sits visibly in the expanded field and is highlighted, so a shortened list does not look like a fault; the highlight goes away as soon as you type yourself. Because the feature hides rows, it is the only one that ships **off** and has to be switched on in the "Enhance the GTM interface" card. So it does not go unnoticed, the filter field carries a hint about it — but only while nobody has touched the switch. Turn the feature off and the hint goes with it.
- **New — every element we add says where it comes from:** the pin, the variables switch, the sort buttons, "+ Add row below" and the variable chips carry a second tooltip line, "Added by GTM & CMP Helper". With several GTM extensions installed, you can tell which control belongs to whom. The line is not announced by screen readers — it lives in the tooltip only, not in the accessible label.
- **New — Insert a row below in parameter tables:** GTM only extends parameter tables at the end. Where the order matters — such as in RegEx tables, where the first match wins — a free row had to be made by hand: append at the bottom, then copy every value from the target position downwards, one by one. Now, with the cursor in the first column of a row that has further rows below it, "+ Add row below" appears and does the job in one click. The row you are working in stays untouched; a misclick costs one click on GTM's remove icon. Nothing appears in the last row — the native button already covers that.
- **Fix:** the metadata tables in tags never had sort buttons. They use a different text field from the other parameter tables and therefore fell out of the check that keeps tables with dropdowns away. Both features are now available there.
- **Change:** the switch "Buttons for sorting parameter tables" is now called "Enhancements for parameter tables (sorting, inserting rows)" and covers both features. Anyone who had switched it off will find it still switched off.

### 3.6
- **New — GTM comfort features can be switched off individually:** the "Enhance the GTM interface" card at the bottom of the popup turns each of the six features off on its own, plus one switch for all of them. Off means gone: the pin, the variable switch, and the sort rows disappear from the interface along with their effect, so nothing collides with other GTM extensions. Everything is on by default. The card is operable while a `tagmanager.google.com` tab is active — that is where the settings live, and without a new permission there is no way in from outside.
- **New — Edit variables straight from input fields:** when a field of a tag or trigger holds a reference such as `{{My Variable}}`, a chip appears below the field for each variable; clicking it opens that variable's definition directly above the tag, so closing it returns you there instead of leaving you in the variable list. Combined references in one field each get their own chip. Built-in variables turn grey after the first attempt (they have no configuration), names with no entry in the list turn red. No new permissions.
- **Note on the approach:** the mapping from name to variable is done by GTM's own variable picker; no variable list is cached. Renaming, adding, and deleting therefore take effect immediately, and there is no ongoing cost — chips only appear in the field that currently has focus.
- **Fix:** the popup's help link now points straight at the current address instead of the redirected old one.
- **Fix:** labels inside the GTM interface follow its language again. They previously always followed the browser language, which only showed when the two differed (e.g. with `?hl=en`).
- **Change:** pinned title bars now have a bottom border so scrolling content no longer disappears underneath without a visible edge.
- **Change — info page instead of a dialog:** the "i" in the header no longer opens a centred box with two sentences but a page filling the whole content area, with a back button at the top and the bottom (Escape works too). The text now covers every functional area including where settings are stored and which permissions are used — and states the correct number of supported CMPs.
- **Change — switches instead of checkboxes:** the options in the popup are sliders in the style of those in the GTM interface. Double-clicking a label now toggles it twice instead of selecting the text.
- **Change — clearer separation of the consent resets:** the link next to the detected CMP now reads "reset this one only", and the two confirmation dialogs state separately what exactly gets deleted. Clearing every known CMP is often the only way when a CMP and the platform share entries — that is spelled out now. New footer icons: a cookie instead of a bin, a reload arrow instead of a floppy disk.
- **Fix:** on pages no extension may write to (`chrome://`, the Web Store), the popup logged errors to the console instead of skipping the queries that make no sense there.

### 3.5
- **New — GTM interface comfort:** permanently visible section navigation, optionally pinned title and search bar in the tag, trigger, and variable lists, alphabetical sorting for parameter tables (lookup tables, event parameters, custom templates), and a switch to hide the built-in variables. No new permissions.
- **Note on sorting:** it only appears on tables whose cells contain nothing but text fields. If a column holds anything else — a dropdown, for instance — the control stays away: such a value would not travel along when reordering and would be torn out of its row. Sorting only writes into the input fields anyway; nothing is applied until you save in GTM.

### 3.4
- **New — increased CMP coverage:** the reset now knows about 130 CMPs (previously 70+), including CookieAdmin, DSGVO-Pixelmate, Ezoic, clickskeks, Pressidium, Sellwerk, KookieTool, Cookie Cracker, LWD Cookie Master, several TYPO3 consent tools, and many more. ♥️ **h/t:** The source was a list of CMPs that Joachim Nickel kindly extracted from his tool [exatics](https://www.exatics.de/).

### 3.3
- **New — GTM submit-dialog warning:** on `tagmanager.google.com`, a CSS-only hint colors the submit button orange and tints the selected "Create Version" option whenever the chosen action only creates a version instead of publishing — making it obvious when changes will not go live (e.g. with approve-but-not-publish permissions), where the button caption reads just "Submit" either way. No new permissions.
- **Change:** the "Detected Google tags & containers" popup section now uses blue (matching the toolbar badge count) instead of warning-orange, so it reads as information rather than a warning and stays distinct from the orange Checkup hint.

### 3.2
- **Fix:** the full CMP reset ("clear everything") no longer aborts before deleting cookies. `window.close()` was firing synchronously while the asynchronous delete chain was still running, tearing down the popup context before the cookies were removed (a timing-dependent race). The popup now closes only after the chain completes, and the reset works reliably regardless of the detected CMP.

### 3.1
- **New — Google Tag & Container Detection:** always-on detection of loaded GTM containers and gtag.js tags with load-method classification (standard, first-party/sGTM, custom-path, base64), surfaced via toolbar badge, popup section, and console log. No new permissions.
- **Fix:** badge text now follows the selected UI language.

### 3.0
- Refactor & rename to "GTM & CMP Helper": reworked UI, GTM container injection (with `gtm_auth`/`gtm_preview` tokens), CMP detection & reset for 60+ CMPs, dark/light theme, English/German UI.

---

## Links

- **Documentation:** [Extension Homepage (German)](https://www.markus-baersch.de/gtm-cmp-helper-extension.html)
- **Checkup Tool:** Integrated shortcut to the [Analytrix GTM Checkup](https://www.analytrix.de/gtm-checkup-helper.html) (German).
