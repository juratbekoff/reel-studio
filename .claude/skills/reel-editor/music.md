# Music and sound

## Always ask first

In the brief: "Do you have a track for this? If not, what mood: energetic, calm, dramatic, funny?"

## Where the music comes from, in this order

1. **Their track.** Use it. Save it to `music/tracks/<clean-name>.mp3`.
   - Commercial songs (artists, labels, karaoke versions of real songs): warn once, plainly: "Instagram may mute
     a reel with this song, which would also mute the voice. The music-free copy lets you add it from
     Instagram's library instead." Then use it if they still want it.
2. **Their saved music.** `music/tracks/*.json`: pick by mood, tempo and the notes from earlier use.
3. **Royalty-free stock** matching the mood. Check the track page says no Content ID registration. Pages that
   block scripts must be opened in the browser like a person. Write the source URL and licence in the track's
   `.json`.
4. **Generated music** only if they say yes to it, and only after 1–3 fail. It usually sounds cheap.

## Placing it

- `./rs music analyze music/tracks/<track>` once per track: writes `<track>.json` with the beat start, tempo and
  loud sections. Add `mood`, `source`, `license`, `contentIdRisk` and notes in that file.
- **Start on the beat:** if the track has a quiet intro (`quietIntro: true`), set `data-media-start` to its
  `beatStart` so the music is full from frame 0. Never a fade-in at the start.
- **Level:** `./rs music level --voice assets/voice.mp3 --track <track> --skip <beatStart>` gives the
  `data-volume` that puts the music 12 dB under the voice. Use it. Over a quiet track or for a hype part with no
  voice, raise it on purpose for that part only.
- **No pumping:** keep the music level steady under speech. Don't duck and swell between sentences unless the
  style asks for it.
- **The ending:** fade out over the last 1.5–2 s, or end on a musical phrase that lines up with the last word.
- **The audio element:** music must be `<audio id="music" ...>` (the render tool removes exactly this element for
  the music-free copy). Voice is `<audio id="voice" ...>`. SFX each get their own `id`.

## After use

Add the project to the track's `usedIn` and any feedback to its `notes` ("good for hooks", "too slow for
tutorials", "they loved it"). Next time, this is how you pick.

## Sound effects

`music/sfx/`. Only on visible actions (tap, pop-in, counter tick, swipe the viewer sees). 18–24 dB under the
voice, short, never the same sound back to back. No generic whooshes on transitions.
