# UNC Charlotte Course Registration Helper (Chrome Extension)

A Chrome (Manifest V3) extension that streamlines entering multiple Course Registration Numbers (CRNs) on UNC Charlotte's "Register for Classes" page. It automates:

- Focusing the CRNs tab
- Adding CRN input rows
- Filling up to 10 CRNs from a comma/space-separated list
- Clicking "Add to Summary" and "Submit"

> Disclaimer: Use at your own risk. Not an official UNC Charlotte tool. Ensure use complies with university policies and honor code.

---
## Features
- Quick bulk CRN entry (parses: `12345,67890 45678` etc.)
- Input sanitation (digits, commas, spaces only)
- Minimal permissions (`activeTab` only)
- Simple popup UI with usage guidance
- Content script isolated to the official registration URL

## Screenshots
| App Demo | Help Tooltip | Icon |
|----------|--------------|------|
| ![App Demo](AppDemo.png) | ![Help Overlay](81147.png) | ![Icon](All-in-C.png) |

If `AppDemo.png` is missing, add a screenshot file with that exact name at the repository root (same folder as `manifest.json`). You can capture the popup (Cmd+Shift+4 on macOS) and save/rename it to `AppDemo.png`.

Previous image references (e.g., `course_registration.png`) can still be used elsewhere; update paths as needed.

## How It Works
1. User opens the official registration page:
   `https://selfservice.uncc.edu/StudentRegistrationSsb/ssb/classRegistration/classRegistration`
2. User enters comma or space separated CRNs in popup (max 10 per submission).
3. Popup sends message to content script.
4. Script:
   - Activates CRNs entry tab
   - Dynamically adds input rows
   - Fills each CRN
   - Clicks "Add to Summary" then "Submit"

## Installation (Developer Mode)
### Chrome
1. Download / clone this repository locally.
2. Go to `chrome://extensions/`.
3. Toggle ON "Developer mode" (top-right).
4. Click "Load unpacked" and select this project folder (the folder containing `manifest.json`).
5. Confirm the extension appears with its icon.

### Microsoft Edge (optional)
1. Go to `edge://extensions/`.
2. Enable Developer Mode.
3. "Load unpacked" and choose the same folder.

### Firefox (not directly supported)
This is currently MV3 + Chrome APIs; extra modifications (manifest adjustments + polyfills) would be required for Firefox.

## Updating the Extension During Development
1. Make code changes.
2. Return to `chrome://extensions/`.
3. Click the circular refresh (Reload) icon on this extension tile (or toggle it off/on).
4. Refresh the registration page if it was already open.

## Packaging for Distribution (Optional)
1. Ensure only necessary files are present (remove screenshots, large unused images if desired).
2. Zip the folder contents (not the parent folder). The root of the zip must contain `manifest.json`.
3. Upload to the Chrome Web Store Developer Dashboard (requires developer account + fee) OR share the zip for manual sideload.

## Usage
1. Navigate to the exact registration page URL (must match manifest). Wait until the page fully loads.
2. Click the extension icon to open the popup.
3. Enter CRNs separated by commas and/or spaces (e.g. `12345, 67890 45678`).
4. Click Submit.
5. The content script focuses the CRN tab, adds rows, fills values, clicks Add to Summary, then Submit.
6. Check the page's summary/feedback area for any registration messages or errors.

Tips:
- To submit more than 10 CRNs, run multiple batches.
- Make sure the tab is active (focused) before using the popup so `activeTab` permission is valid.

If you prefer manual final submission, comment out the auto-click lines in `register-course.js` (see inline comment) before loading.

## Repository Structure
```
manifest.json          # Extension manifest (MV3)
popup.html             # Popup UI
popup.css              # Popup styles
popup.js               # Input handling + message dispatch
register-course.js     # Content script injected on registration page
*.png / icons          # Branding & icons
```

## Manifest / Permissions
- `manifest_version: 3`
- `permissions: ["activeTab"]` – Grants temporary script interaction with the active tab when user invokes the extension.
- `content_scripts.matches` – Limits automatic injection strictly to the registration page URL.

## Security & Privacy
- No remote code, storage, or analytics.
- No network requests.
- Processes only CRNs entered by the user in the popup.

## Limitations
- Max 10 CRNs per automated fill (adjustable in code loop if needed).
- Relies on stable DOM element IDs (e.g., `enterCRNs-tab`, `addAnotherCRN`, `txt_crn1`, etc.). Changes by the university may break functionality.
- No built‑in error detection for invalid/duplicate CRNs or registration failure messages.

## Potential Enhancements
- Status / toast notifications after submission.
- Detect & display registration errors (conflicts, closed sections).
- Option to disable auto-submit.
- CRN list persistence using `chrome.storage.local` (requires adding permission).
- Dark mode popup styling.
- Unit tests using a mocked DOM (e.g., Jest + JSDOM).

## Development Notes
Edit files, then reload the extension from `chrome://extensions/` (Reload button). Use DevTools on the target page (Console) to debug `register-course.js` logs.

### Modifying Auto-Submit
In `register-course.js`:
```js
// const addToSummaryBtn = document.getElementById("addCRNbutton");
// addToSummaryBtn.click();
// setTimeout(() => { /* submit */ }, 0);
```
Uncomment/comment to toggle automation.

## Troubleshooting
| Issue | Cause | Fix |
|-------|-------|-----|
| Popup does nothing | Wrong page URL | Ensure exact match (no trailing params) |
| Some CRNs not filled | >10 supplied | Submit in batches |
| Buttons not clicked | DOM changed | Inspect page, update element IDs |
| Permission error | Not active tab | Click page first, then extension |

## Contributing
1. Fork repo
2. Create feature branch
3. Commit concise changes
4. Open PR with description

## License
Specify a license (e.g., MIT). Add a `LICENSE` file if distributing publicly.

## Credits
Created by Pradip Nemane.

For questions or suggestions, feel free to open an issue or reach out via LinkedIn (link in popup).
