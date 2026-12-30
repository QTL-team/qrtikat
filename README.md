# QRTikat (Desi QR Stamp)

On Windows, double-click `start.bat`: it installs once, then opens the site.

Needs Node 20.19+, 22.12+ or newer. By hand:

```
npm install
npm run dev      # opens on localhost
npm test
npm run build    # site to upload, in dist/
```

- `src/art.js`: the first seven pictures, as SVG
- `src/designs/`: the big library, one file per category, with `GUIDE.md` on how to add more
- `src/lib/search.js`: search that forgives typos and Hinglish spellings
- `src/lib/payload.js`: turns the form into QR text (link, UPI, WhatsApp, Wi-Fi)
- `src/lib/engine.js`: QR layout, drawing, SVG export, scan check, auto fix
- `src/lib/sheet.js`: printable PDF sheet
- `src/lib/store.js`: undo, saving, sharing
- `src/main.js`, `index.html`, `src/style.css`: the page
