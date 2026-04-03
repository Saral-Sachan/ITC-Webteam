
  /* ─── NAVIGATION ─── */
  const pages = ['home','about','events','team','contact'];

  function showPage(id) {
    pages.forEach(p => {
      document.getElementById('page-'+p).classList.toggle('active', p===id);
      document.getElementById('nav-'+p).classList.toggle('active', p===id);
    });
    window.scrollTo({top:0, behavior:'smooth'});
    setTimeout(initReveal, 100);
  }

  /* ─── MOBILE MENU ─── */
  function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
  }

  /* ─── SCROLL REVEAL ─── */
  function initReveal() {
    const els = document.querySelectorAll('.page.active .reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
  }
  initReveal();

  /* ─── CONTACT FORM ─── */
  function submitForm() {
    const fname = document.getElementById('fname').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!fname || !email || !message) {
      alert('Please fill in your name, email, and message.');
      return;
    }
    document.getElementById('formWrap').style.display = 'none';
    document.getElementById('formSuccess').style.display = 'block';
  }

  /* ─── NAV SCROLL SHRINK ─── */
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').style.padding =
      window.scrollY > 30 ? '.65rem 4rem' : '1rem 4rem';
  });
