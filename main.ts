// The Internet in One Word — make.fun entry
// u-ronigrv-the-internet-in-one-word-e388f33b
//
// The entry is one word and nothing else. It has to make a comedy editor
// laugh and then nod: funny by itself, true of the whole internet (not one
// app, one site or one mood), surprising, and short enough to land in one
// beat. My word:
//
//   unhinged
//
// Every corner of the internet — the comments, the memes, the 3 a.m.
// rabbit holes, the arguments, the cat videos next to the geopolitics —
// runs on the same unhinged energy. It is the one word that covers all of
// it without naming any single part of it.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "unhinged";

// The gate refuses anything that is not UTF-8 text of 1 to 30 characters,
// not only white space — so refuse to write anything that would fail it
// instead of shipping a dead entry.
if (!/^\S{1,30}$/.test(WORD)) {
  throw new Error(`entry fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
