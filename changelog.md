# Changelog

## [Unreleased]

### Added

#### Text Node — Dynamic Variables (`src/nodes/textNode.js`)
- Replaced `<input type="text">` with an auto-resizing `<textarea>` that grows/shrinks vertically as the user types
- Added `{{variableName}}` syntax parsing: any valid JavaScript identifier wrapped in double curly braces (e.g. `{{input}}`) is extracted from the text and rendered as a `target` handle on the left side of the node
- Duplicate variable names in the same text produce only one handle
- A label list below the textarea shows `← varName` for each detected variable as visual confirmation

#### Pipeline Submission (`src/api/services/pipelineService.js`)
- Replaced placeholder `fetch` implementation with a `parsePipeline({ nodes, edges })` method using the shared axios `instance`
- Posts JSON `{ nodes, edges }` to the `/pipelines/parse` backend endpoint

#### Pipeline Hook (`src/hooks/usePipeLine.js`)
- Implemented `usePipeline` hook that reads `nodes` and `edges` directly from the Zustand store
- Calls `API.pipelineService.parsePipeline` on submit and surfaces `loading` state to the caller
- On success: fires a `toast.success` notification displaying `num_nodes`, `num_edges`, and whether the pipeline is a DAG
- On error: fires a `toast.error` notification with the backend error message (uses FastAPI `detail` field when available)

#### Toast Notifications (`src/App.js`)
- Mounted `<Toaster position="top-right" />` once at the app root so pipeline result toasts render above all other UI

#### Submit Button (`src/layout/appLayout.js`)
- Wired the Submit button to `submitPipeline` from `usePipeline`
- Button is disabled and labelled `Submitting…` while the request is in flight

### Backend

#### `/pipelines/parse` endpoint (`backend/main.py`)
- Replaced `Form(...)` input with a `PipelinePayload` Pydantic model accepting `{ nodes: [...], edges: [...] }` as JSON
- Endpoint now returns `{ num_nodes: int, num_edges: int, is_dag: bool }`
- Added `is_dag()` helper using iterative DFS with white/gray/black node colouring to detect cycles in the directed graph formed by pipeline edges
- Added CORS middleware allowing requests from `http://localhost:3000`
