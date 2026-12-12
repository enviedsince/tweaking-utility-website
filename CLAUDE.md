# Seputility website

Live at https://sepulchretweaks.pro/ (custom domain; the old github.io address forwards there). Every push to `main` builds and publishes it (`.github/workflows/site.yml`).

## How it works
- `src.html` is the main file. It pulls in the other parts with `@@file:name@@`.
- `python build.py` builds `dist/`: one page per address (`/about/`, `/faq/`...), pictures in `dist/i/`, `404.html`, `sitemap.xml`, `robots.txt`. Never edit or commit `dist`. `SITE` and `BASE` at the top of build.py hold the address; change them when the custom domain is connected.
- `python build.py preview` makes one self-contained `preview.html` for the Claude previews (links fall back to #about style there).
- Test against a local server at `/`, not the file directly, because links are real addresses.
- Price page: the "50 of 50 spots left" line in `seize.html` is changed by hand after each sale.
- `results.*` Results page, `about.*` About, `faq.*` FAQ, `seize.*` prices and the SEPUTILITY heartbeat logo, `soul.html` free download, `signin.*` login (hidden for now), `legal.*` Terms, Privacy and footer styles, `demo.*` the fake app on Tour, `end.css` the bottom "Here lies your lag" section, `stone.css` the gravestone look (owner's stone picture `tomb.webp`, 9-sliced).
- `results.js` also holds shared helpers: `beatAt` (heartbeat shape), `heart` (heartbeat line), `proc` (numbered steps), `binary` (icons made of 0 and 1), `live` (animate only while on screen). It includes `about.js` and `seize.js`.
- Icons: add the lucide SVG to `vendor/icons`, then use `%%name%%` in HTML, or add the name to the list in `build.py` to use `I['name']` in scripts.

## The owner's rules
- Always write the name "Seputility". Style: gothic graveyard, black and ice blue, heartbeat lines.
- Buttons and panels are rounded squares like the Seize Seputility button. Tombs keep round tops. The Tour demo copies the real app, so it keeps the app's round buttons.
- Animations always play. No on/off switch.
- Only show things the real app has. No invented features, reviews, FPS gains or numbers.
- Only one button in the hero. Seize Seputility buttons go to the prices on The app page. Seize lifetime opens Discord. Download for free opens the Lost soul page.
- yusatweaks.com may inspire the layout. Don't copy its text, art or code.
- Never show emails, IP addresses or sign-in screens from the app recording.
- Keep the yellow blanks in Terms and Privacy until the owner gives the real details.
- Keep replies short and in plain words.

## After each change
Check the page in a browser at desktop and phone width, commit, push to `main`, wait for the workflow to finish, then give the owner the live link. Also republish both preview artifacts: the desktop preview (slug c4a94c26-4181-4f84-8e37-e595b8441ee5, `preview.html`) and the phone-frame mobile preview (slug c1a78848-3fe6-454e-adfb-9ac4ed7ea7e5, `preview.html` base64 inside a phone frame page).
- Keep it smooth: no canvas `shadowBlur` (use `gs()`), canvases go through `cv()` (pixel cap) and `live()` (only draw on screen).
