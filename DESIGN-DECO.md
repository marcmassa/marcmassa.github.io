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
