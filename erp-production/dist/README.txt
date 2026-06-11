Bolt Production Flow
====================

A standalone production tracking application. No installation required.
Works completely offline. Installable on Android and iPhone.


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  DESKTOP (Windows / macOS / Linux)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Windows : Double-click  launch.bat
          — or double-click index.html directly

macOS   : Double-click  launch.sh  — or drag index.html onto your browser

Linux   : sh launch.sh  — or open index.html in your browser


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  MOBILE — Install on Android or iPhone
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To install on a phone, the app must be served over a local network.
Your phone and computer must be on the SAME Wi-Fi network.

  Step 1 — Start the server on your computer:

    Windows : double-click  serve.bat
    macOS   : open Terminal, cd to this folder, run:  python3 serve.py
    Linux   : open Terminal, cd to this folder, run:  python3 serve.py

    You'll see a URL like:  http://192.168.x.x:8765

  Step 2 — On your phone, open that URL in:

    Android : Chrome → tap ⋮ (three dots) → "Add to Home screen"
    iPhone  : Safari → tap □↑ (share button) → "Add to Home Screen"

  The app icon will appear on your home screen and launch full-screen,
  just like a native app. It works offline after the first load.

  Python required for the server. Install from https://www.python.org
  if the serve.bat says it's missing (free, ~25 MB).


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  CLOUD HOSTING (share with anyone)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
To give clients a permanent URL (no local server needed):

  Netlify (free, easiest):
    1. Go to https://app.netlify.com/drop
    2. Drag this entire folder onto the page
    3. Get a public HTTPS URL in seconds
    4. Share the URL — anyone can install it on their phone

  GitHub Pages (free):
    1. Create a free GitHub account
    2. Create a new repository and upload this folder
    3. Go to Settings → Pages → Deploy from branch → main
    4. Your URL: https://<username>.github.io/<repo-name>


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  FILES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  index.html              The application
  manifest.json           PWA app manifest
  sw.js                   Service worker (offline caching)
  serve.py                Local server script (Python)
  serve.bat               Windows server launcher
  launch.bat              Windows browser launcher
  launch.sh               macOS / Linux browser launcher
  lib/                    React 18 + Babel (offline libraries)
  icons/                  App icons for all platforms
  README.txt              This file

NOTE: All data is saved in the browser's localStorage on each device.
