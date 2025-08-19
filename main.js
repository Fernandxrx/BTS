(function(){
  const root = document.documentElement;
  const menuBtn = document.getElementById('menuBtn');
  const menu = document.getElementById('menu');
  const themeBtn = document.getElementById('themeBtn');
  const reduceBtn = document.getElementById('reduceMotionBtn');

  // Restore preferences
  const savedTheme = localStorage.getItem('theme');
  const savedMotion = localStorage.getItem('reducedMotion') === 'true';
  if(savedTheme){ root.setAttribute('data-theme', savedTheme); themeBtn.setAttribute('aria-pressed', savedTheme==='light'); }
  if(savedMotion){ root.style.setProperty('scroll-behavior','auto'); reduceBtn.setAttribute('aria-pressed','true'); }

  // Menu
  if(menuBtn && menu){
    menuBtn.addEventListener('click', ()=>{
      const open = menu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
  }

  // Theme toggle
  if(themeBtn){
    themeBtn.addEventListener('click', ()=>{
      const current = root.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      themeBtn.setAttribute('aria-pressed', String(next==='light'));
      localStorage.setItem('theme', next);
    });
  }

  // Reduced motion
  if(reduceBtn){
    reduceBtn.addEventListener('click', ()=>{
      const now = reduceBtn.getAttribute('aria-pressed') === 'true' ? false : true;
      reduceBtn.setAttribute('aria-pressed', String(now));
      localStorage.setItem('reducedMotion', String(now));
      root.style.setProperty('scroll-behavior', now ? 'auto' : 'smooth');
    });
  }

  // Form feedback
  const form = document.querySelector('form');
  const msg = document.getElementById('msg');
  if(form && msg){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = new FormData(form);
      const requiredOk = ['nome','email','mensagem'].every(k => (data.get(k)||'').trim());
      if(!requiredOk){
        msg.textContent = 'Por favor, preencha os campos obrigatórios.';
      } else {
        msg.textContent = 'Mensagem enviada (simulação). Obrigado! 💜';
        form.reset();
      }
    });
  }
})();