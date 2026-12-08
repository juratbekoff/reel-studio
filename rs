#!/bin/bash
# Reel Studio launcher. Runs a studio tool with the studio's own Node and ffmpeg.
#   ./rs <tool> [args]     tools: check, new, voice, transcribe, music, render, qc, export, hf
ROOT="$(cd "$(dirname "$0")" && pwd)"
export PATH="$ROOT/.runtime/node/bin:$ROOT/.runtime/node:$ROOT/.runtime/bin:$PATH"
tool="$1"; shift
if [ -z "$tool" ]; then echo "usage: ./rs <check|new|voice|transcribe|music|render|qc|export|hf> [args]"; exit 1; fi
if [ "$tool" = "hf" ]; then exec node "$ROOT/studio/node_modules/hyperframes/bin/hyperframes.mjs" "$@"; fi
exec node "$ROOT/studio/tools/$tool.mjs" "$@"
