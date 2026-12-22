/* One shared renderer for project posters and technical diagrams in both views.
   Source images are local; brand theme follows the Edition selector, not OS mode. */
(function () {
  'use strict';
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const edition = () => document.documentElement.dataset.brand === 'industrial' ? 'industrial' : 'editorial';
  const themedAttrs = (a,b) => `data-artwork-editorial="${escape(a)}" data-artwork-industrial="${escape(b)}"`;
  function themedImage(a,b,alt,cls) {
    return `<img class="${cls}" ${themedAttrs(a,b)} src="${escape(edition() === 'industrial' ? b : a)}" alt="${escape(alt)}" loading="lazy">`;
  }
  function poster(detail) {
    const data = detail.poster;
    if (!data) return '';
    return `<figure class="project-poster"><a href="${escape(data.url)}" target="_blank" rel="noopener" aria-label="${escape(detail.title)} — source on GitHub">${themedImage(data.editorial,data.industrial,'','project-poster-image')}<span class="poster-link-label">Source on GitHub ↗</span></a></figure>`;
  }
  function diagrams(detail) {
    if (!detail.diagrams) return '';
    return '<div class="technical-gallery">'+detail.diagrams.map(dg => {
      const a=dg.src, b=a.replace('assets/diagrams/','assets/diagrams/industrial/');
      const path=edition() === 'industrial' ? b : a;
      return `<figure class="card-diagram-fig">${themedImage(a,b,dg.caption,'card-diagram')}<figcaption><span>${escape(dg.caption)}</span><a ${themedAttrs(a,b)} href="${escape(path)}" target="_blank" rel="noopener" aria-label="Open ${escape(dg.caption)} full size">Full size ↗</a></figcaption>${dg.description ? `<p class="diagram-description">${escape(dg.description)}</p>` : ''}</figure>`;
    }).join('')+'</div>';
  }
  function refresh() {
    const mode=edition();
    document.querySelectorAll('[data-artwork-editorial][data-artwork-industrial]').forEach(el => {
      const attr=el.tagName === 'IMG' ? 'src' : 'href';
      const path=el.dataset[mode === 'industrial' ? 'artworkIndustrial' : 'artworkEditorial'];
      if (el.getAttribute(attr) !== path) el.setAttribute(attr,path);
    });
  }
  document.addEventListener('brand-theme-change',refresh);
  window.ProjectArtwork={poster,diagrams};
})();
