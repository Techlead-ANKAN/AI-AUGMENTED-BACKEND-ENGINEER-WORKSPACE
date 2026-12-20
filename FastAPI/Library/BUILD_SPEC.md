# Backend Atlas — implementation and acceptance specification

## Design
Use the supplied approved WHITE reference image as the primary visual authority. Reproduce its visible shell and components as closely as practical, not a screenshot embedded as a page. Inspect the image and derive reusable CSS tokens for color, spacing, typography, borders, radii and shadows. Maintain consistent desktop layout and responsive navigation for smaller screens. Use local SVG icons and diagrams where useful; generate or create assets as needed, without inventing external assets or claiming pixel-perfect fidelity without comparison. Provide accessible contrast, focus indicators, keyboard navigation and reduced-motion support. Preserve the white default theme; only add optional dark mode if consistent with the reference.

## Information architecture
The landing page lists subjects and global search. Each subject page has a shared header, subject navigation, hierarchical collapsible sidebar, breadcrumbs, and content area. Organize topics into meaningful categories and subcategories. For FastAPI, include Overview, Core Concepts, Request Validation, Routing, Dependencies, Responses, Error Handling, Middleware, Security, Advanced Features, Testing, Best Practices and Project Usage, adapting exact labels/layout to the image. Use internal anchors and concept-level navigation. Include project usage links to the actual source path and symbol. No separate concept HTML pages.
Use reusable patterns for overview cards, signatures, parameter tables, annotated code, execution flows, examples, warnings and related concepts. Where the image uses tabs, implement working tabs with accessible state. Diagrams should explain real data/control flow. Interactive examples should teach meaningful parameter changes, validation or request flow.

## Content depth
For each detected subject, inventory actual source usage and build a coverage matrix of core, intermediate, advanced and specialized concepts. Include related useful concepts not used in projects. Examples: Python Literal, descriptors, context managers, generators, protocols; FastAPI Depends, APIRouter, Query, Path, Body, lifespan, background tasks, WebSockets, streaming, dependency overrides; Pydantic Field constraints, validators, ConfigDict, serialization; SQLAlchemy query/select, offset, limit, order_by, sessions, flush/commit/rollback, relationships, loading strategies, transactions. Distinguish legacy and modern APIs, especially SQLAlchemy 1.x vs 2.x and Pydantic v1 vs v2. Do not fabricate completeness: show coverage gaps and prioritize accurate entries over empty placeholders.
Use real project examples when available and clearly label independent illustrative examples. Avoid secrets, credentials, personal data and proprietary content not needed for learning. Link authoritative docs and record applicable versions; do not imply offline docs are bundled unless they are.

## Search — mandatory
Implement offline global search across all subject files, including title, qualified symbol, aliases, category, definition, parameter names, code identifiers and project references. Generate a local JavaScript index (e.g. assets/js/search-index.js assigning a global data object) from the canonical HTML content. Avoid runtime fetch or ES module loading that fails under file://. Support case-insensitive multi-token matching, sensible punctuation handling for symbols like db.query(), exact symbol/title ranking, partial matches, useful snippets, subject/category filters, keyboard navigation and no-results state. Results must open the correct relative subject file and anchor, expand ancestors and reveal the target even if inside a tab. Provide current-page search or filter as useful. Keep index generation reproducible (a small optional local Python script is acceptable; no build required to browse). Rebuild on content changes. Escape displayed text; do not inject untrusted HTML.

## Implementation workflow
1. Inspect workspace, approved reference image, existing library and accessible practice projects. Identify versions from manifests/lockfiles; exclude virtual environments, node_modules, secrets and generated files. If source or reference is missing, ask for its path rather than inventing it.
2. Create or preserve Library root and shared assets. Implement the white reference shell and FastAPI page first; compare against reference and refine before propagating.
3. Build content for subjects evidenced by the projects, plus useful related reference knowledge. Add other subjects as substantive coverage becomes available; no empty pages presented as complete.
4. Implement index, navigation, cross-links, search and simulations. Keep the source project untouched.
5. Validate all deliverables and report what was actually tested.

## Acceptance tests
- Open index.html directly from disk with network disabled; navigation, icons, styles and search work without a server.
- Search for Depends, Field, Literal, offset, order_by, rollback and a known project symbol where covered; verify correct deep links and matching snippets. Test empty query, mixed case, partial terms, no results and keyboard selection.
- Check every internal link and unique anchor, subject sidebar expand/collapse, tabs, browser back/forward, responsive layout and keyboard accessibility.
- Compare desktop screenshots against the supplied white image if browser tooling is available; report visual differences rather than claiming exactness.
- Check representative code examples against relevant versions when execution is possible; do not claim unrun tests passed.
- Confirm no duplicate concepts, leaked secrets, external runtime dependencies, missing assets or changes to source projects.
- Deliver a concise summary of files, subject/concept coverage, tests, limitations and next steps.

## Edition 2 acceptance additions
- Maintain the roadmap-organized home and all existing subjects/concept IDs. Expand the book independently of project ingestion.
- All six tabs must operate on the selected concept, preserving deep links and related links.
- Each entry must have an individually written walkthrough and a navigable, controllable visualization. Add input-driven models where meaningful and label them illustrative.
- The project guide must expose clickable files, build order, purpose, checkpoints, dependency relationships and concept links. The cheat sheet must include syntax, examples, outcomes, pitfalls, comparisons and revision prompts.
- Each HTTP status entry must record the triggering request, decision-making layer, configuration/diagnostics, response and specification. Historical, reserved and temporary codes must not be recommended for arbitrary use.
- Rebuild the offline index, check all links and test representative examples, including errors and bodyless responses. Keep the original practice project unchanged.
