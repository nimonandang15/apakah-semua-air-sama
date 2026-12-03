import * as fs from "node:fs";

// One-line answer, in Indonesian, to "Apakah semua air sama?" — is all
// water the same, and why? The joke is the label: rain falls free while
// a Rp5 ribu bottle claims mountain spring water, and the kitchen tap
// writes a bill instead. Concrete nouns, a quoted label, a parallel
// turn — the water is not what differs, the story on the label is.
const text =
  "Tidak — hujan turun gratis, Aqua Rp5 ribu: labelnya menulis \"mata air pegunungan\", keran dapurku menulis tagihan.";

// Gate: one line, 1-140 characters, UTF-8, not only whitespace.
// The line is 113 characters; the em dash is 3 bytes in UTF-8, so the
// file is 115 bytes. The gate counts characters, not bytes: node
// text.length (113) is authoritative, wc -m under a C locale counts
// bytes (115) instead.
if (text.length !== 113) {
  throw new Error(`Expected the 113-character answer, got ${text.length}`);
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
