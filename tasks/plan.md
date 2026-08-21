# Implementation Plan: FamilyHub Coming Soon Site

## Overview

Restructure the existing dependency-free landing page so markup, styling, and behavior have clear ownership while preserving the current design, signup flow, local preview command, and Cloudflare Pages deployment.

## Architecture Decisions

- Keep the site as plain HTML, CSS, and JavaScript because a framework or build tool would add maintenance without improving this single-page site.
- Use `assets/css` and `assets/js` for browser assets so each concern can be changed and reviewed independently.
- Keep page-specific markup in `index.html`; introduce reusable components only if the site grows beyond one page.
- Keep deployment output at the repository root so the existing Cloudflare Pages setup remains valid.

## Task List

### Phase 1: Foundation

- [x] Task 1: Inventory the current page and deployment constraints.
- [x] Task 2: Extract presentation rules into `assets/css/styles.css`.

### Checkpoint: Foundation

- [x] The page loads with its external stylesheet and retains its responsive rules.

### Phase 2: Behavior

- [x] Task 3: Extract the signup and focus behavior into `assets/js/main.js`.
- [x] Task 4: Update project documentation with the new structure.

### Checkpoint: Behavior

- [x] Email validation, mail fallback, endpoint submission, and early-access focus behavior remain intact.

### Phase 3: Verification

- [x] Task 5: Validate file references, HTML structure, and JavaScript syntax.
- [ ] Task 6: Check the rendered page at mobile and desktop widths.

### Checkpoint: Complete

- [ ] A visual browser review at all target widths remains before launch.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Asset paths break on static hosting | High | Use root-relative page paths and verify them through a local HTTP server. |
| Extraction changes behavior | Medium | Move code without rewriting it, then exercise both signup paths. |
| A framework adds unnecessary overhead | Low | Retain the current zero-dependency architecture. |

## Open Questions

- The production form endpoint and legal entity name remain product decisions outside this restructuring task.
