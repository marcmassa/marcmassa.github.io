/* Cytoscape.js wiring for the interactive mind-map (R9). Findings: specs/portfolio-site/findings.md F2/F3/F6. */
document.addEventListener('DOMContentLoaded', function () {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Preload every node image before building the graph, so the first paint
  // never races a still-downloading background-image (fixes intermittent
  // blank icons observed 2026-08-22).
  const imageUrls = GRAPH.nodes.map(n => n.image).filter(Boolean);
  let loaded = 0;
  function whenImagesReady(cb) {
    if (imageUrls.length === 0) return cb();
    imageUrls.forEach(src => {
      const img = new Image();
      img.onload = img.onerror = () => { loaded++; if (loaded === imageUrls.length) cb(); };
      img.src = src;
    });
  }

  const byId = {};
  GRAPH.nodes.forEach(n => { byId[n.id] = n; });
  function childrenOf(id) { return GRAPH.edges.filter(e => e.source === id).map(e => byId[e.target]); }
  function parentOf(id) { const e = GRAPH.edges.find(e => e.target === id); return e ? byId[e.source] : null; }

  const elements = [];
  GRAPH.nodes.forEach(n => elements.push({
    data: { id: n.id, label: n.label, kind: n.kind, image: n.image || '', flagship: !!n.flagship, node: n }
  }));
  GRAPH.edges.forEach(e => elements.push({ data: { source: e.source, target: e.target } }));

  // R9 (2026-08-22 feedback): continuous physics — nodes float, are draggable,
  // and avoid overlapping each other. Core `cose` only settles once, so this
  // needs the cola extension (webcola + cytoscape-cola, both CDN-loaded).
  const colaAvailable = typeof cytoscapeCola !== 'undefined' && typeof cytoscape !== 'undefined';
  if (colaAvailable) {
    try { cytoscape.use(cytoscapeCola); } catch (e) { /* already registered */ }
  }

  function token(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }
  function graphStyle() {
    return [
        { selector: 'edge', style: {
            'width': 1.4, 'line-color': token('--graph-edge'), 'curve-style': 'haystack', 'haystack-radius': 0
        }},
        { selector: 'node', style: {
            'label': 'data(label)', 'color': token('--graph-label'),
            'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            'font-size': 12, 'text-valign': 'bottom', 'text-margin-y': 6, 'text-outline-width': 0,
            'border-width': 2,
            'transition-property': 'opacity, border-width', 'transition-duration': 150
        }},
        { selector: 'node[kind = "hub"]', style: {
            'width': 92, 'height': 92,
            'background-color': token('--brand'), 'border-color': token('--graph-stroke'),
            'font-size': 15, 'font-weight': 700, 'color': token('--graph-label'), 'font-family': "'Space Grotesk', sans-serif"
        }},
        { selector: 'node[kind = "primary"]', style: {
            'width': 58, 'height': 58,
            'background-color': token('--graph-fill'), 'border-color': token('--graph-leaf'), 'color': token('--graph-label'), 'font-weight': 'bold'
        }},
        { selector: 'node[kind = "secondary"]', style: {
            'width': 44, 'height': 44,
            'background-color': token('--graph-fill'), 'border-color': token('--graph-stroke'), 'color': token('--graph-label')
        }},
        { selector: 'node[?flagship]', style: { 'width': 56, 'height': 56, 'border-width': 3 } },
        { selector: 'node[kind = "leaf"]', style: {
            'width': 18, 'height': 18, 'background-color': token('--graph-leaf'), 'border-color': token('--teal'), 'font-size': 10
        }},
        { selector: 'node[kind = "link"]', style: {
            'width': 20, 'height': 20, 'background-color': token('--graph-link'), 'border-color': token('--graph-stroke'), 'font-size': 10
        }},
        { selector: '.dim', style: { 'opacity': 0.15 } },
        { selector: '.highlight', style: { 'border-width': 4, 'opacity': 1 } }
      ];
  }

  let cy;
  whenImagesReady(() => {
    cy = cytoscape({
      container: document.getElementById('cy'),
      elements: elements,
      minZoom: 0.22,
      maxZoom: 2.5,
      wheelSensitivity: 0.25,
      style: graphStyle(),
      layout: { name: 'preset', fit: false }
    });
    const fullOptions = (colaAvailable && !reduceMotion)
        ? { name: 'cola', animate: true, infinite: true, avoidOverlap: true,
            // Tuned for ~47 nodes (2026-08-22) — the original 8px/80px spacing
            // was set for a ~26-node graph and caused constant jitter as the
            // solver fought to fit too many leaves into too little room.
            edgeLength: function (edge) {
              const a = edge.source().data('kind'), b = edge.target().data('kind');
              if (a === 'hub' || b === 'hub') return 170;
              if (a === 'primary' || b === 'primary') return 130;
              return 60;
            },
            nodeSpacing: 22, padding: 60, randomize: false,
            // fit:false is deliberate — with infinite:true, cola re-fits the
            // viewport on every simulation tick, fighting any manual zoom the
            // user tries to do (reported 2026-08-22: "tries to zoom but can't").
            // We fit once, manually, below instead.
            fit: false,
            unconstrIter: 20, userConstIter: 20, allConstIter: 20
          }
        : { name: 'cose', animate: !reduceMotion, idealEdgeLength: 90, nodeRepulsion: 12000, padding: 60 };
    let fullLayout = null;
    let fitTimer = null;
    document.addEventListener('brand-theme-change', () => {
      if (cy) cy.style().fromJson(graphStyle()).update();
    });
    setupIconLayer();
    wireInteraction();

    const scope = document.getElementById('graph-scope');
    let overview = window.matchMedia('(max-width: 760px)').matches;
    const visibleGraph = () => cy.elements(':visible');
    let fullPositions = null;
    let overviewRadius = 0;
    const graphPanel = document.getElementById('graph-panel');
    const graphContainer = document.getElementById('cy');
    function syncOverviewGuides() {
      if (!overview || graphPanel.hidden) return;
      const center = cy.getElementById('hub').renderedPosition();
      const radius = overviewRadius * cy.zoom();
      graphContainer.style.setProperty('--guide-x', center.x + 'px');
      graphContainer.style.setProperty('--guide-y', center.y + 'px');
      graphContainer.style.setProperty('--guide-inner', radius * 0.63 + 'px');
      graphContainer.style.setProperty('--guide-outer', radius + 'px');
    }
    cy.on('pan zoom resize', syncOverviewGuides);
    // Observe the actual flex panel as the header wraps or viewport changes.
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => {
        if (!graphPanel.hidden) { cy.resize(); syncOverviewGuides(); }
      });
      observer.observe(graphPanel);
    }
    function fitVisible() {
      if (!graphPanel.hidden) {
        cy.fit(visibleGraph(), window.matchMedia('(max-width: 760px)').matches ? 30 : 64);
        syncOverviewGuides();
      }
    }
    function applyScope() {
      if (fitTimer !== null) clearTimeout(fitTimer);
      if (fullLayout) { fullLayout.stop(); fullLayout = null; }
      // Preserve the deterministic radial arrangement in Overview; the full
      // graph retains node dragging and the Overview still supports pan/zoom.
      cy.autoungrabify(overview);
      cy.batch(() => {
        cy.elements().removeClass('dim highlight');
        cy.nodes().forEach(n => {
          const kind = n.data('kind');
          n.style('display', overview && kind !== 'primary' && kind !== 'hub' ? 'none' : 'element');
        });
        if (overview) {
          if (!fullPositions) fullPositions = Object.fromEntries(cy.nodes().map(n => [n.id(), {...n.position()}]));
          const primary = cy.nodes('[kind="primary"]');
          const radius = overviewRadius = window.matchMedia('(max-width: 760px)').matches ? 145 : 225;
          cy.getElementById('hub').position({x:0,y:0});
          primary.forEach((n,i) => {
            const angle = -Math.PI/2 + i * 2*Math.PI/primary.length;
            n.position({x:radius*Math.cos(angle),y:radius*Math.sin(angle)});
          });
        } else if (fullPositions) {
          cy.nodes().forEach(n => n.position(fullPositions[n.id()]));
          fullPositions = null;
        }
      });
      scope.textContent = 'Overview';
      scope.setAttribute('aria-pressed', String(overview));
      graphPanel.dataset.overview = String(overview);
      if (overview) {
        fitVisible();
      } else {
        fullLayout = cy.layout(fullOptions);
        fullLayout.one('layoutready', fitVisible);
        fullLayout.run();
        // Keep the original one-time settle/fit; never fight manual zoom.
        if (colaAvailable && !reduceMotion) fitTimer = setTimeout(fitVisible, 900);
      }
    }
    document.addEventListener('graph-panel-shown', () => {
      cy.resize();
      fitVisible();
    });
    scope.addEventListener('click', () => { overview = !overview; applyScope(); });
    applyScope();
  });

  function setupIconLayer() {
    const layer = document.getElementById('node-icons-layer');
    const imgEls = {};
    cy.nodes().forEach(n => {
      const src = n.data('image');
      if (!src) return;
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      layer.appendChild(img);
      imgEls[n.id()] = img;
    });
    function sync() {
      Object.keys(imgEls).forEach(id => {
        const n = cy.getElementById(id);
        const img = imgEls[id];
        const pos = n.renderedPosition();
        const size = n.renderedWidth() * 0.72; // inset so the node's border ring stays visible
        img.style.left = pos.x + 'px';
        img.style.top = pos.y + 'px';
        img.style.width = size + 'px';
        img.style.height = size + 'px';
        img.style.opacity = n.hasClass('dim') ? 0.15 : 1;
        img.style.display = n.visible() ? '' : 'none';
      });
    }
    cy.on('render', sync);
    sync();
  }

  function wireInteraction() {
    const tooltip = document.getElementById('tooltip');
    const overlay = document.getElementById('focus-overlay');
    const focusCard = document.getElementById('focus-card');
    const focusClose = document.getElementById('focus-close');
    const breadcrumbEl = document.getElementById('focus-breadcrumb');
    const sideLeft = document.getElementById('focus-side-left');
    const sideRight = document.getElementById('focus-side-right');
    let lastFocused = null;
    let stack = []; // breadcrumb: array of node ids from hub-adjacent down to current

    function showTooltip(node, evt) {
      if (overlay.classList.contains('open')) return;
      const d = node.data('node');
      if (!d.detail) return;
      tooltip.innerHTML = '<strong>' + d.detail.title + '</strong><br>' + d.detail.teaser;
      tooltip.style.left = evt.renderedPosition.x + 16 + 'px';
      tooltip.style.top = evt.renderedPosition.y - 10 + 'px';
      tooltip.style.display = 'block';
    }
    function hideTooltip() { tooltip.style.display = 'none'; }

    function detailHtml(d) {
      let html = '<h2 id="focus-title">' + d.detail.title + '</h2><p class="teaser">' + d.detail.teaser + '</p>';
      if (d.detail.status) html += '<span class="status-badge">' + d.detail.status + '</span>';
      if (d.detail.timeline) {
        d.detail.timeline.forEach(job => {
          html += '<div class="job"><div class="job-role">' + job.role + '</div>' +
            '<div class="job-meta mono">' + job.company + ' · ' + job.dates + '</div>' +
            '<ul>' + job.bullets.map(b => '<li>' + b + '</li>').join('') + '</ul></div>';
        });
      } else {
        html += '<p>' + d.detail.body + '</p>';
      }
      if (d.detail.approach) html += '<div class="skill-group-label mono">Approach</div><p>' + d.detail.approach + '</p>';
      if (d.detail.challenge) html += '<div class="skill-group-label mono">Challenge &amp; lesson</div><p>' + d.detail.challenge + '</p>';
      if (d.detail.diagrams) {
        html += d.detail.diagrams.map(dg =>
          '<figure class="card-diagram-fig"><img class="card-diagram" src="' + dg.src + '" alt="' + dg.caption + '" loading="lazy">' +
          '<figcaption>' + dg.caption + '</figcaption></figure>'
        ).join('');
      }
      if (d.detail.skillsList) {
        html += '<ul class="skills-list">' + d.detail.skillsList.map(s =>
          '<li><strong>' + s.name + '</strong><span>' + s.note + '</span></li>'
        ).join('') + '</ul>';
      }
      if (d.detail.certGroups) {
        html += d.detail.certGroups.map(g =>
          '<div class="skill-group-label mono">' + g.category + '</div><ul class="skills-list">' +
          g.items.map(i => '<li>' + i + '</li>').join('') + '</ul>'
        ).join('');
      }
      if (d.detail.booksList) {
        html += '<ul class="skills-list">' + d.detail.booksList.map(b =>
          '<li><strong>' + b.name + '</strong><span class="mono" style="color:var(--ink-faint)">' + b.author + '</span><span>' + b.note + '</span></li>'
        ).join('') + '</ul>';
      }
      if (d.detail.stack) html += '<div class="meta mono">' + d.detail.stack + '</div>';
      if (d.detail.metric) html += '<div class="metric">' + d.detail.metric + '</div>';
      if (d.detail.links) {
        html += '<div class="card-links">' + d.detail.links.map(l =>
          '<a class="card-link" href="' + l.url + '" target="_blank" rel="noopener">' + l.label + ' →</a>'
        ).join('') + '</div>';
      }
      return html;
    }

    function sideChip(node, extraClass, label, onBack) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'side-chip' + (extraClass ? ' ' + extraClass : '');
      btn.textContent = label || node.label;
      btn.addEventListener('click', () => {
        if (onBack) { goBack(); return; }
        if (node.kind === 'link' && node.url) { window.open(node.url, '_blank', 'noopener'); return; }
        if (node.detail) navigateTo(node.id);
      });
      return btn;
    }

    function renderBreadcrumb() {
      breadcrumbEl.innerHTML = '';
      stack.forEach((id, i) => {
        const n = byId[id];
        if (i > 0) {
          const sep = document.createElement('span');
          sep.className = 'crumb-sep'; sep.textContent = '/';
          breadcrumbEl.appendChild(sep);
        }
        if (i === stack.length - 1) {
          const cur = document.createElement('span');
          cur.className = 'crumb-current'; cur.textContent = n.label;
          breadcrumbEl.appendChild(cur);
        } else {
          const btn = document.createElement('button');
          btn.type = 'button'; btn.textContent = n.label;
          btn.addEventListener('click', () => { stack = stack.slice(0, i + 1); render(); });
          breadcrumbEl.appendChild(btn);
        }
      });
    }

    function render() {
      const id = stack[stack.length - 1];
      const n = byId[id];
      focusCard.innerHTML = detailHtml(n);
      renderBreadcrumb();
      // Bounce-in the new content (R9.9 "not so crude" — 2026-08-22 feedback).
      focusCard.classList.remove('swap');
      void focusCard.offsetWidth;
      focusCard.classList.add('swap');

      sideLeft.innerHTML = '';
      const parent = parentOf(id);
      // Only offer "Back to" when that parent is actually the previous breadcrumb
      // entry — i.e. we can really pop, not push a duplicate (fixes the
      // ever-growing breadcrumb reported 2026-08-22).
      if (parent && stack.length > 1 && stack[stack.length - 2] === parent.id) {
        const label = document.createElement('div');
        label.className = 'side-label'; label.textContent = 'Back to';
        sideLeft.appendChild(label);
        const backChip = sideChip(parent, 'back swap', '← ' + parent.label, true);
        backChip.style.animationDelay = '20ms';
        sideLeft.appendChild(backChip);
      }

      sideRight.innerHTML = '';
      const kids = childrenOf(id).filter(k => k && (k.detail || k.kind === 'link'));
      if (kids.length) {
        const label = document.createElement('div');
        label.className = 'side-label'; label.textContent = 'Explore';
        sideRight.appendChild(label);
        kids.forEach((k, i) => {
          const chip = sideChip(k, 'swap');
          chip.style.animationDelay = (40 + i * 35) + 'ms';
          sideRight.appendChild(chip);
        });
      }
    }

    function navigateTo(id) {
      stack.push(id);
      render();
    }
    function goBack() {
      if (stack.length > 1) { stack.pop(); render(); }
    }

    function openFocus(nodeId, evt) {
      const n = byId[nodeId];
      if (!n.detail) return;
      hideTooltip();
      lastFocused = evt && evt.originalEvent ? evt.originalEvent.target : document.activeElement;
      stack = [nodeId];
      render();
      // A canvas mouseout is not guaranteed when the overlay takes focus.
      cy.elements().removeClass('dim highlight');
      overlay.classList.add('open');
      if (cy) { cy.userPanningEnabled(false); cy.userZoomingEnabled(false); }
      focusClose.focus();
    }
    function closeFocus() {
      overlay.classList.remove('open');
      if (cy) cy.elements().removeClass('dim highlight');
      stack = [];
      if (cy) { cy.userPanningEnabled(true); cy.userZoomingEnabled(true); }
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }
    focusClose.addEventListener('click', closeFocus);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeFocus(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) closeFocus();
    });

    cy.on('mouseover', 'node', (evt) => {
      const node = evt.target;
      showTooltip(node, evt);
      const neighborhood = node.closedNeighborhood();
      cy.elements().not(neighborhood).addClass('dim');
      neighborhood.addClass('highlight');
    });
    function clearHover() {
      hideTooltip();
      cy.elements().removeClass('dim highlight');
    }
    cy.on('mouseout', 'node', clearHover);
    cy.on('pan zoom', clearHover);
    cy.on('tap', evt => { if (evt.target === cy) clearHover(); });
    document.getElementById('cy').addEventListener('pointerleave', clearHover);
    window.addEventListener('blur', clearHover);
    cy.on('mousemove', 'node', (evt) => showTooltip(evt.target, evt));

    cy.on('tap', 'node', (evt) => {
      const node = evt.target;
      const d = node.data('node');
      if (d.kind === 'link' && d.url) {
        window.open(d.url, '_blank', 'noopener');
        return;
      }
      if (!d.detail) return;
      openFocus(d.id, evt);
    });

    window.addEventListener('resize', () => { if (cy) cy.resize(); });
  }
});
