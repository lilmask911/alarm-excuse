// Alarm-excuse entry: mornings are an open relationship.
// Running this writes the alarm clock's excuse to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ALARM_EXCUSE =
  "I didn't ring because you snoozed nine times yesterday; I assumed mornings were an open relationship.";

function checkAlarmLine(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`alarm excuse must be 1-160 chars, got ${text.length}`);
  }
}

checkAlarmLine(ALARM_EXCUSE);

const snoozeDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(snoozeDir, { recursive: true });
const targetFile = join(snoozeDir, "entry.txt");
writeFileSync(targetFile, ALARM_EXCUSE + "\n", "utf8");
console.log(`alarm excuse delivered (${ALARM_EXCUSE.length} chars)`);
// Ring once here, since the clock itself refused to.
console.log(ALARM_EXCUSE);
