# MMC / Editorial design exploration

This candidate applies the chosen A (Editorial Deco) by default and retains B (Industrial Deco) through the Edition selector. It changes the actual portfolio header, graph palette, cards, and accessible list; graph nodes and relationships still come from GRAPH. The graph retains all nodes, with an Overview toggle (default on mobile) that hides secondary/leaf nodes until expanded. No new dependencies are needed beyond the existing Cytoscape/Cola ones.

Design references:
- [BioShock / 2K](https://store.2k.com/es/game/buy-bioshock-legacy-collection): Rapture's Art Deco identity inspired restrained brass, architectural vertical lines and stepped borders, not game artwork.
- [Fallout retrospective / Bethesda](https://www.youtube.com/watch?v=LKEQz-h2j6Y): analog retrofuture presentation inspired technical captions and panel organization, not a Pip-Boy replica.
- [Limelight](https://github.com/google/fonts/tree/main/ofl/limelight): used in headings; locally bundled SIL OFL font.
- [Poiret One](https://github.com/google/fonts/tree/main/ofl/poiretone): alternate geometric Deco display direction; useful for large labels only.
- [Josefin Sans](https://github.com/google/fonts/tree/main/ofl/josefinsans): 1920s geometry as a softer follow-up direction.
- Space Grotesk preserves continuity for smaller interface headings; system font for body. Fonts are not game assets.

Brand logo images are approval-stage sketches: Artdeco MN-inspired for A, SF Americana Dreams Upright for B. Before publishing, verify commercial usage rights and finish the selected mark. Existing repo visual-brand rule was superseded for this local exploratory candidate by Marc's explicit direction A (B retained). Repo's privacy, accessibility and reduced-motion priorities remain. No private client data added.

Preview from repository root: `python3 -m http.server 8000`; open http://localhost:8000. Load the graph and select Editorial/Industrial; use Graph/List and keyboard arrows, focus and skip link.

Offline dependency delivery: exact existing versions (Cytoscape 3.34.0, WebCola 3.4.0, Cytoscape-Cola 2.5.1) are now served locally from assets/vendor with their respective license notices. The CDN links were replaced without changing library versions. No network is needed for the graph itself. External links still require Internet access.

## Overview viewport regression

The Overview guide rings are rendered relative to the hub and primary-node radius, using Cytoscape's current pan and zoom. The outer corner frame stays fixed to the graph panel; its height is the actual remaining viewport after the wrapping header, with a minimum height for narrow/short screens. Overview nodes are not individually draggable so the radial arrangement stays intact; panning/zooming and full-graph node dragging remain supported. Pointer leave, background tap, pan/zoom and window blur clear stale hover emphasis. Returning from List uses the same fit policy as opening Overview.

Optional offline Chromium smoke test (no runtime dependency added):

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/overview_viewport.py
```

Set `CHROMIUM_EXECUTABLE` if supplying a compatible Chromium binary, and `OVERVIEW_SCREENSHOTS` to save local visual evidence. The test checks ring center/radius after pan and zoom, viewport/frame sizing, hover clearing, List/Graph and detail closure, and full-graph restoration at four desktop/mobile viewport and theme/motion combinations.

## Project gallery and technical artwork

The four public-repository posters link directly to the original GitHub repositories and switch with the Edition selector. The five existing framework SVGs retain all their original text, nodes and connections, with a warmer Editorial palette, angular framing and an Industrial counterpart. Five additional conceptual sketches illustrate Talayot, OpenLab, Proxffic, Harness Dashboard and Kiro Task Manager from the existing public portfolio descriptions; they are illustrative, not measured deployments or runtime traces. SMFF is the new public display name; the existing graph ID, repo slug, topology and project content remain intact.

The shared artwork renderer is used by graph detail cards and the accessible list. Each technical figure has a native textual explanation and a full-size link, especially useful on small screens. All artwork is local and no tracker or external image service is needed. Optional offline test: `python tests/project_artwork.py` (same Playwright setup as above). Verify both editions, four repository links, ten diagram assets, the List view and the Projects → SMFF drill-down on desktop and mobile.
