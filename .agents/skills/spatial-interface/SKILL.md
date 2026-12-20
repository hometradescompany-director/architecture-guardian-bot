---
name: spatial-interface
description: Interaction doctrine for infinite canvases, maps, graphs, spatial editors and nested visual systems. Use before changing pan/zoom, touch gestures, node interaction, semantic zoom, camera behavior, canvas performance, navigation depth, or map-like UI.
---

# Spatial Interface

Build spatial interfaces to the interaction standard users expect from modern maps and professional visual editors. A beautiful canvas that misses taps, fights pinch gestures, loses context during zoom, or stalls under load is not finished.

## Core principle

**The camera is part of continuity.** Movement through a system must preserve orientation, ancestry and context. Zoom is not merely scale; it may change the appropriate representation while the underlying identity remains stable.

## Before changing code

Inspect the existing canvas, node model, edge model, camera/viewport state, gesture handlers and persistence path. Reuse existing mechanisms where sound. Do not create a second canvas engine or parallel graph truth merely to add an interaction.

## Interaction invariants

- A deliberate tap/click produces visible feedback immediately and performs the intended action once.
- Distinguish tap from drag with a small movement/time threshold. Do not require repeated taps because event layers are competing.
- Mouse-wheel/trackpad zoom, pinch zoom and pan are smooth and predictable.
- Touch gestures must not conflict with node dragging, page scrolling, browser zoom or each other.
- Preserve the point under the pointer/fingers while zooming where practical.
- Dragging an object must not accidentally pan the world; panning the world must not accidentally activate an object.
- Every interactive control has a usable touch target on mobile.
- Keyboard and accessibility affordances remain available where relevant.
- Show immediate local feedback for actions whose durable result is asynchronous.

## Camera continuity

Support navigation through nested systems without pretending the rest of the world vanished.

- Preserve breadcrumbs/ancestry and a reliable way to return.
- Keep stable object identity across lenses and zoom levels.
- Descending into a holon changes focus, not canonical ownership.
- Ascending restores broader context without arbitrary camera jumps.
- A focused object may show inner, lateral and outer context simultaneously when useful.
- Camera state should be serialisable/restorable when the product requires durable sessions.

## Semantic zoom and level of detail

Do not render the same representation at every scale.

- Far: clusters, names, standing, major relationships.
- Mid: typed nodes, important edges, status and summary.
- Near: detailed cards, controls, provenance, editable fields.
- Very near / entered: focused workspace for the selected holon.

Use level-of-detail, clustering, selective edge rendering, culling or virtualization so logical graph size is not equal to simultaneous DOM/render load. Avoid tiny unreadable text masquerading as semantic zoom.

## Graph and truth discipline

The canvas is a projection over durable domain truth, not the truth merely because it is visible.

- Nodes require stable identity.
- Relationships are typed.
- A suggestion is not an accepted relationship.
- Capturing an idea is an event; promoting its standing is a separate state transition.
- Preserve provenance and supersession rather than silently rewriting history.
- Different lenses may reveal different attributes without duplicating canonical objects.

## Performance bar

Optimise perceived interaction first, then measured throughput.

- Keep pointer/gesture loops lightweight.
- Avoid state updates that rerender the whole graph on every pointer movement.
- Batch or defer expensive derived work outside critical interaction frames.
- Measure large-graph behavior rather than assuming a small demo scales.
- Prefer progressive detail over blocking the interface.

## Verification

For every spatial change, test at minimum:

1. single tap/click;
2. node drag;
3. canvas pan;
4. wheel/trackpad zoom;
5. pinch zoom on touch;
6. repeated enter/exit of nested context;
7. save/reload camera and graph state when persistence exists;
8. a materially larger graph than the default demo.

Report what was directly verified, what remains browser/device-dependent, and any known interaction conflicts. Do not call an interaction "smooth" based only on visual appearance in one desktop preview.

## Build cadence

Implement the smallest transition that can be proved. Preserve current working behavior, change one bounded interaction layer, test it, then continue. Do not combine a graph rewrite, persistence migration, visual redesign and AI feature expansion in one turn unless the task genuinely requires them.

## Foundry structural additions (derived, not source)

The subsections below were added by Skills Foundry on 2026-12-15 to satisfy `docs/conventions/skill-authoring.md`. They are derived from the procedure above. They are not part of the authored source text, and they are not observed execution evidence: no run of this skill is recorded here.

### Worked example (synthetic)

Synthetic illustration only; no real product, device or measurement is described.

1. **Request.** "Pinch zoom on the graph canvas also drags nodes on phones."
2. **Inspect first.** The existing canvas, camera state and gesture handlers are read. One pointer handler serves both node drag and world pan, with no tap or drag threshold. No second canvas engine is introduced.
3. **Smallest provable transition.** Only the gesture layer changes: a movement and time threshold separates tap from drag, a second pointer cancels a pending node drag, and zoom keeps the point under the fingers. Graph truth, persistence and visuals are untouched.
4. **Verify.** The eight checks in the Verification section are run. Pinch zoom on a real touch device is listed as device-dependent if only a desktop preview was available.
5. **Report.** The report states what was directly verified, what remains browser or device dependent, and any remaining interaction conflict. It does not call the interaction "smooth".

### Pressure test

- Was "smooth" concluded from appearance in one desktop preview?
- Does the change create a second canvas engine or a parallel copy of graph truth?
- Does zooming only scale the same representation into unreadable text?
- Was the change exercised on a materially larger graph than the default demo?
- Does a pointer-move handler now rerender the whole graph?
- Did a suggestion become an accepted relationship without a separate state transition?

### Stop conditions

- The existing canvas, node model, camera state or gesture handlers have not been inspected: stop and inspect before changing code.
- The change would need a second canvas engine or a parallel graph truth: stop and report instead of building it.
- The task bundles a graph rewrite, persistence migration, visual redesign and feature expansion without genuinely requiring them together: stop and reduce it to one bounded interaction layer.
- Touch or device behavior cannot be verified in the available environment: report it as unverified rather than claiming it works.
