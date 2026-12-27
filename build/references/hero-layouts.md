# Hero layouts and concepts

Choose the layout from what the visitor must believe after three seconds, then at most one concept to bring it alive. Layout groups come from 573 published heroes (`../../sources/herosal.md`).

## Eight layouts

| # | Layout | Use it when | Composition | Start from | Goes wrong when |
|---|---|---|---|---|---|
| 1 | **Product on a dark ground** | Software whose screen is the argument | Centred or left headline, one action, real screen cut by the bottom edge | `hero-section`, `command-palette`, `braid-sdk-multiplayer` | Purple glow behind it, invented dashboard. Light the screen, not the background |
| 2 | **Centred editorial with a strip** | People or finished work are the proof | Short headline, one button, sideways strip of portraits or projects below | `foreword-invite`, `curated-gallery`; strip: `.mv-strip` | Fewer than six real pictures |
| 3 | **Giant type and one object** | One strong product or a studio with a point of view | Type fills over half the screen, object passes in front of or behind it | `../../sources/sculta.md` | The object hides or replaces a letter: read the word aloud from a screenshot. Splitting the word around the object is safer |
| 4 | **Split** | The offer needs a sentence and a picture equally | Two uneven columns, 5:7 or 4:8, sharp division | `hero-split`, `hero-editorial`, `editorial-architectural` | Two equal halves that compete, or a column so narrow that the headline shrinks. If it cannot stay the largest thing on the screen, put it across the full width and the picture below or overlapping |
| 5 | **Full-bleed picture or film** | A place, vehicle, hardware or film | Edge to edge, few words in a calm corner, links in the corners | `explore-the-unknown`, `organic-harvest`; `camera-walk.md` | Text over the busiest part of the picture |
| 6 | **Light scene in isometric 3D** | Consumer software, logistics, city, events | White or tinted ground, centred headline, one pastel scene below | A render from `sources/sculta.md` | A scene that shows nothing about the product |
| 7 | **Drawing board** | Developer tools, engineering | Thin grid or drawing lines, short headline, two actions, dark editor below | `realtime-inference` | Grid lines run through the text |
| 8 | **Uneven tiles or wireframe** | Studios and products with several proofs | Tiles of different sizes: one picture, one figure, one action | `work-smarter-ship-faster`, `perspective-corridor` | Equal cards: then it is a feature section |

Each layout needs its phone version decided at the same time. Layouts 1, 4 and 8 stack: copy, action, then the picture. For 3 and 5 choose the crop, not only the size. A desktop screenshot shrunk to a phone is unreadable: crop to the one part that proves the claim.

## Concepts: what moves, and what builds it

| Concept | What the visitor sees | Built with |
|---|---|---|
| Headline reveal | Lines rise from behind a mask | `.mv-lines` or the kit's `split-headline` |
| Two-tone headline | Second half steps back, no movement | `.mv-quiet` |
| Expanding picture | A framed view grows to the full screen on scroll | `.mv-track > .mv-pin > .mv-expand`, copy in `.mv-leave` |
| Shrinking hero | Full screen settles into a frame, next section appears around it | `.mv-shrink` |
| Circle opening | Picture opens from a point that means something (a lens, a stamp) | `.mv-iris`, `--x --y` |
| Wipe | Picture uncovered from one side | `.mv-open`, `--from` |
| Depth layers | Three to six cut-out layers slide at different speeds | `.mv-plane`, `--z` |
| Curved arrival | The next section comes in with a round top edge | `.mv-curve` |
| Camera walk | One move through a place | `camera-walk.md` |
| Object turned by scroll | Product rotates or comes apart, may pause for copy | `scroll-film.js`; live 3D: `../../sources/three.md` |
| Living surface | Contour lines, reeded glass, print dots behind the copy | `shader-hero.js` |
| Object to hold | Card or dial that can be thrown and caught | `spring.js` |
| Letter field | Blocks rise into the letter the visitor types | `../../sources/anime.md` |
| Search is the hero | The working search field, large, instead of a slogan | Plain form; for marketplaces and archives |
| Product docks | The object ends its scroll inside the order form | Not built here. Plan it only with a real order form |

Not built and heavy, so ask first: fluid simulation, particle morphs above a few thousand points, hand tracking by webcam.

## Composing it

1. **Name the claim** the picture proves, in one sentence. If it proves nothing, change the picture.
2. **Keep about 45% calm** for the copy: flat, unlit or out of focus. Plan it into the picture; a dark overlay is the repair, not the plan.
3. **Edges agree.** `html, body` background equals the edge colour of the picture or film, so loading never flashes white.
4. **Let the next thing peek.** Cut the screen or strip with the bottom edge so people see that the page continues. The action itself stays above that edge.
5. **One strong idea, two to four quiet supports,** and at most one heavy part (WebGL, frame cache or 3D). Two heavy parts fight for attention and for the graphics chip.
6. **Budget:** first screen under 2 MB in total, with a still picture painted first.
7. **Four questions** the first screen answers: where am I, what is it, what can I do, where does the button go. "Home" and "Learn more" answer none.

## Asking for pictures (when an image or video tool is available)

- Order: composition, light direction, material, colour last.
- Numbers instead of adjectives: "85mm, low sun from the left, 40% empty sky on the right", never "premium".
- Exclusions work: no text, no interface, no watermark, flat background in the exact page colour.
- A clip between two pictures changes one thing only: camera distance, or light, or up to 20 degrees of rotation. Changing three gives a cheap dissolve.
- Name light effects correctly: reflection has no colour of its own, diffraction repeats in bands, a thin film runs through the colours once.
- A generated place is never shown as the client's own premises.
