document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('pub-container');
  const searchInput = document.getElementById('pub-search');
  const countEl = document.getElementById('pub-count');
  const filterButtons = document.querySelectorAll('.filter-btn');

  if (!container || typeof PUBLICATIONS_DATA === 'undefined') return;

  let activeCategory = 'all';
  let query = '';

  const SECTIONS = [
    { key: 'preprints', title: 'Preprints' },
    { key: 'peer-reviewed', title: 'Peer-reviewed Publications' },
    { key: 'other', title: 'Other Publications' },
    { key: 'books', title: 'Co-edited Volumes' },
    { key: 'monographs', title: 'Monographs' },
  ];

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function matchesQuery(pub, q) {
    if (!q) return true;
    const haystack = `${pub.title} ${pub.authors} ${pub.venue} ${pub.year || ''}`.toLowerCase();
    return q.split(/\s+/).every((term) => haystack.includes(term));
  }

  function render() {
    const q = query.trim().toLowerCase();
    let totalShown = 0;
    const parts = [];

    for (const sec of SECTIONS) {
      if (activeCategory !== 'all' && activeCategory !== sec.key) continue;
      const items = (PUBLICATIONS_DATA[sec.key] || []).filter((p) => matchesQuery(p, q));
      if (items.length === 0) continue;

      totalShown += items.length;

      const listHtml = items
        .map((pub) => {
          const badges = (pub.links || [])
            .map(
              (l) =>
                `<a class="pub-badge" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a>`
            )
            .join('');

          return `
            <li class="pub-item">
              <div class="pub-title">${escapeHtml(pub.title)}</div>
              ${pub.authors ? `<div class="pub-authors">${escapeHtml(pub.authors)}</div>` : ''}
              <div class="pub-venue-row">
                <span class="pub-venue">${escapeHtml(pub.venue)}</span>
                ${badges}
              </div>
            </li>
          `;
        })
        .join('');

      parts.push(`
        <div class="pub-section">
          <h2>${sec.title} <span style="font-family: var(--font-sans); font-size: 0.9rem; font-weight: 400; color: var(--text-light);">(${items.length})</span></h2>
          <ol class="pub-list">${listHtml}</ol>
        </div>
      `);
    }

    if (parts.length === 0) {
      container.innerHTML = `<p style="color: var(--text-muted); padding: 24px 0;">No publications match your filter.</p>`;
    } else {
      container.innerHTML = parts.join('');
    }

    countEl.textContent = `Showing ${totalShown} publication${totalShown === 1 ? '' : 's'}`;
  }

  searchInput.addEventListener('input', (e) => {
    query = e.target.value;
    render();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter;
      render();
    });
  });

  render();
});
