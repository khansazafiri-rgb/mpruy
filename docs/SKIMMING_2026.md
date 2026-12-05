# Skimming dan latihan satu halaman

Entry: `/catatan-pa/skimming`, inside the existing authenticated FK UNAIR access gate.

The first screen offers PA, PK, and Farmakologi. Farmakologi has a second picker for UTB and UAB. There is no combined pharmacology question list.

| Packet | Route suffix | Questions |
| --- | --- | ---: |
| Patologi Anatomi | `/pa` | 460 |
| Patologi Klinik | `/pk` | 852 |
| Farmakologi UTB | `/fk-utb` | 591 |
| Farmakologi UAB | `/fk-uab` | 409 |

Each packet renders all matching questions in one document. Practice mode reveals feedback and explanation immediately on selection. Skimming mode reveals all keys, with optional explanations and compact display. Search, topic/source/status filters, bookmarks, and per-question retries are available. Reset requires an inline confirmation and affects only the current packet.

Progress is stored in this browser and separated by account ID and packet ID. It does not change existing server-side chapter progress. Restricted storage leaves the current session usable and displays a persistence notice.

## Content and provenance

The three supplied HTML files contribute all 460 PA, 427 PK, and 1,000 Farmakologi entries, including duplicate-source pharmacology entries and the N85 question whose diagram is missing. Original pharmacology codes A–L belong to UTB; M–V belong to UAB. Reusing an explanation from another chapter never changes the exam classification.

The supplied three-page PK PDF was extracted column by column with PDFKit. All 883 question entries across 32 columns are represented in `pdfCoverage` and linked to their displayed question. Exact repetitions are merged with their source references; distinct variants remain separate. The 427 original HTML questions remain first and retain their numbering.

Explanations combine the supplied rationales, existing repository chapter content, and question-specific editorial paragraphs. Provenance and key status are retained on every entry. Additional PDF keys are inferred rather than presented as official keys. Ambiguous keys, unavailable answer combinations, missing essential images, and selected outdated clinical premises are excluded from right/wrong scoring. Existing chapter question files are unchanged.

Focused references are attached to relevant questions: CDC for typhoid/gonorrhea/syphilis, WHO for TB and malaria, NIDDK for cystatin C, NGSP for HbA1c, and KDIGO for AKI. This is a learning-bank update, not a complete independent clinical audit of every inherited question.

## Access and deployment

Question snapshots stay under private PocketBase content directories, not `apps/web/public`. The new route `/api/medcoel/catatan/{mk}/skimming/{paket}` uses the existing `pa.handle` authorization wrapper, private caching, and `Vary: Authorization`. A fixed subject/packet allowlist prevents path traversal. Existing protected image endpoints serve question figures.

Deploy both the web build and the updated PocketBase hooks/content. No database migration is required. A GitHub push alone does not update the running website.

## Validation

Run:

```sh
node --test apps/web/src/features/catatan-pa/skimmingCore.test.mjs apps/pocketbase/test/skimming.test.mjs
```

Seven tests cover completeness and PDF provenance, valid answer options and paragraph content, UTB/UAB ownership, grading exclusions, filters without pagination, account/packet storage isolation, unauthorized access before file reads, private response headers, and rejected packet paths. The PocketBase handler tests execute the real module with stubbed runtime services; they are not an HTTP integration test against a running server.

JSX syntax and an isolated React bundle were checked. A full repository build and visual browser run remain to be performed: this execution environment denied the local listener and Chromium's macOS bootstrap registration.
