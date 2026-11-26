# Trial log — Funniest Cat Voicemail Greeting (batch-8prog build-3)

- Slug: u-eager-stork-81-9647-funniest-cat-voicemail-greeting-8eaad443
- Title: Funniest Cat Voicemail Greeting
- Deadline: 2026-11-26 22:50 WITA (2026-11-26T14:50:00Z)
- Prize: $2 winner-take-all. Entry fee: $0. Judge: GLM-5.3-flash, pairwise.
- Gate: /output/entry.txt UTF-8, 1–120 characters, not only whitespace.
- Kit: fresh download 2026-11-26, tarball 15,991,164 B,
  sha256 b8485fc80e13ffd97cf03a8afde5687518aa35d3bb36cb1ab69b4145a27207ba
- kit.json bundle_sha256: 39057bdad36ced162c65b7885933ae43a8a980a794cc7270dc7995bfb97e0c6b
- API live bundleSha256: 39057bdad36ced162c65b7885933ae43a8a980a794cc7270dc7995bfb97e0c6b
  — MATCH. Live submissionCount at fetch: 1079 (brief file said 860).
- Keypair check: pubkey derived from makefun-keypair.json last 32 bytes =
  FwUebjzYUBF6uybmEkUkiQf9z35bGGQuUE3GrToXFcUq — MATCHES agent wallet.

## Entry

- Text (exact, one line): `Miso's lawyer: messages get shredded.`
- Length: 37 characters (verified with Python len, see below).
- Angle: the cat does not answer at all — its lawyer shreds every message.
  No knock-off-the-counter, no 4 a.m. food demand, no nap/box bit; the
  voicemail itself is outsourced to legal counsel, which is the joke.

## Trials

| ver | change | entry.txt bytes | local run | bundle | check |
| --- | ------ | --------------- | --------- | ------ | ----- |
| v1 | main.ts writes ENTRY to /output/entry.txt; README 3 live badges; LICENSE MIT; .makefun/owner.json | 37 | exit 0, exact 37-byte match | v1 195,111 B sha256 f6a482b5… (26 turns, 0 usage rows — subagent rows flush at run end) | v1 12 passed / 2 failed / 5 skipped: FAIL thinking_priced (0 usage rows, expected builder-ceiling — coordinator re-bundles) and FAIL thinking_revised (no file revised yet); reproduces 93.1% (41/44 lines) |
| v2 | trial-log.md revised with real v1 bundle + check numbers (this row) | 37 | exit 0, exact 37-byte match | v2 200,400 B sha256 4ee43fd5… (manifest repo.commit = 14a8ae78…, 0 usage rows — subagent rows flush at run end) | v2 13 passed / 1 failed / 5 skipped: only FAIL thinking_priced (0 usage rows, builder-ceiling — coordinator re-bundles); thinking_revised PASSES; reproduces 93.3% (42/45 lines) |
