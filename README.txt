QUEEN JAZMIN'S SECRET GARDEN

A lightweight static PWA. No account, API key, subscription, or backend is required.

LOCAL PREVIEW
In a terminal inside this folder, run: python3 -m http.server 8000
Open http://localhost:8000/ in a browser. A local server or HTTPS host is required for the service worker and installation; opening index.html directly does not provide full PWA features.

FREE HOSTING (GitHub Pages)
1. Create a free GitHub account and a new repository. Upload all the files in this folder to the repository root, including the image and icon files.
2. In repository Settings > Pages, select Deploy from a branch, select the main branch and /(root), and save.
3. Wait for GitHub Pages to publish, then open the HTTPS URL shown in Settings > Pages. Do not put the files in a private repository if your plan does not support private Pages. Anyone with the public URL can load the app; the code and the storybook question are not secret.

ANDROID HOME SCREEN
1. Open the published HTTPS URL in Chrome on Android and allow the page to load once while online.
2. Tap Chrome's three-dot menu, then Add to Home screen or Install app (wording varies), and confirm.
3. Open it from the new home-screen icon. The cached app can work offline after its first successful visit; speech voices may depend on the phone and its connectivity.

DATA AND PRIVACY
Pages, photos, and received-letter copies are stored locally in this browser on this device, not encrypted. No pages are sent to anyone; the bridge is only an in-app animation and collection. The welcome question is not a lock. Clearing browser/site data, removing a browser profile, browser storage restrictions, or losing the device may erase the garden. Storage is limited and photos consume space. Save failures are reported; remove photos or free storage if needed.

Use Library > Export backup to download a JSON copy, including photos and received letters. The backup is not encrypted; protect it yourself. Store copies somewhere safe separately. Import backup replaces current data after confirmation; export your current garden first if you need it. The app does not sync or automatically back up. Local data is tied to the specific browser and site origin. Moving from a preview to GitHub Pages does not transfer data automatically: export from the old site and import on the new site. Existing starter-project entries are read from the original localStorage key on the same origin; export a backup before changing deployments.

Narration uses the device/browser speech synthesis voices, if available; sound is a locally generated soft tone, not a music recording. All illustrations, styles and scripts are local. Photo files are resized on-device for storage.
