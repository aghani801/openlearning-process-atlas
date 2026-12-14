<div align="center">

<img src="assets/atlas-banner.svg" alt="OpenLearning Process Atlas: One change. Every ripple." width="100%">

[**Launch the interactive workbench**](https://aghani801.github.io/openlearning-process-atlas/) · [Documentation](docs/GRAPH.md) · [Contribute](CONTRIBUTING.md) · [Security](SECURITY.md)

[![Atlas checks](https://github.com/aghani801/openlearning-process-atlas/actions/workflows/ci.yml/badge.svg)](https://github.com/aghani801/openlearning-process-atlas/actions/workflows/ci.yml)

**Local-first · MIT · Zero third-party npm dependencies**

</div>

## One change, every downstream consequence

A source policy changes. Which learning objectives, assessments, translations, screenshots, narration, captions and LMS releases need review? Atlas makes those relationships explicit. It is a vendor-neutral production planning and change-impact tool, not another course authoring system.

| Explore | What you can do |
| :--- | :--- |
| [Impact lab](https://aghani801.github.io/openlearning-process-atlas/#workbench) | Select a changed artifact, filter the review queue and inspect its shortest dependency path. |
| [Methodology planner](https://aghani801.github.io/openlearning-process-atlas/#planner) | Compose nine original planning packs, merge shared steps, assign roles and estimate dependency-ordered schedules. |
| [Revision comparison](https://aghani801.github.io/openlearning-process-atlas/#revision) | Compare JSON snapshots, including removed dependencies, and export review evidence. |

### A working example

The included fictional workplace reporting course has 32 artifacts and three target locales (French, Arabic and Spanish). Changing the source policy identifies **29 downstream artifacts**, three releases and three approval records for review. Changing only the Arabic translation limits downstream impact to that locale. These are synthetic examples, not measured production savings.

![Source change ripple diagram](assets/ripple.svg)

## Quick start

No sign-in or AI account is required. Use the [browser workbench](https://aghani801.github.io/openlearning-process-atlas/), or clone the repository with Node 22+:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run check
node cli.mjs impact < examples/impact.json
node cli.mjs compare < examples/compare.json
node cli.mjs plan < examples/plan.json
```

For a local website, serve this directory on loopback: `python3 -m http.server 8000 --bind 127.0.0.1`, then open http://127.0.0.1:8000. Do not expose this development server publicly.

## Methodology library

ADDIE, backward design, iterative prototyping, localization-first, accessibility-first, platform migration, policy updates, microlearning conversion and maintenance release. The packs are adaptable originals, not official or certified implementations. Plans record prerequisites, roles, deliverables and human review gates. Read the [methodology guide](docs/METHODOLOGIES.md).

## Build with Atlas

| Resource | Contents |
| --- | --- |
| [Graph contract](docs/GRAPH.md) | Stable IDs, provenance, edge direction and change semantics |
| [Schemas](schemas/) | JSON contract for projects |
| [Examples](examples/) | Fictional project and complete CLI inputs |
| [Engine](engine/core.mjs) | Pure JavaScript validation, impact, comparison and planning |
| [AI skill](skills/impact-review/SKILL.md) | Portable review instructions, no autonomous execution |
| [Roadmap](docs/ROADMAP.md) | 110 contribution candidates, not completed commits or user counts |
| [Security policy](SECURITY.md) | Trust boundaries and owner setup |

## Important boundaries

Atlas relies on explicitly modeled dependencies. It does not infer dependencies from native Storyline/Rise files, inspect binaries, invalidate actual releases, or grant approval. Plans assume unlimited parallel capacity and declared prerequisites. Estimates are illustrative; review cross-pack sequencing. XLIFF/ZIP parsers, platform mappings, HTTP/MCP adapters and independent accessibility/security assessments remain future work. No vendor affiliation, compliance certification or adoption claims.

Part of the independent [OpenLearning Tools](https://github.com/aghani801/openlearning-tools) ecosystem. Contributions should solve real problems and include reviewable evidence and tests. Keep client data and proprietary templates private. MIT license.
