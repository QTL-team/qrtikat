# Drawing guide

Each design becomes the picture inside a QR code stamp. The whole library must look like one illustrator made it.
Study `src/art.js` first: that is the house style and the quality bar.

## The frame
- Canvas 1000 x 1000. The background fills it to every edge.
- Three corners are covered by QR eyes: nothing important inside x<300,y<300 / x>700,y<300 / x<300,y>700. A smaller mark covers about x 690-860, y 690-860.
- So the face or subject lives in the middle: eyes, nose, mouth between x 300-700 and y 280-760. Ears, horns, hats go up through the gap x 300-700 at the top. The subject is big: it fills 60-80% of the canvas, and shoulders or a body may run off the bottom edge.
- QR dots (about 34 units apart) sit on top. Anything smaller than 30 units disappears. Eyes at least 60 across, lines at least 14 thick.

## The style
- Flat, bold, geometric shapes with smooth curves. No outlines round shapes, no gradients, no filters, no text, no letters.
- Every main form has 2 or 3 tones: the base, one darker plane on the lower right (use `clip`), one lighter plane or highlight on the upper left. That is what separates this from clip art.
- One saturated background colour per design (flat, rays, halo, dots or stripes). Vary it across the set: neighbours must not share a background. Use the full wheel: hot pink, turquoise, mustard, violet, tomato, leaf, sky, coral, indigo, mint, peach. The subject contrasts strongly with the background in both hue and lightness.
- 4 to 7 colours in one design. Avoid pure black and large pure white areas; the darkest tone is a deep navy, plum or brown.
- Every design has ONE idea that makes a person smile or save it: a prop, an expression, a costume, an odd crop. No two designs may be the same head with new colours. Vary silhouette, crop (face, bust, full body, close-up, side view), eyes and mouth.
- Construct properly: symmetrical things are symmetrical (`both`), eyes sit in the head, hats sit on the head, nothing floats by accident, hands are simple mitts or hidden.

## What we never draw
Known characters, mascots, logos, brands, real people, or anything a viewer would name as one. Everything is our own invention. No weapons in use, blood, alcohol, cigarettes, religious figures or deities, skin-colour jokes, or stereotypes. People have varied ages, skin tones, hair and body shapes, all drawn with affection.

## The data
`export default [ {...}, ... ]`, each entry:
```
{ id: 'cat-astronaut',        // prefix with the category, kebab-case, unique
  name: 'Space Billi',        // 1 to 3 words, playful, Indian English or Hinglish is welcome
  cat: 'cats',                // category key
  tags: ['cat','billi','space','astronaut','helmet','funny'],  // 6 to 12 lower-case words people would search, English and Hinglish, plus the main colour
  ink: '#22265e',             // dark colour from this design, luminance under 0.12, used for the QR eyes and band
  paper: '#fffdf6',           // one of #fffdf6 #fff6dc #fde9ef #e6f0fa #e4f3e1
  accent: '#ffc62b',          // bright colour from this design
  caption: 'houston, meow',   // max 16 characters, lower case, funny or sweet, no emoji
  price: '₹9',                // rupee sign and 1 to 3 digits
  svg: svg(...) }
```
Write plain readable JavaScript with the helpers in `kit.js`. Local helper functions are good, but not one template recoloured. Clip ids must be unique across the whole site: prefix them with the design id.

## Adding a design
Add the entry to its category file and it appears on the Explore wall and in search by itself. Run `npm test` afterwards.
