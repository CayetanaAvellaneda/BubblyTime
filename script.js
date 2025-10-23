/* Mobile menu toggle and small UI helpers */
function toggleMenu(btn){
  const nav = document.getElementById('nav');
  if(!nav) return;
  const isShown = nav.classList.toggle('show');
  if(btn && btn.setAttribute){
    btn.setAttribute('aria-expanded', isShown ? 'true' : 'false');
  }
}

// Close nav when clicking a link (mobile)
document.addEventListener('DOMContentLoaded', function(){
  const nav = document.getElementById('nav');
  if(!nav) return;
  nav.addEventListener('click', function(e){
    if(e.target.tagName.toLowerCase() === 'a'){
      nav.classList.remove('show');
      const btn = document.querySelector('.menu-btn');
      if(btn) btn.setAttribute('aria-expanded','false');
    }
  });

  // Optional: close menu on resize desktop
  window.addEventListener('resize', function(){
    if(window.innerWidth > 768 && nav.classList.contains('show')){
      nav.classList.remove('show');
      const btn = document.querySelector('.menu-btn');
      if(btn) btn.setAttribute('aria-expanded','false');
    }
  });
});
