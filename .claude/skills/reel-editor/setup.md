# Setup, sign-in and updates

The person isn't technical. You run every command. They only: click "Allow" when asked, paste their ElevenLabs
key into the pop-up window, and sign in to Magnific in the browser.

## First-time setup ("set up the studio", or `./rs check` fails)

First the chat language (`CLAUDE.md` → Language): if they haven't said one, ask in the language of their
message, O‘zbekcha / Русский / English, and give every setup step below in the language they pick.

1. Run the setup for their computer:
   - macOS: `bash setup/setup.sh`
   - Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File setup/setup.ps1`
   It installs Node and ffmpeg *inside this folder* if the computer doesn't have them (no admin password),
   installs the engine, copies the HyperFrames skills, and opens the ElevenLabs key window.
2. Before the key window opens, tell them:
   > A small window will ask for your ElevenLabs key. Get it at elevenlabs.io → Developers (bottom left) →
   > API Keys → Create key → Copy, then paste it into the window and press Save.
   If they don't have an account: "Sign up free at elevenlabs.io first; tell me when you're in."
   If the window was closed or the key was wrong, run `bash setup/ask-key.sh` (Windows:
   `powershell -NoProfile -ExecutionPolicy Bypass -File setup/ask-key.ps1`) again. Never ask for the key in chat.
   If they paste a key into the chat anyway: don't repeat it; tell them to delete that key in ElevenLabs and make
   a new one for the window.
3. Magnific (below).
4. `./rs check`, then tell them: "✅ Studio ready" plus the checklist (ElevenLabs ✓, Magnific ✓, engine ✓).
   Offer to make a first reel.

Windows notes: work from a normal folder (e.g. `C:\Users\<name>\Documents\reel-studio`), not inside WSL.
If rendering is very slow, close other apps; renders on 8 GB computers run in low-memory mode by themselves.

## Magnific (required)

Magnific makes the images and characters. The studio connects to it through `.mcp.json` (already approved in the
studio settings). Each person uses their own free Magnific account: about 20 images a day.

- Test: call `magnific_start`. If it answers, note the free uses left and move on.
- If the Magnific tools are missing, or answer that sign-in is needed:
  > One step only you can do: sign in to Magnific (free).
  > 1. If you don't have an account, make one at magnific.com.
  > 2. [Click this sign-in link / the "Sign in" button that just appeared], log in, press **Approve**.
  > 3. Tell me "done".
  Use whatever sign-in link or button Claude shows for the Magnific server; if none appears, ask them to type
  `/mcp`, pick **magnific**, and choose **Authenticate**. Then test again.
- Don't continue a job without Magnific unless they say the video needs no generated images.
- Near the daily limit: say how many are left and spend them on what matters most (the character, the key shot).

## "Update studio"

`git pull` in the studio folder, then run the setup again (it's safe to re-run; it keeps their key and their
work). Tell them what's new if the pull says.

## Something broke

Read the error, fix it yourself, and only tell them what they must do. Common:
- `✗ ElevenLabs key: not accepted` → the key was deleted or the plan ran out: ask-key window again; if the plan
  is out of credits, tell them.
- A render fails on fonts or media → `cd projects/<name> && ../../rs hf check --json` and fix what it lists.
- Node or ffmpeg missing → run the setup again.
