# Reel Studio

Make professional Instagram reels and product tutorials by chatting with Claude. You send a reference, a script
or a recording; Claude edits, adds voice, captions and music, checks the quality and sends you the video.

Works on **Mac and Windows**. No coding, no terminal.

---

## One-time setup (about 10 minutes)

You need:
- A paid Claude plan and the **Claude desktop app** → claude.ai/download
- A free **ElevenLabs** account (for voices) → elevenlabs.io
- A free **Magnific** account (for images and characters) → magnific.com

Then:

1. Open the Claude app and go to the **Code** tab.
2. Paste this message and send it:

   > I want to install Reel Studio from https://github.com/juratbekoff/reel-studio.
   > If I haven't said which language to talk in, first ask me in the language of this message: O‘zbekcha, Русский or English.
   > If I haven't said which folder to put it in, first ask me (suggest Documents or Desktop) and wait for my answer.
   > Then download it into that folder, open it, and set up the studio.

3. Claude asks which language to talk in (O‘zbekcha / Русский / English) and where to put the studio.
   Answer in plain words, e.g. "O‘zbekcha, Documents".
4. Click **Allow** when Claude asks to run things.
5. A small window asks for your **ElevenLabs key**:
   elevenlabs.io → **Developers** (bottom left) → **API Keys** → **Create key** → **Copy**, then paste it into the
   window and press **Save**. Never paste keys into the chat.
6. Claude asks you to **sign in to Magnific**: click the sign-in link or button, log in, press **Approve**,
   then tell Claude "done".
7. Claude says **✅ Studio ready**. That's it.

## Making a video

Open the Claude app → **Code** → the `reel-studio` folder, and just say what you want. Attach files right in the chat.

- "Make a reel like this reference" + the video + your script
- "Make a tutorial: how to connect Instagram" + your screen recording
- "Dark-explainer style, here's my script, energetic music"
- "Same as last time, new script: …"

Claude asks a few quick questions first (length, music, ending). Answer them, and you get the video back.

Changes are just chat: "music louder", "start on the beat", "change the first word to …". Every change is
saved as a new version, nothing is ever overwritten.

**Your finished videos are in the `exports` folder.** Each comes in two versions:
- `name_v3.mp4`: with music
- `name_v3_nomusic.mp4`: without music, for adding trending audio inside Instagram

## Styles

| Style | Look |
|---|---|
| `dark-explainer` | Dark stage, 3D cartoon presenter, bold words and icons, word-by-word captions |
| `story-cards` | Cream page, serif headline, reel cover cards, yellow sticker labels |
| `tutorial` | Your real screen in a browser frame, zoom-ins, cursor and clicks, numbered steps |

Send a reference video and say "save this as a style" to add your own.

## Music

Send your own track, or tell Claude the mood. Commercial songs work, but Instagram may mute them, so use the
`_nomusic` copy and add the song in Instagram instead.

## Updating

Say **"update studio"**. Your videos, music, brand files and settings stay as they are.

## If something goes wrong

Tell Claude what happened in plain words. It fixes setup problems itself and only asks you for what only you
can do (a new key, signing in).

---

### For the curious

- Engine: [HyperFrames](https://github.com/heygen-com/hyperframes) (HTML → video), ffmpeg, ElevenLabs (voice and
  transcripts), Magnific (images).
- Everything installs inside this folder (`.runtime/`); nothing else on your computer changes. Delete the folder
  to remove it completely.
- Rules Claude follows: `CLAUDE.md` and `.claude/skills/reel-editor/`.
