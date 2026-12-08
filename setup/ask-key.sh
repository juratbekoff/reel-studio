#!/bin/bash
# Shows a small macOS window that asks for the ElevenLabs key and saves it to .env.
cd "$(dirname "$0")/.."
msg="Paste your ElevenLabs API key.

Get it at elevenlabs.io → Developers → API Keys → Create key → Copy."
for try in 1 2 3; do
  key=$(osascript -e "text returned of (display dialog \"$msg\" default answer \"\" with hidden answer with title \"Reel Studio\" buttons {\"Cancel\", \"Save\"} default button \"Save\")" 2>/dev/null) || { echo "cancelled"; exit 1; }
  key=$(printf "%s" "$key" | tr -d '[:space:]')
  [ -z "$key" ] && continue
  PATH="$(pwd)/.runtime/node/bin:$PATH" RS_NEW_KEY="$key" node studio/tools/save-key.mjs && exit 0
  msg="That key did not work. Check it and paste it again.

elevenlabs.io → Developers → API Keys → Copy."
done
exit 1
