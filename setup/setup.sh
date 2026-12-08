#!/bin/bash
# reel-studio setup for macOS. Safe to run again. Installs everything inside this folder (.runtime/),
# needs no admin password and changes nothing else on the computer.
set -e
cd "$(dirname "$0")/.."
ROOT="$(pwd)"
RT="$ROOT/.runtime"
mkdir -p "$RT/bin"
say() { printf "\n▸ %s\n" "$1"; }

# 1. Node 22.19+ (use the computer's own if new enough, else a private copy)
need_node=1
if command -v node >/dev/null 2>&1; then
  v=$(node -p 'process.versions.node' 2>/dev/null || echo 0)
  node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>22||(a===22&&b>=19)?0:1)' && need_node=0
fi
if [ -x "$RT/node/bin/node" ]; then need_node=0; fi
if [ $need_node = 1 ]; then
  say "Installing Node 22 into the studio folder"
  arch=$(uname -m); [ "$arch" = "x86_64" ] && arch=x64
  ver=$(curl -fsSL https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt | grep -o "node-v22[0-9.]*-darwin-$arch.tar.gz" | head -1)
  curl -fsSL "https://nodejs.org/dist/latest-v22.x/$ver" -o "$RT/node.tgz"
  mkdir -p "$RT/node" && tar -xzf "$RT/node.tgz" -C "$RT/node" --strip-components=1 && rm "$RT/node.tgz"
fi
[ -x "$RT/node/bin/node" ] && export PATH="$RT/node/bin:$PATH"
export PATH="$RT/bin:$PATH"
say "Node $(node -v)"

# 2. Engine (HyperFrames) and, if the computer has no ffmpeg, a private ffmpeg
say "Installing the video engine"
(cd studio && npm install --no-fund --no-audit --loglevel=error)
node studio/tools/setup-runtime.mjs

# 3. HyperFrames skills for Claude
node studio/tools/install-skills.mjs

# 4. ElevenLabs key (pop-up window; the key never goes into the chat)
if [ -z "$RS_NO_PROMPT" ] && ! node studio/tools/check.mjs --key-only >/dev/null 2>&1; then
  say "Asking for the ElevenLabs key"
  bash setup/ask-key.sh
fi

# 5. Final check
node studio/tools/check.mjs
