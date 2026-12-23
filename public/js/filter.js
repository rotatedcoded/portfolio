const buttons = document.querySelectorAll('.filter-btn');
const rows = document.querySelectorAll('.archive-row');
const countEl = document.getElementById('index-count');
const emptyEl = document.getElementById('archive-empty');
const total = rows.length;

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter ?? 'All';
    buttons.forEach((b) => {
      const active = b === btn;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.classList.toggle('bg-[#111111]', active);
      b.classList.toggle('text-white', active);
      b.classList.toggle('bg-[#F5F4F0]', !active);
      b.classList.toggle('text-[#111111]', !active);
    });

    let visible = 0;
    rows.forEach((row) => {
      const show = filter === 'All' || row.dataset.category === filter;
      row.classList.toggle('hidden', !show);
      if (show) visible += 1;
    });

    if (countEl) {
      countEl.textContent = `Showing ${visible} of ${total} entries`;
    }
    if (emptyEl) {
      emptyEl.classList.toggle('hidden', visible > 0);
    }
  });
});
