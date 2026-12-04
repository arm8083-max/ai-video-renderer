---
name: director-protocol-v3
description: Produce and publish bespoke 15–30 minute technology films from supplied scripts using the repository's current Director Protocol v3 package, including exact word synchronization, exact-subject sourcing, film-specific Remotion scenes and overlays, anti-template validation, full master QA, and private YouTube delivery. Use for every new video in the ИИ Видео project unless the user explicitly selects another saved workflow.
---

# Director Protocol v3

The canonical package is `director-protocol-v3/` at the repository root. Locate the repository before production; if the package is missing, stop before creative work and report that the protocol is not installed.

1. Read `director-protocol-v3/AGENTS.md` completely before planning.
2. Read each stage document completely at the moment `AGENTS.md` routes to it. Before designing or coding any scene or overlay, also read `docs/09_infographic_style.md` completely. Do not substitute memory, summaries, or previous-film code.
3. Treat the user's script as locked unless the user explicitly requests writing or editing it.
4. Build a new film-specific direction, source plan, scene design, Remotion source, motion grammar, and transition logic. Reuse infrastructure and low-level utilities only.
5. Run `tools/check_assets.py` and `tools/validate.py` exactly as documented. Never lower or bypass thresholds. A failed gate requires changing the production work rather than changing the validator.
6. Do not begin the final render until required gates, representative styleframes, and the animatic review are approved.
7. Complete the master QA and private YouTube publication requirements in `docs/06_qa_publish.md`, including packaging and verification.

The package takes precedence over older project video conventions when they conflict, while explicit instructions from the user for the current film still take precedence.

