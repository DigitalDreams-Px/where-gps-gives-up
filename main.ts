// GPS, defeated: it stopped recalculating and started confessing.
// One line, no reroute — the destination was a ditch all along.
import { mkdirSync, writeFileSync } from "node:fs";

// The one line a GPS says out loud at the moment it finally gives up.
const line = "You have arrived. It's a ditch. I did this on purpose.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
