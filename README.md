# Brunivo — Artisanal Coffee Roastery (Clone)

A fresh, hand-written HTML / CSS / JavaScript clone of the Brunivo coffee
roastery site. No frameworks, no copied template code — every file was
written from scratch to match the original's design, copy, motion and
effects.

## Files

| File | What it is |
| --- | --- |
| `index.html` | All sections: fixed dark header, full-screen overlay menu, hero + 18-photo marquee, About, Signature Brews, Process, Seasonal List + fan gallery, Bespoke Ambience + video band, Founder/Craft + count-up stats, Testimonials, Invitation, Journal, Locations, tan footer |
| `css/style.css` | Full styling — dark brown palette (#1A1412 base, tan #D4A373 accent), Fraunces serif + Manrope sans, responsive breakpoints |
| `js/script.js` | Sticky header, overlay menu, hero letter-by-letter animation, reveal-on-scroll, gallery fan-out, animated counters, testimonial slider with progress, newsletter demo |
| `brunivo-preview.html` | Single-file version (CSS + JS inlined) — open it directly for a quick preview |

## How to run

Just open `index.html` in a browser (double-click it), or serve the folder:

```bash
# from inside brunivo-clone/
python3 -m http.server 8000
# then open http://localhost:8000
```

No build step, no dependencies. Images load from Unsplash URLs and Google
Fonts loads from Google's CDN, so an internet connection is needed for the
photos and fonts.

## Design

- **Palette** — page base Brown 950 #1A1412, sections alternate #211B19 /
  #26211F / #28211C / #2E251E. Accent tan/caramel #D4A373 (darker #AF865F).
  Text warm off-white #F5F1ED headings, #E0D9D2 / #A8A098 body. Borders
  #523F2F / #312B2A. Footer is tan #D4A373 with near-black text.
- **Fonts** — Fraunces serif display headings, Manrope clean sans body,
  small tracked uppercase sans eyebrows in tan.

## Sections & copy

- **Header** — fixed dark bar, tan steaming-cup mark + BRUNIVO, Home (tan
  active) / About / Menu, solid tan "Order Now" pill + hamburger.
- **Overlay menu** — full-screen: left dark panel with "— Navigate" eyebrow,
  large serif links Blog / Reservation / Menu Details / Blog Details /
  Contact Us with dividers, tan "Book Now" button; right panel with a
  styled static map-like panel, quote "Coffee is a ritual, not a routine.",
  "Visit Us — 567 Oak Avenue / Brooklyn, NY 11215", and small template
  links. No Google Map iframe (the real site's embed is broken in a clone).
- **Hero** — full viewport, very dark with a faint repeating coffee line-art
  pattern, avatar pill "Trusted by 20k+ Coffee Lovers", tan serif
  "Refining the Art of Brewing", tan "Book a Table ↗" + circular outline
  play button + "The Roastery Story" link, then an 18-photo marquee ticker
  with varying widths scrolling left (pauses on hover).
- **About** — "A Timeless Roast for the Soul", 2014 hillside copy, 3 tall
  rounded photos, latte-pour split with Liam Henderson signature, stats
  100% Organic & Traceable / 12 yrs Roasting Craft / 30+ Partner Farms.
- **Signature Brews** — "Signature Brews of the Season": Caramel Cold Brew
  $7.50, Vanilla Bean Latte $6.25, Mocha Hazelnut Bliss $6.50, with "View
  Details" pill on hover and tasting notes.
- **Process** — "Refining Every Step of the Process": 01/ Direct Trade Only,
  02/ Small Batch Roasting, 03/ Zero Waste Ethos, 04/ Expert Craftsmanship.
- **Seasonal List** — "Signature Morning Brews": Vanilla Bourbon $7.50,
  Wild Honey Latte $5.75, Midnight Tonic $6.25, Floral Espresso $4.50, plus
  a 5-image scattered gallery that fans out on scroll.
- **Bespoke Ambience** — "A Sanctuary Built for Routines", "Book a Spot ↗",
  5 scattered/rotated photos, full-bleed **stock video** of friends laughing
  over coffee in a cafe (Pexels, muted autoplay loop) with a looping
  **latte-art pour video** inset that scales up on scroll, plus a "Pause
  video" button. Unsplash poster/fallback image shows if a video fails.
- **Founder/Craft** — "We Refine the Daily Craft, Transform Single Beans
  Into Timeless Masterpieces, and Brew Lasting Legacies", Liam Henderson
  founder card, count-up stats 30+ / 250k+ / 99%.
- **Testimonials** — "Stories Siped and Shared": Julian Vance, Elena
  Gilbert, Liam Henderson. Quote left, portrait right, dots + "01 — 03"
  progress line, cross-fade slider.
- **Invitation** — "Find Your Table in the Routine" over a full-bleed
  **stock video** of hands pouring coffee / latte art on a wooden table
  (Pexels, muted autoplay loop, dark reveal-wipe on scroll), "Reserve a
  Spot ↗", plus a "Pause video" button. Unsplash poster/fallback image
  shows if the video fails.
- **Journal** — "Stories From the Origins of Brew": "How Fresh Beans Shape
  Every Cup Daily", "How Baristas Create A Better Coffee Visit", "Espresso
  or Pour Over Which Fits You Best" — category + title overlaid on the
  photo, no dates or authors.
- **Locations** — "Find Our Brew in the Heart of NYC": 567 Oak Avenue,
  Brooklyn, NY 11215 · Mon — Sun 07:00 AM — 10:30 PM, cafe photo with a
  glassmorphism "Current Status" card.
- **Footer** — tan #D4A373 with scalloped top edge, huge near-black serif
  "Brewing the Next Chapter Everyday", dark newsletter card ("The Journal
  Edition", "Enter Your Email" + round submit), 4 columns (Quick Links /
  Template Info / Follow Us / Sanctuary), fully visible oversized
  "Brunivo" wordmark (never cropped at the page edge), and the credit line
  below.

Footer credit: **Made with ❤️ by [Web Solutions](https://websolutions.tech/)**
(the original designer credit line was removed, as requested).

## Motion & animation

- Sticky header that shrinks and gains a shadow on scroll
- Full-screen overlay menu with staggered slide-in links
- Hero headline animates letter-by-letter on load (with a 1.2s failsafe so
  letters can never stay hidden)
- Reveal-on-scroll via IntersectionObserver — content is **visible by
  default in CSS**; JS only adds the animation class, plus a failsafe timer
- Tan wipe-bar image reveals on the About split, Founder and Locations
  photos; dark reveal-wipe over the Invitation video on scroll
- Real stock videos (Pexels, free license, muted autoplay loop,
  `preload="metadata"`, each with a "Pause video" toggle and an Unsplash
  poster/fallback image if a clip fails to load):
  - Ambience: friends laughing over coffee in a cafe —
    `videos.pexels.com/video-files/5529079/5529079-hd_1920_1080_30fps.mp4`
    (Pexels video 5529079 by RDNE Stock project, 1920×1080, ~5.9 MB)
  - Invitation: hands pouring coffee / latte art on a wooden table —
    `videos.pexels.com/video-files/11512194/11512194-hd_1920_1080_25fps.mp4`
    (Pexels video 11512194 by Ammad Rasool, 1920×1080, ~14.6 MB)
  - Latte-art inset (Ambience): barista pouring latte art —
    `videos.pexels.com/video-files/6758573/6758573-hd_1920_1080_24fps.mp4`
    (Pexels video 6758573, 1920×1080, ~6.5 MB)
- Infinite 18-photo marquee ticker (pauses on hover)
- Gallery fan-out on scroll (seasonal + ambience scattered photos)
- Latte-art inset scales up on scroll in the video band
- Stat counters count up when scrolled into view
- Testimonial slider: slide, auto-advance every 6s, arrows, dots, "01 — 03"
  progress line, swipe, pause on hover
- Hover lifts, image zoom, "View Details" pill on brew cards, seasonal row
  hover highlight, pulsing "open" status dot
- `scroll-margin-top: 100px` so anchor headings never hide under the header
- Back-to-top button

## Responsive

Breakpoints at 1200 / 1024 / 960 / 768 / 640 / 480 / 360px. Mobile gets a
burger + full-screen overlay menu, stacked grids, full-width buttons and a
centred tan footer.

## Customising

- Colours live in the `:root` block at the top of `css/style.css`.
- Swap any image by replacing its `images.unsplash.com/...` URL.
- The newsletter form is a front-end demo — wire its `submit` handler in
  `js/script.js` to your own endpoint to make it live.


## Luxury upgrade (v3)

- **Hero, more luxury** — H1 up to 132px with a gold gradient + slow shimmer
  sweep, soft radial gold glow behind the headline, bigger glowing trust
  pill, larger gradient buttons with a shine sweep on hover.
- **Galleries, bigger** — marquee photos 280px tall (was ~170px), About trio
  540px, brew images 300px, fan/scatter photos 20–30% larger with stronger
  rotations, journal images 420px, locations photo taller; slow Ken Burns
  zoom on the videos, hover scale 1.06 on photos.
- **More motion** — brew cards tilt toward the cursor (max 4deg) with a
  glare that follows it, gallery photos gently float with staggered delays,
  a gold glow pulses along the marquee, videos Ken Burns zoom.
- **Scroll effects on every section** — gold scroll-progress bar at the top,
  parallax on the hero and video bands (rAF, capped, respects
  `prefers-reduced-motion`), wipe reveals + heading letter-spacing settle
  on all sections, gold divider ornament between sections.
- **Premium details** — 128px section padding, H2 up to 76px with italic
  gold accent words, wider eyebrow letter-spacing, gold gradient buttons
  with soft glow, custom scrollbar, gold text selection, shimmering footer
  wordmark. All failsafes kept: content is visible by default in CSS,
  1.2s reveal failsafe, 2.5s gallery failsafe.

## Clipping fixes + more animation (v3.1)

- **Footer wordmark no longer cut off** — was cropped at the page edge
  (22vw size, `line-height: .78`, pushed down 12% inside an
  `overflow: hidden` bar). Now sized `clamp(90px, 15vw, 220px)` with
  `line-height: 1`, no downward transform, `overflow: visible` on the
  footer bottom, and 48px bottom padding, so the whole word "Brunivo"
  including descenders fits inside the page; the credit line sits clear
  beside it. The wordmark also fades/slides up on scroll into view.
- **Hero text no longer cut off** — the headline "g" descender and the
  marquee row were clipped at the viewport bottom because the hero forced
  `100svh` while its content was taller. Now the hero sizes to its content
  (`min-height: auto`, 48px bottom padding), H1 `line-height` raised to
  1.12 with `padding-bottom: .18em` on the headline and its animated
  letter spans (gradient kept, descenders never clipped), marquee photos
  280px tall, hero top padding reduced, and the hero parallax gentled
  (0.18 → 0.08) so the trust pill and buttons never slide under the sticky
  header.
- **More animation** — hero letters rise in with a slight rotate; the gold
  shimmer sweeps every 8s; the marquee slows on hover and bursts faster
  for a moment on hover-out; brew and journal cards lift with a gold border
  glow on hover; the newsletter card gently floats; section headings grow
  a gold underline on scroll. All earlier animations and failsafes kept.
