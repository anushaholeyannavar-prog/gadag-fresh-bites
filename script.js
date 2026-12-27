let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.remove('opacity-0', 'translate-y-4');
  t.classList.add('opacity-100', 'translate-y-0');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.add('opacity-0', 'translate-y-4');
    t.classList.remove('opacity-100', 'translate-y-0');
  }, 2800);
}

document.addEventListener('DOMContentLoaded', () => {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('bg-[#2D3F0E]', 'text-white', 'shadow');
        b.classList.add('bg-white', 'text-[#2D3F0E]', 'border', 'border-[#CBD8B4]');
      });
      btn.classList.add('bg-[#2D3F0E]', 'text-white', 'shadow');
      btn.classList.remove('bg-white', 'text-[#2D3F0E]', 'border', 'border-[#CBD8B4]');
      const f = btn.dataset.filter;
      document.querySelectorAll('[data-category]').forEach(card => {
        card.style.display = (f === 'all' || card.dataset.category === f) ? 'flex' : 'none';
      });
    });
  });

  document.querySelectorAll('[data-copy-hex]').forEach(btn => {
    btn.addEventListener('click', () => {
      const hex = btn.dataset.copyHex;
      if (navigator.clipboard) navigator.clipboard.writeText(hex).catch(() => {});
      showToast('Copied ' + hex + ' to clipboard!');
    });
  });

  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('c-name').value.trim();
      form.reset();
      showToast('Thank you, ' + (name || 'friend') + '! Call 8277174251 or email anu020708@gamil.com.');
    });
  }
});
