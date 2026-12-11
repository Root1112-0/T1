ROOT | THE COLD CASES — Rebuild package

UPLOAD STRUCTURE
Upload/replace these files in the ROOT of your GitHub repository:
- index.html
- cases.html
- case_001.html
- support.html
- account.html
- assets/root.css
- assets/root.js
- assets/case001.js

Keep the existing case image files in the repository root:
case_001_cover.png, 01_scene.jpg, 02_note.jpg, 03_music.jpg,
04_clock.jpg, 05_letter.jpg, 06_call_log.jpg

The site uses the existing image filenames. If image 02 or 06 still fails,
check that the exact file names and letter case match those above.

Adding future cases:
- Add a new case card in cases.html.
- Create a new standalone case page (for example case_002.html).
- Shared branding and layout are in assets/root.css and language logic in assets/root.js.

Important:
This is a static front-end package. Accounts, secure password storage,
cross-device progress, server-side timers, and one-time score awarding
are NOT implemented. Those require a backend/authentication/database.
The sample leaderboard is not connected to real players.
