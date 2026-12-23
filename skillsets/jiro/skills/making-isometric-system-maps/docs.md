# Noridoc: Making Isometric System Maps

Path: @/skills/making-isometric-system-maps

### Overview

- Provides an agent workflow and a self-contained browser starter for researching a project and expressing its architecture as an interactive isometric map.
- Keeps reusable rendering behavior separate from project-specific map data, so an agent copies the starter and edits the copy in the consuming workspace.
- Preserves its personal-package provenance in [@/skills/making-isometric-system-maps/nori.json](nori.json), while the profile-level [@/nori.json](../../nori.json) remains the publication gate.

### How it fits into the larger codebase

- [@/skills/making-isometric-system-maps/SKILL.md](SKILL.md) is the agent entry point: it gathers the target and interview depth, researches source paths and relationships, copies the starter, and then customizes map data and layout.
- [@/skills/making-isometric-system-maps/assets/starter](assets/starter) is copied as a unit into a consuming project. The source package remains an approved template rather than holding state for each generated map.
- [@/skills/making-isometric-system-maps/assets/starter/data.js](assets/starter/data.js) is the project-specific boundary. It describes regions, components, relationships, source breadcrumbs, and an optional ordered flow without changing the renderer.
- [@/skills/making-isometric-system-maps/README.md](README.md) records the starter's usage and provenance evidence, including a representative map grounded in pinned upstream source.
- [@/nori.json](../../nori.json) determines whether Nori publishes this package with the Clifford profile. The package-local manifest identifies the skill and its authoritative `CSRessel/skills` source but does not publish it by itself.

### Core Implementation

- [@/skills/making-isometric-system-maps/assets/starter/index.html](assets/starter/index.html) loads local styles, fonts, map data, geometry, and renderer modules directly in a browser. The starter requires an HTTP server for browser inspection but has no compilation, package installation, or build phase.
- [@/skills/making-isometric-system-maps/assets/starter/geometry.js](assets/starter/geometry.js) projects plan coordinates onto an isometric grid, derives drawing bounds and camera fits, routes relationships through orthogonal plan-space elbows, and validates the map before rendering.
- Validation rejects duplicate identifiers, unknown zones or shapes, relationships with missing endpoints or unsupported kinds, flow steps that reference unknown relationships, and unsupported themes. A validation error stops startup before the page constructs the map.
- [@/skills/making-isometric-system-maps/assets/starter/map.js](assets/starter/map.js) renders zones, nodes, labels, and relationships into SVG, then manages selection, flow progression, camera framing, theme persistence, pointer gestures, and keyboard interaction in browser memory.
- Selection and flow state are mutually reset as the reader changes modes. Theme choice persists in browser local storage; generated project data and camera state are otherwise local to the copied page.
- [@/skills/making-isometric-system-maps/assets/starter/geometry.test.mjs](assets/starter/geometry.test.mjs) exercises projection, routing, bounds, camera fitting, shape vocabulary, and invalid map-data handling without operating a browser.

### Things to Know

- Map coordinates and dimensions live in plan space; the geometry module owns their conversion into screen-space SVG positions. Source paths in component data are breadcrumbs into the mapped project, not files that the starter loads.
- The starter's example models a bounded SQLite read path. Consumers replace that example in the copied `data.js`; the reusable page, geometry, renderer, styles, and fonts remain the package baseline.
- Browser state is intentionally local: a saved theme can outlive a page reload, while selection, trace position, camera motion, and gesture tracking reset when the page is loaded.
- The renderer assumes validated identifiers and relationships after startup. This makes the validation pass the boundary between editable authoring data and interactive page state.
- Publication has two required layers: a complete package containing `SKILL.md`, and a matching dependency entry in the root profile manifest. Package-local source metadata preserves provenance across that publication flow.

Created and maintained by Nori.
