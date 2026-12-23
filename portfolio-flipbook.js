(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const menuButton = document.querySelector('.menu-button');
  const menuPanel = document.querySelector('.menu-panel');
  const closeButton = document.querySelector('.menu-close');
  const setTheme = theme => {
    root.dataset.theme = theme;
    try { localStorage.setItem('liying-theme', theme); } catch (_) {}
    themeToggle.querySelector('.theme-label').textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  };
  try { setTheme(localStorage.getItem('liying-theme') || 'light'); } catch (_) { setTheme('light'); }
  themeToggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  const setMenu = open => {
    menuPanel.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('menu-open', open);
  };
  menuButton.addEventListener('click', () => setMenu(!menuPanel.classList.contains('open')));
  closeButton.addEventListener('click', () => setMenu(false));
  menuPanel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });

  const totalPages = 25;
  const pdfLinks = [{"page":1,"x":81.92057,"y":90.93235,"w":12.24576,"h":2.92544,"url":"https://www.liyingwang.com"},{"page":2,"x":50.83333,"y":85.10271,"w":7.24401,"h":2.89333,"url":"https://www.liyingwang.com/03-a-crafted-equilibrium.html"},{"page":2,"x":73.125,"y":83.15065,"w":18.94454,"h":2.77278,"url":"https://museaward.com/winner-info.php?id=237412"},{"page":2,"x":73.125,"y":85.55805,"w":12.6777,"h":2.77278,"url":"https://competition.adesignaward.com/design.php?ID=182029"},{"page":2,"x":73.125,"y":87.96546,"w":16.50776,"h":2.77278,"url":"https://www.idesignawards.com/social/zoom.php?eid=9-66450-26"},{"page":5,"x":50.83333,"y":85.10272,"w":7.24401,"h":2.89334,"url":"https://www.liyingwang.com/01-an-immersive-journey.html"},{"page":8,"x":73.125,"y":84.90992,"w":10.39417,"h":2.77276,"url":"https://www.c2award.com/winners/c2a/2026/6334/"},{"page":8,"x":73.125,"y":87.31732,"w":13.96921,"h":2.77276,"url":"https://www.idesignawards.com/social/zoom.php?eid=9-68051-26"},{"page":8,"x":50.83333,"y":85.10272,"w":7.24401,"h":2.89334,"url":"https://www.liyingwang.com/02-an-absorbent-echo.html"},{"page":11,"x":50.83333,"y":85.10272,"w":7.24401,"h":2.89334,"url":"https://www.liyingwang.com/04-a-pleasurable-itinerary.html"},{"page":13,"x":50.83333,"y":85.10272,"w":7.244,"h":2.89334,"url":"https://www.liyingwang.com/05-an-unpredictable-adventure.html"},{"page":15,"x":50.83333,"y":85.10272,"w":7.24401,"h":2.89334,"url":"https://www.liyingwang.com/06-a-hypothetical-exploration.html"},{"page":17,"x":50.83333,"y":85.0651,"w":8.00083,"h":3.25498,"url":"https://www.liyingwang.com/07-a-wondrous-perspective.html"},{"page":19,"x":50.83333,"y":85.0651,"w":8.00083,"h":3.25503,"url":"https://www.liyingwang.com/08-an-informational-simplification.html"},{"page":21,"x":50.83333,"y":85.10272,"w":7.24401,"h":2.89334,"url":"https://www.liyingwang.com/09-a-curious-compendium.html"},{"page":23,"x":5.83333,"y":62.61339,"w":8.83111,"h":3.01396,"url":"https://www.liyingwang.com/assets/Liying-Wang-Resume.pdf"},{"page":24,"x":40.26042,"y":33.51138,"w":20.58848,"h":3.25503,"url":"https://www.c2award.com/winners/c2a/2026/6334/"},{"page":24,"x":40.26042,"y":36.56693,"w":4.5504,"h":3.25503,"url":"https://www.c2award.com/winners/c2a/2026/6334/"},{"page":24,"x":40.26042,"y":40.7336,"w":2.48576,"h":3.25503,"url":"https://www.idesignawards.com/social/zoom.php?eid=9-68051-26"},{"page":24,"x":42.74607,"y":40.7336,"w":4.34245,"h":3.25503,"url":"https://www.c2award.com/winners/c2a/2026/6334/"},{"page":24,"x":47.08842,"y":40.7336,"w":4.68302,"h":3.25503,"url":"https://www.idesignawards.com/social/zoom.php?eid=9-68051-26"},{"page":24,"x":51.77134,"y":40.7336,"w":4.5504,"h":3.25503,"url":"https://www.c2award.com/winners/c2a/2026/6334/"},{"page":24,"x":40.26042,"y":44.90026,"w":22.36198,"h":3.25503,"url":"https://museaward.com/winner-info.php?id=237412"},{"page":24,"x":40.26042,"y":49.06693,"w":15.15358,"h":3.25503,"url":"https://competition.adesignaward.com/design.php?ID=182029"},{"page":24,"x":40.26042,"y":53.2336,"w":18.97954,"h":3.25503,"url":"https://www.idesignawards.com/social/zoom.php?eid=9-66450-26"},{"page":24,"x":40.26042,"y":68.78915,"w":19.8365,"h":3.25503,"url":"https://designers.org/141209"},{"page":24,"x":65.83333,"y":33.55767,"w":11.07712,"h":3.25503,"url":"https://visualartjournal.com/2026/12/08/liying-wang/"},{"page":24,"x":65.83333,"y":37.63175,"w":6.26869,"h":3.25503,"url":"https://voyagela.com/interview/conversations-with-liying-wang"},{"page":24,"x":65.83333,"y":41.70582,"w":8.19595,"h":3.25503,"url":"https://canvasrebel.com/meet-liying-wang/"},{"page":24,"x":65.83333,"y":45.77989,"w":8.14102,"h":3.25503,"url":"https://creativepool.com/magazine/inspiration/from-performance-design-to-executive-storytelling-the-creative-journey-of-liying-wang.34697"},{"page":24,"x":65.83333,"y":49.85397,"w":8.3032,"h":3.25503,"url":"https://boldjourney.com/meet-liying-wang/"},{"page":24,"x":65.83333,"y":53.92804,"w":7.57355,"h":3.25503,"url":"https://muse.world/post/liying-wang-on-bitter-sweet-and-the-art-of-duality"},{"page":24,"x":65.83333,"y":58.00212,"w":8.87759,"h":3.25503,"url":"https://competition.adesignaward.com/designer-interview.php?profile=330594"},{"page":25,"x":5.83333,"y":88.1174,"w":17.6495,"h":3.85778,"url":"mailto:wangliy959@gmail.com"},{"page":25,"x":37.5,"y":88.1174,"w":15.23902,"h":3.85778,"url":"https://www.liyingwang.com"},{"page":25,"x":66.79036,"y":88.1174,"w":6.02231,"h":3.85778,"url":"https://www.linkedin.com/in/liying-miko-wang"},{"page":25,"x":86.85221,"y":88.1174,"w":7.26213,"h":3.85778,"url":"https://www.instagram.com/lookup_liying"}];
  const pageDir = 'assets/portfolio/pages/';
  const base = document.getElementById('book-page-base');
  const linkLayer = document.getElementById('pdf-link-layer');
  const sheet = document.getElementById('page-turn-sheet');
  const front = document.getElementById('turn-front-image');
  const back = document.getElementById('turn-back-image');
  const previous = document.getElementById('page-previous');
  const next = document.getElementById('page-next');
  const slider = document.getElementById('page-scrubber');
  const status = document.getElementById('page-status');
  const loading = document.getElementById('flipbook-loading');
  const error = document.getElementById('flipbook-error');
  const frame = document.getElementById('flipbook-frame');
  let currentPage = 1;
  let turning = false;
  let startX = null;
  const pagePath = page => `${pageDir}page-${String(page).padStart(2, '0')}.jpg`;
  const renderPdfLinks = page => {
    linkLayer.replaceChildren();
    linkLayer.inert = turning;
    pdfLinks.filter(link => link.page === page).forEach(link => {
      const anchor = document.createElement('a');
      anchor.className = 'pdf-link-hotspot';
      anchor.href = link.url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.title = link.url;
      anchor.setAttribute('aria-label', `Open PDF link: ${link.url}`);
      anchor.style.left = `${link.x}%`;
      anchor.style.top = `${link.y}%`;
      anchor.style.width = `${link.w}%`;
      anchor.style.height = `${link.h}%`;
      anchor.addEventListener('pointerdown', event => event.stopPropagation());
      linkLayer.append(anchor);
    });
  };
  const loadPage = page => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image.src);
    image.onerror = reject;
    image.src = pagePath(page);
  });
  const updateControls = () => {
    const label = `${String(currentPage).padStart(2, '0')} / ${totalPages}`;
    status.textContent = `PAGE ${label}`;
    base.alt = `Portfolio page ${currentPage} of ${totalPages}`;
    slider.value = currentPage;
    previous.disabled = currentPage === 1 || turning;
    next.disabled = currentPage === totalPages || turning;
  };
  const finishTurn = () => {
    sheet.classList.remove('is-turning', 'turn-forward', 'turn-backward');
    turning = false;
    loading.hidden = true;
    renderPdfLinks(currentPage);
    updateControls();
  };
  async function turn(direction) {
    if (turning) return;
    const target = currentPage + direction;
    if (target < 1 || target > totalPages) return;
    turning = true;
    linkLayer.inert = true;
    updateControls();
    loading.textContent = `PREPARING PAGE ${String(target).padStart(2, '0')}…`;
    loading.hidden = false;
    try {
      const [currentSrc, targetSrc] = await Promise.all([loadPage(currentPage), loadPage(target)]);
      base.src = targetSrc;
      front.src = currentSrc;
      back.src = targetSrc;
      currentPage = target;
      sheet.classList.remove('turn-forward', 'turn-backward', 'is-turning');
      sheet.classList.add(direction > 0 ? 'turn-forward' : 'turn-backward');
      sheet.offsetWidth;
      sheet.classList.add('is-turning');
      loading.hidden = true;
      window.setTimeout(finishTurn, 800);
    } catch (_) {
      turning = false;
      loading.hidden = true;
      renderPdfLinks(currentPage);
      error.hidden = false;
      updateControls();
    }
  }
  sheet.addEventListener('animationend', event => { if (event.target === sheet) finishTurn(); });
  previous.addEventListener('click', () => turn(-1));
  next.addEventListener('click', () => turn(1));
  slider.addEventListener('change', async () => {
    if (turning) return;
    const chosen = Number(slider.value);
    if (chosen === currentPage) return;
    turning = true;
    linkLayer.inert = true;
    updateControls();
    loading.textContent = `LOADING PAGE ${String(chosen).padStart(2, '0')}…`;
    loading.hidden = false;
    try {
      base.src = await loadPage(chosen);
      currentPage = chosen;
      front.src = base.src;
      back.src = base.src;
      finishTurn();
    } catch (_) {
      turning = false;
      loading.hidden = true;
      renderPdfLinks(currentPage);
      error.hidden = false;
      updateControls();
    }
  });
  document.addEventListener('keydown', event => {
    if (event.target.matches('input,textarea,select') || menuPanel.classList.contains('open')) return;
    if (event.key === 'ArrowRight') turn(1);
    if (event.key === 'ArrowLeft') turn(-1);
  });
  const stage = document.getElementById('flipbook-stage');
  stage.addEventListener('pointerdown', event => { startX = event.clientX; });
  stage.addEventListener('pointerup', event => {
    if (startX === null) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 45) turn(delta < 0 ? 1 : -1);
    startX = null;
  });
  stage.addEventListener('pointercancel', () => { startX = null; });
  document.getElementById('fullscreen-toggle').addEventListener('click', async () => {
    try { if (!document.fullscreenElement) await frame.requestFullscreen(); else await document.exitFullscreen(); } catch (_) {}
  });
  document.querySelector('.back-top').addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
  document.getElementById('year').textContent = new Date().getFullYear();
  const time = document.getElementById('pacific-time');
  const updateTime = () => { time.textContent = new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(new Date()); };
  updateTime(); window.setInterval(updateTime, 60000);
  base.addEventListener('error', () => { error.hidden = false; loading.hidden = true; });
  updateControls();
  renderPdfLinks(currentPage);
  loading.hidden = true;
  loadPage(2).catch(() => {});
})();
