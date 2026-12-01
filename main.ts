// Last Words at 1 Percent: the phone's own farewell.
// The joke is bathos + accusation: the phone's death rattle is a tiny
// low-battery chime — and the owner muted that chime in 2024, so the
// phone dies unheard, exactly as the owner asked. Specific true detail
// (the low-battery alert sound, user-mutable), first-person phone voice,
// zero collision with the field's alarm-confession / 47-tabs /
// spam-call-vibration lanes.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "That little chime was my death rattle. You muted it in 2024.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} chars outside the 1-200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
