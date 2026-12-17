// Deny Everything: The Cat on the Keyboard.
//
// One-frame gag, built to read at thumbnail size: a huge orange cat
// sits on an oversized keyboard, one paw still planted on the keys,
// the other raised palm-out in denial. Wide innocent eyes, a small
// caught "o" mouth, one sweat drop, and the monitor behind glowing
// with the gibberish it just typed (asdfghjkl;;;;). The picture
// ships as entry.png beside this program; it is checked against
// the gate (1024x1024 PNG, at most 1 MiB) and copied out.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const programDir = dirname(fileURLToPath(import.meta.url));
const picturePath = join(programDir, "entry.png");
const picture = readFileSync(picturePath);

const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
if (!pngSignature.every((byte, index) => picture[index] === byte)) {
  throw new Error("entry.png does not start with a PNG signature");
}
const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`the picture must be 1024x1024, got ${width}x${height}`);
}
if (picture.length > 1048576) {
  throw new Error(`the picture must be at most 1 MiB, got ${picture.length} bytes`);
}

// Runs the same from any working directory, including "/".
const outputFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputFolder, { recursive: true });
copyFileSync(picturePath, join(outputFolder, "entry.png"));
console.log(`cat on keyboard: ${width}x${height} PNG, ${picture.length} bytes`);
