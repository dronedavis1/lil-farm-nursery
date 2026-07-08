# Lil Farm Nursery and Christmas Trees — Website

A local nursery and garden center in Gaston, SC, with a distinct seasonal Christmas tree lot. This is a single-page marketing site built in plain HTML/CSS/JS.

**Design direction:** warm, earthy, small-town — modeled on the clean, organized structure of larger landscaping sites (e.g. Yellowstone Landscape) but scaled way down in tone to fit a small local nursery, not a commercial operation. Deep forest green + earthy brown palette, with a dedicated red/green seasonal treatment for the Christmas tree section. Sharp corners (0–8px radius max), no gradients outside of photo overlays, no pill buttons, warm serif (Fraunces) headlines paired with Inter body text.

## What's in this folder

```
index.html   → The entire site (Hero, Trust Strip, About, Nursery Services, Christmas Trees, Gallery, Reviews, Contact)
styles.css   → All site styling
script.js    → Menu, video autoplay (wired for future use), contact form
assets/
  images/    → Real sourced photography (see Media sourcing below) + favicon.svg
  videos/    → Empty — no video in this build; script.js already supports the
               muted/loop/IntersectionObserver autoplay pattern if one is added later
```

## Media sourcing

All photography is real, free-license stock photography — not placeholders, not pulled from any competitor or third-party business site. Everything came from [Pexels](https://www.pexels.com), whose license permits free commercial use with no attribution required.

| File | Pexels ID | Used for |
|---|---|---|
| `hero-nursery.jpg` | [28804255](https://www.pexels.com/photo/sunny-outdoor-garden-nursery-with-trees-and-plants-28804255/) | Hero background — sunny outdoor garden nursery |
| `about-garden-center.jpg` | [33189479](https://www.pexels.com/photo/vibrant-garden-center-display-in-houston-tx-33189479/) | About / Why Lil Farm section |
| `christmas-banner.jpg` | [35181616](https://www.pexels.com/photo/outdoor-christmas-tree-market-with-ready-to-sell-evergreen-trees-under-festive-lighting-35181616/) | Christmas Trees section background — tree lot with string lights |
| `gallery-greenhouse.jpg` | [6508425](https://www.pexels.com/photo/variety-of-plants-inside-a-greenhouse-6508425/) | Gallery — greenhouse stock |
| `gallery-hanging-plants.jpg` | [6508965](https://www.pexels.com/photo/hanging-potted-plants-6508965/) | Gallery — hanging/potted plants |
| `gallery-chrysanthemums.jpg` | [34974662](https://www.pexels.com/photo/vibrant-display-of-chrysanthemums-at-garden-center-34974662/) | Gallery — seasonal color |
| `gallery-petunias.jpg` | [32452358](https://www.pexels.com/photo/colorful-flower-pots-and-petunias-display-outdoors-32452358/) | Gallery — flowering annuals |
| `gallery-tree-rows.jpg` | [5727706](https://www.pexels.com/photo/tree-farm-with-growing-pine-spruce-and-fir-trees-cultivating-for-christmas-holidays-5727706/) | Gallery — Christmas trees growing |
| `gallery-family-tree.jpg` | [5727736](https://www.pexels.com/photo/african-american-father-with-son-standing-near-spruce-trees-in-christmas-tree-farm-5727736/) | Gallery — picking a tree |
| `gallery-carrying-tree.jpg` | [5727750](https://www.pexels.com/photo/african-american-family-walking-on-tree-farm-carrying-christmas-tree-5727750/) | Gallery — family tradition |
| `gallery-baling-trees.jpg` | [2820000](https://www.pexels.com/photo/men-baling-christmas-trees-on-a-farm-during-fall-harvest-season-2820000/) | Gallery — trees ready to go |

None of these are non-snowy-South-Carolina-inappropriate — the Christmas tree photos were deliberately chosen without snow, since Gaston, SC doesn't get the kind of snowfall shown in a lot of stock "Christmas tree farm" photography.

These work as **final, permanent site media**, but they are stock photography, not actual photos of Lil Farm's lot, stock, or staff. Swap in real photos whenever available — keep the same filenames and the `<img>` tags won't need to change.

## Known placeholders — confirm with the client before launch

This business has very little public information available online (no confirmed reviews, no existing website, minimal social presence), so several things in this site are intentionally general rather than invented:

- **No founding story or "years in business" claim.** The About section describes Lil Farm honestly as "a small, local nursery... serving the Gaston, SC community" — confirm with the owner if there's a real story, founding year, or owner name worth adding.
- **Reviews section is an honest "Reviews Coming Soon" placeholder** — no reviews were found online, so none were invented. Replace with real reviews once the business collects some (Google Business Profile is a good place to start driving them).
- **Exact street address is not included** — only "Gaston, SC." Confirm the real address and add it to the Contact section and a map embed if desired.
- **Hours are not listed** — the Contact section says "call ahead to confirm current hours." Add real hours once confirmed.
- **Nursery inventory categories are general industry categories** (trees & shrubs, annuals & perennials, potted plants, mulch/soil, seasonal plants) — not a confirmed real inventory list. Confirm what Lil Farm actually stocks and adjust.
- **Christmas tree season dates/hours are not specified** — the site says "seasonal — call ahead to confirm this year's dates & hours" rather than guessing.
- **Contact form** is wired for Formspree AJAX but `script.js` has `formId: "REPLACE_WITH_FORMSPREE_ID"`. Create a form at [formspree.io](https://formspree.io) and swap in the real ID to go live.
- **Real business info already wired in**: phone `(803) 876-0489` (click-to-call) is live in the hero, trust strip, CTA, and Contact section.

## Next steps

1. Confirm the placeholders above directly with the client (owner name/story, address, hours, real inventory, Christmas tree season dates).
2. Connect the contact form to Formspree.
3. Swap in real photos of the nursery, lot, and Christmas trees as they become available.
4. Push to GitHub and connect to a static host (Cloudflare Pages, Netlify, GitHub Pages) for free hosting with auto-deploy on every push.
