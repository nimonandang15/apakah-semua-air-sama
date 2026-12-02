import * as fs from "node:fs";

// One-line answer, in Indonesian, to "Apakah semua air sama?" — is all
// water the same, and why? The joke is the price tag: rain falls free
// from the sky while bottled water sells for Rp5 ribu, so the water
// itself is not what differs — the difference is the audacity of
// selling the sky. A concrete price plus a poetic twist.
const text =
  "Tidak — air hujan turun gratis, air mineral dijual Rp5 ribu: yang beda bukan airnya, tapi keberanian menjual langit.";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// The line is 116 characters; the em dash is 3 bytes in UTF-8, so the
// file is 118 bytes. The gate counts characters, not bytes.
if (text.length !== 116) {
  throw new Error(`Expected the 116-character answer, got ${text.length}`);
}
if (text.length < 1 || text.length > 140) {
  throw new Error(`Expected 1-140 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
