// Page switching
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('nav a');
  function show(id) {
    const key = id || 'home';
    pages.forEach(p => p.classList.toggle('show', p.id === 'page-' + key));
    navLinks.forEach(a => a.classList.toggle('active', a.dataset.page === key));
    window.scrollTo(0, 0);
  }
  function fromHash() { show(location.hash.replace('#', '')); }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  // Slideshows
  document.querySelectorAll('[data-slideshow]').forEach(show => {
    const total = show.querySelector('[data-total]');
    const current = show.querySelector('[data-current]');
    const slides = show.querySelectorAll('.slide-view');
    let i = 0;
    total.textContent = slides.length;
    function render() {
      slides.forEach((s, n) => s.style.display = n === i ? 'flex' : 'none');
      current.textContent = i + 1;
    }
    show.querySelector('[data-prev]').onclick = () => { i = (i - 1 + slides.length) % slides.length; render(); };
    show.querySelector('[data-next]').onclick = () => { i = (i + 1) % slides.length; render(); };
    render();
  });
