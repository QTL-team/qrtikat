# Desi QR Stamp

**Idea:** Turn a UPI ID, WhatsApp number, Wi-Fi login or link into a QR code that looks like an Indian postage stamp, and prove that it scans.

**For:** Small shops, cafés, creators, and anyone putting a QR on a table, packet or poster.

**Size:** Small
**Status:** Version 1 built (working name: QRTikat). Real-phone testing still to do.

## How it works for the user

1. Pick what the QR opens: link, UPI, WhatsApp or Wi-Fi.
2. Choose the artwork, or upload a photo.
3. Change the caption, ₹ price and dot size.
4. Search or browse the Explore wall and tap a design to use it.
5. Save as PNG or SVG, or print a sheet.

## Version 1

- Four QR types with the right fields for each
- 140 original designs: cats, animals, people, heroes (all our own characters), India, food and patterns, plus your own photo
- Explore wall: search with broken words and Hinglish, categories, and hearts to save favourites
- Quiet scan check: every stamp is read back in the background, and the dots are strengthened when needed. A message shows only if it still will not scan.
- PNG, SVG and A4 sticker sheet

## Later

- Digital postcard: send the stamp as a link the other person opens
- Printable café table stand
- Links that can be changed after printing (needs a server and a database)

## Look and feel

The page is an Indian inland letter: blue paper, indigo printing, letter-box red. The QR's destination is written like the address. The stamp has a shop-awning band for the words, a marigold seal for the price, and small flowers in the corner eyes. All our own design.

## Built with

- Plain HTML, CSS and JavaScript; no server for version 1
- `qrcode-generator` to make the code, `jsQR` to read it back
- Canvas for the stamp, `jsPDF` for the print sheet

## Build steps

1. Generate a correct plain QR for all four types
2. Draw the stamp: art, dots, corner squares, perforation, text
3. Add the background scan check
4. Add photo upload with crop and brightness
5. Add export and the print sheet
6. Phone layout, share preview image, publish

## Done when

- [ ] All 140 designs scan at default settings (done in simulation)
- [ ] Scans from a printed 3.5 cm stamp on at least 3 real phones, Android and iPhone
- [ ] The UPI code opens in at least two UPI apps with the correct name
- [ ] Uploaded photos never leave the browser

## Watch out for

- A wrong UPI ID sends money to a stranger, so show the ID clearly and ask the user to test it first.
- Very detailed photos hurt scanning. The page warns when a stamp still will not scan.
