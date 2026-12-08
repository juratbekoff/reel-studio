# Style: story-cards

Measured from noisewhy reel-01: a calm, editorial "story" look. Real reel covers as cards on a cream page, a
serif headline, chunky yellow sticker labels for the key claims, ink captions.

## What makes it this style
- Paper-like cream page and serif headline: feels like a magazine, not an ad.
- Real reel covers as physical cards (white border, soft shadow) that move like objects.
- Claims as yellow stickers with a hard ink shadow and a coral asterisk.

## Canvas
- 1080×1920, 30 fps. Background `#EEEDE9` with a `#F6F5F2` radial lift at 50% 38%.

## Type
- Headline: EB Garamond 76 px, 500, −0.01em, ink `#141414`, centred
- Card name: EB Garamond 46 px, 500
- Sticker: Inter 58 px, 800, −0.015em; yellow `#FFD43B` (or white) plate, 3 px ink border, radius 14,
  hard shadow 6 px 6 px ink, rotated −1.5°; coral asterisk 64 px at the top-left corner
- Captions: Inter 56 px, 700, ink, ≤ 4 words, band y 1090–1240, highlight = yellow box radius 10

## Cards
- Reel cover 330×586 (large 400×711), radius 26, 8 px white border, shadow `0 28px 60px -24px rgba(20,20,20,.35)`.
- Play count bottom-left: white 30 px 700 with a play triangle, counts up on the number's word.
- Covers are real frames from the person's reels (or their stock), never AI-looking people.

## Motion
- `drop` a card in (y −50→0, rotate 4→0°, 0.42 s `power3.out`); `shift` the cards already there to make room
  (0.45 s `power3.inOut`).
- `sticker` slap (scale 1.25→1, rotate −4→−1.5°, 0.26 s `power4.out`).
- `count` numbers `power2.out` 1–1.5 s.
- Scene exit: lift and fade 0.18 s `power2.in`.

## Pace
- A new card, sticker or number every 1–2 s; a new scene every 3–5 s.
- Frame 0: headline and the first card already on screen.

## Colour
- `#EEEDE9` page, `#141414` ink, `#FFD43B` sticker, `#FF4D2E` asterisk and small accents only, `#8A8780` muted.

## Sound
- Upbeat funk/indie track ~12 dB under the voice, steady (no ducking swells), starting on the beat.
- No whooshes or page-flip sounds. Optional soft "pop" on stickers.
