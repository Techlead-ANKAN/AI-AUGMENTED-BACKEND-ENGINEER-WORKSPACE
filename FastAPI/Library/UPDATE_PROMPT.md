# Future Codex task — ingest another project

Read AGENTS.md and BUILD_SPEC.md, then inspect the existing library and the new project I identify. Preserve the approved white design and one HTML file per subject.

Inventory new symbols, parameters, methods, patterns, versions and project evidence. Compare with existing concepts using stable IDs and aliases. Enrich existing entries with new project examples, connections and insights; add genuinely new concepts to the appropriate subject HTML. Add a new subject only if needed. Include useful related reference-only concepts, clearly labeled. Never duplicate entries, remove valid older knowledge, invent project usage or expose secrets. Update navigation, links and the offline search index. Run relevant acceptance tests and report additions, enrichments, new subjects, tests and unresolved gaps. Do not change the source project.

## How to update this edition

- Keep the lowercase `library/` directory. Each subject stores its entries as HTML articles inside `#catalog`. Copy a nearby article and give it an unused ID, group, level, short description and searchable aliases. Keep the first paragraph as a plain introduction.
- Use `details.evidence` for a verified excerpt with file and line numbers. Use `p.evidence` for an identified follow-up snippet. Label any inferred examples as illustrations. Never copy secrets or include virtual environments.
- The shared script builds each subject's navigation from the articles. Its icons and labs maps define how a new subject appears. Overview cards use data-links and the four flow buttons use data-go.
- From inside `library/`, run `python assets/js/build_search_index.py` after changing content. Open `index.html` directly, press Ctrl+K and verify the edited entry and related links. No Python process is needed for reading.
- Preserve the Roboto font license embedded in atlas.css. Test changes against fastapi.library.html at 1212 × 919 and 390 × 844.

## Reference scope

This edition combines the supplied InventoryAPI snapshot with later learning examples shared in chat. Source excerpts show selected lines. The project snapshot predates the later list, sort and validation work. Signature tables reflect the versions printed in each table. Main version badges describe the intended topic family. Examples are focused fragments with surrounding imports, models or setup sometimes omitted. The browser simulations illustrate behavior using local data. Only the linked external documentation needs network access.

## Edition 2 update rule
Preserve the roadmap-first hierarchy and six concept-specific tabs. New entries must include their own walkthrough, implementation context, expected outcome, common mistake, applicable sources and related links. Update the subject workflow, comparisons and cheat sheet where relevant. Treat project snippets as optional evidence rather than prerequisites for adding core backend knowledge.
