// Checks the key from the setup pop-up (passed in RS_NEW_KEY, never as an argument) and saves it to .env.
import { writeEnvVar } from "./lib/env.mjs";
const key = (process.env.RS_NEW_KEY || "").trim();
if (!key) process.exit(1);
const ok = async (p) => (await fetch(`https://api.elevenlabs.io${p}`, { headers: { "xi-api-key": key } })).ok;
if (!((await ok("/v1/user")) || (await ok("/v1/models")))) { console.error("✗ ElevenLabs did not accept that key"); process.exit(1); }
writeEnvVar("ELEVENLABS_API_KEY", key);
console.log("✓ ElevenLabs key saved");
