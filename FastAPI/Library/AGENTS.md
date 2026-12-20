# Backend Atlas — permanent repository instructions

Build and maintain a personal, offline-first technical knowledge library. The user's approved white reference image is the authoritative visual design; inspect it before implementing. Preserve its layout, spacing, typography, colors, sidebar, navigation, cards, diagrams and visual hierarchy. Do not substitute a generic dashboard.

## Non-negotiable architecture
- library/ is the root. One HTML file per subject, never one per concept.
- Use index.html and subject files such as python.library.html, fastapi.library.html, pydantic.library.html, sqlalchemy.library.html, postgresql.library.html, alembic.library.html, authentication.library.html, jwt.library.html, pytest.library.html, httpx.library.html, owasp.library.html and patterns.library.html as applicable.
- Keep shared CSS, JS, images, icons and optional licensed fonts in assets/css, assets/js, assets/images, assets/icons and assets/fonts. Use relative paths. Keep assets local; no mandatory CDN, framework, backend, build step or network.
- Use semantic HTML, CSS and vanilla JavaScript. All subject content belongs in its subject HTML, with stable unique anchor IDs. A generated search index is permitted as derived metadata, not a second content source.
- Preserve existing content, IDs, cross-links and design during updates. Never overwrite source practice projects.

## Knowledge policy
Inspect actual project files, dependencies, tests and configuration (never expose secrets). Extract granular language constructs, classes, functions, methods, decorators, arguments, return values, exceptions, patterns and relationships. Include useful concepts beyond the inspected projects, from fundamentals to advanced and specialized features. Do not equate absence from a project with irrelevance.
Label concepts as Project-used, Reference-only, or both; separately indicate level and version applicability. Never claim a concept was implemented without source evidence. Cite actual relative file paths and symbols, and line ranges when reliable. Verify technical claims against installed versions and authoritative documentation where accessible; flag unverified/version-sensitive details. Do not invent APIs or project evidence.
Each concept should cover definition, purpose, when to use/not use, signature, parameters/defaults/types, return behavior, exceptions, examples, execution flow, pitfalls, best practices, related concepts, project usage (when evidenced), and sources/version where applicable. Adapt fields to the concept rather than filling irrelevant boilerplate.
Prefer concise visual explanations, annotated code, tables, diagrams and meaningful interactive simulations. Label simulations as illustrative, not live Python execution. Never present pseudocode as tested code.

## Maintenance
Read existing library and design before editing. Merge by stable concept ID; enrich rather than duplicate. Add new subject files only when warranted. Keep search index, navigation and cross-links synchronized. Preserve user edits. Report changed files, coverage, tests and unresolved issues. Follow BUILD_SPEC.md and use UPDATE_PROMPT.md for subsequent project ingestion.

## Roadmap-first rules (edition 2)
- The learning roadmap governs the taxonomy, prerequisite order and depth. Practice projects are optional evidence/case studies and never define coverage.
- Preserve the six concept-specific routes (#id, #id/components, #id/flow, #id/examples, #id/usage, #id/practices). Every concept needs its own four meaningful steps in a hidden .concept-walkthrough section.
- Provide #build and #cheat in each subject. Keep file purposes, prerequisites, checkpoints, links and dependency connections accurate; use realistic but independent project examples.
- Keep HTTP semantics separate from any framework. Use named IANA registrations, mark reserved/historic codes, distinguish protocol/intermediary/application origins, and explain each trigger, decision point and response.
- Treat browser simulations as local educational models, not running servers. Label excerpts and abridged responses. Report tests actually performed.
