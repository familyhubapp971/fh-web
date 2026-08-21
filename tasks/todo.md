# Website Restructure Tasks

## Task 1: Extract site styles

**Description:** Move the embedded CSS into a dedicated browser asset without changing the visual design.

**Acceptance criteria:**

- [x] `index.html` references `assets/css/styles.css`.
- [x] All existing responsive, focus, and reduced-motion rules remain present.

**Verification:**

- [x] The stylesheet request returns successfully through the local server.
- [ ] The page retains its layout at 320px, 768px, 1024px, and 1440px.

**Dependencies:** None

**Files likely touched:** `index.html`, `assets/css/styles.css`

**Estimated scope:** Small

## Task 2: Extract site behavior

**Description:** Move the embedded JavaScript into a deferred script while preserving signup and focus behavior.

**Acceptance criteria:**

- [x] `index.html` loads `assets/js/main.js` with `defer`.
- [x] Invalid email, email-client fallback, successful submission, and failed submission states remain implemented.

**Verification:**

- [x] JavaScript syntax validation passes.
- [ ] The early-access button focuses the email field.

**Dependencies:** Task 1

**Files likely touched:** `index.html`, `assets/js/main.js`

**Estimated scope:** Small

## Checkpoint: Working page

- [x] HTML and referenced assets return HTTP 200 locally.
- [x] There are no missing local asset references.

## Task 3: Document the structure

**Description:** Update the README so contributors understand where content, styling, and behavior live.

**Acceptance criteria:**

- [x] The repository tree and file responsibilities are documented.
- [x] Preview and deployment instructions remain accurate.

**Verification:**

- [x] Every documented path exists.

**Dependencies:** Tasks 1 and 2

**Files likely touched:** `README.md`

**Estimated scope:** Small

## Checkpoint: Complete

- [x] The site remains dependency-free and directly deployable.
- [ ] All restructuring checks pass.
