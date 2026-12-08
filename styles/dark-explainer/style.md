# Style: dark-explainer

Measured from a viral Uzbek explainer reel (noisewhy reel-02). A presenter character explains while bold
words and simple icon scenes appear above them, captions appear word by word.

## What makes it this style
- Near-black stage with a faint warm glow; everything else is white type and one coral accent.
- A 3D cartoon presenter bottom-left who changes pose on the beats of the script (think → shocked → point…).
- One idea per scene in the top band, built from a big word or number, a label and one icon or tag.

## Canvas
- 1080×1920, 30 fps. Background `#07080B`, radial glow `rgba(255,77,46,0.10)` 900×700 at 50% 34%.

## Type (Inter, bundled)
- Big number: 180 px, 900, tracking −0.04em, tabular figures
- Scene title: 118 px, 900, uppercase, tracking −0.03em
- Label: 34 px, 700, uppercase, tracking +0.08em, `#8B8F98`
- Tag: 44 px, 900, uppercase, white on `#FF4D2E`, radius 14, padding 12×26, rotated −3°
- Captions: 64 px, 900, white, tracking −0.015em, line-height 1.12

## Captions
- ≤ 5 words per group, split at punctuation or a pause ≥ 0.15 s; one group on screen at a time.
- Band: y 1040–1240, centred, x 90–990. Each word appears when said: opacity 0→1, y 14→0, scale 0.94→1,
  0.14 s `power3.out`. Group exits 0.1 s `power2.in`.
- Highlight: coral box (radius 12, padding 0 14 4) on 1 meaning word per 2–3 groups.

## Layout
- Scene band: x 120–960, y 300–960, content centred, gap 28.
- Presenter: 740 px tall, left −20, bottom −20, blended with `lighten` (character art on pure black), bottom
  18% faded out. Head top ≈ y 1200, never under a caption.

## Motion
- Scene elements: `up` (y 40→0, 0.4 s `power3.out`), `pop` (scale 0.88→1, 0.32 s `power3.out`),
  `stamp` (scale 1.35→1, rotate −6→−3°, 0.24 s `power4.out`), `strike`/underline (scaleX 0→1, 0.28 s
  `power2.inOut`), `count` (number roll, `power2.out`, 1.5–2.6 s).
- Each element enters on the word it belongs to (`data-word`).
- Scene exit: whole band y 0→−24 + fade, 0.18 s `power2.in`, at the scene's end.
- Presenter: pose crossfade 0.18 s on the pose change + a 1.025× nudge; idle bob −10 px, 1.4 s `sine.inOut`.

## Pace
- New scene every 2–4 s, new element inside a scene every 0.8–1.5 s, a pose change every 3–6 s.
- Frame 0: the first scene's main element (number, word) already on screen, no entrance.

## Colour
- `#07080B` bg, `#FFFFFF` ink, `#8B8F98` muted, `#FF4D2E` accent (tags, highlights, strikes, accent icons only).
- Brand override: swap `--accent` for the brand colour; never add a second accent.

## Sound
- Voice at full level; music 12 dB under it, starting on the beat at frame 0; no whooshes.
- Optional SFX: a soft pop on `stamp`, a tick on `count` (−20 dB under voice).

## Presenter art
- Magnific: one character sheet first, then each pose with the same prompt base ("3D Pixar-style cartoon,
  <character>, waist-up, centred, pure black background #000000, soft studio key light"), 1024×1536 or larger.
- Poses that work: think, explain (open hands), point (up), shocked (hands on cheeks), facepalm, wave.
- Keep the character consistent; reuse the project's poses across videos.
