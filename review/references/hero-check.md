# Hero check

`node scripts/check-hero.mjs <page> <folder> "<action selector>"` measures overflow, errors, action, contrast, early headline and stillness, and saves the pictures. It cannot judge what follows below, nor letters drawn in a canvas.

Look at pictures, not at the code. Three screenshots are the minimum: desktop 1440×900 finished, desktop about 300 ms after load, phone 375×812. Add the middle and end of any scroll scene.

## Stop and repair

- [ ] Sideways scrolling at 375
- [ ] Errors in the console, a picture or font that did not load
- [ ] White or black flash before the picture
- [ ] Text under 4.5:1, or headline under 3:1, at the brightest frame behind it
- [ ] Main action below the first screen on a phone, or covered so that it cannot be clicked
- [ ] Name or headline drawn in a canvas or carved into a picture: letters under 3:1 against the ground beside them, also on the phone
- [ ] Headline invisible in the early screenshot
- [ ] Letters cut at the top or bottom: test with "Ğ İ ş ç g" in the real typeface
- [ ] With reduced motion: anything still moving, a film in the network list, or an empty area where the scene was
- [ ] Anything invented: customers, numbers, reviews
- [ ] A note to the owner visible on the page, or a link to a section that does not exist

## In the order the eye works

1. **Message.** Read only the headline and button. Is it clear what this is and for whom?
2. **Clutter.** Remove one thing. If nobody misses it, leave it out: label above the headline, badge, second button, scroll hint.
3. **Typeface.** Chosen for this subject, or merely the default?
4. **Size.** Is the headline (or the product, in layout 3 or 5) the largest thing at 1440? Does it break in sensible places at 375, 768 and 1440?
5. **Picture.** Does it prove the claim? Is the phone crop on the subject?
6. **Layout.** One clear first point for the eye. Does the page visibly continue below?
7. **Header.** Quieter than the headline, readable over the picture.
8. **Loading.** Useful without the heavy part. A loading screen only when it shows real progress, and never over the headline.
9. **Entrance.** Finished by 1.2 seconds, one leader. Watch it slowed to a tenth.
10. **Swap test.** Put another product's name in. If the page still fits, go back to the direction.

## States worth opening

Hover, keyboard focus on every link and button, pressed, a headline twice as long, 200% zoom, slow network, WebGL off, back to the page after a tab switch.

## Heavy parts

- Off the screen or in a background tab it stops.
- Cost measured on an ordinary laptop with built-in graphics, not only on a fast one: under 8 ms per frame.
- Transfer of the first screen measured: under 2 MB.
- It can be deleted and the hero still works.

Report honestly which browsers and devices were tried. Headless Chromium says nothing about Safari or a real phone.
