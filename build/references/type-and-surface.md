# Type and surface for heroes

Numbers come from 33 published design systems (`../../sources/herosal.md`), checked against `anti-slop-hero.md`. Pick one row and keep it; mixing rows is what makes a page look assembled.

## Headline

| Property | Range | Note |
|---|---|---|
| Size | `clamp()` from 36–48px on phones to 72–96px; 5 to 6 times the body | Above 6rem only when type is the layout (layout 3) |
| Weight | 300–460 for quiet, premium or literary subjects; 700–900 for trades, tools, food, sport and anything sold at a counter | The published systems lean light because most sell software. Follow the subject: a light headline for a hardware shop reads as timid |
| Line height | .95–1.05 | Turkish needs the room: Ğ and İ above, ş and ç below. Below .95 check two lines that meet |
| Tracking | −.02 to −.04em | Small text 0. Text on glass or dark: slightly looser |
| Lines | 1–3, balanced | Shorten the sentence before shrinking it. No single short word alone on the first line. Fix the breaks by hand on desktop when the sense needs it |

Body 1.45 to 1.6 line height, 16px or more. Two families at most, plus a monospace for figures. `tabular-nums` where digits change.

### Open typefaces with Turkish letters

All of these draw ğ Ğ ı İ ş Ş ç ö ü from Google Fonts. ₺ was missing where marked, so check it if the hero shows a price (tested 2026-12-27).

| Voice | Typefaces |
|---|---|
| Serif, literary | EB Garamond, Cormorant, Vollkorn, Fraunces; without ₺: Instrument Serif, Young Serif, Libre Baskerville, Redaction |
| Slab, sturdy | Montagu Slab |
| Sans with character | Bricolage Grotesque, Work Sans, Recursive; without ₺: Syne, Jost, Hanken Grotesk |
| Monospace | without ₺: JetBrains Mono, Space Mono, Victor Mono, Sono |

Karrik, Avara and Bagnard are not on Google Fonts and were not tested.

Serve `woff2` with `font-display: swap` and only the weights in use. Include `latin-ext`, or Turkish letters fall back to another font inside a word.

## Depth without heavy shadows

More than 20 of the 33 systems use no shadow on resting cards. Classes are in `../lib/surfaces.css`:

| Class | Looks like | For |
|---|---|---|
| tone step | Next surface one step lighter or darker | First choice |
| `.sf-hair` | Hairline mixed from the text colour | Product screens, tiles |
| `.sf-ring` | Line plus a soft second line | White card on a near-white ground |
| `.sf-inner` | Light on the upper edge | Dark panels |
| `.sf-key` | A pressed-in key | Shortcuts, small dark controls |
| `.sf-lift` | Tinted three-step shadow | Only things that float or are held |
| `.sf-glass` | Frosted layer | One layer over a picture; never on top of another |

- Light comes from one direction on the whole screen.
- Shadows take a dark version of the ground colour, not black. Set `--tone`.
- Glass opens with blur and scale together, not opacity alone. It turns solid for visitors who ask for less transparency (built in).
- Sticky header over a picture: a soft fade where content passes under it, not a 1px line.

## Corners, colour, space

- **One corner grammar:** 0 everywhere; or 4–6 for controls with 8–16 for panels; or round controls with 16–24 for panels. No fourth value.
- **One accent colour, three places at most,** and the main action is one of them. Or no accent, when the picture carries the colour.
- **Off-white and near-black** tinted toward the subject, rather than pure white and black.
- **Space only from 8, 16, 24, 40, 64, 96.** Separate by space, not by rules.

## Character sets that hold together

| Character | Ground | Type | Corners | Motion |
|---|---|---|---|---|
| Printed matter | Paper tones, one ink | Serif 400, sans for controls | 0–4 | Colour change only |
| Precise tool | Near-black in four steps, hairlines | Sans 400–500, mono labels | 6 and 12 | 150ms, no travel |
| Technical catalogue | Grey-white, column lines | Very light sans at small sizes | 0 | None, on purpose |
| Cinema | Black, picture edge to edge | Light sans, large | 0 or 2 | `(.19, 1, .22, 1)`, .8–1.25s |
| Museum of objects | Mid grey, objects without frames | One weight, one family | Round tags only | Objects turn or can be held |
| Friendly drawing | White, two flat colours | Rounded sans 700 | 12 with a 2px outline | Springs, on the drawings only |

## The screenshot is evidence

Say what it proves (speed, result, a workflow) and crop to that. The headline stays the loudest thing. Use real or plainly marked sample data; invented customers, ratings and figures are never acceptable.
