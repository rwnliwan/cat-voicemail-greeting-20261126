import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one voicemail greeting as recorded by Miso the cat.
// Exactly 37 characters, one line, no trailing newline.
const ENTRY = "Miso's lawyer: messages get shredded.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
