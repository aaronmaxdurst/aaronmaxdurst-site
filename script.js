document.addEventListener('DOMContentLoaded', () => {

  // --- Cursor Blob ---
  const blob = document.querySelector('.blob');
  let mouse = {x: window.innerWidth/2, y: window.innerHeight/2};
  let blobPos = {x: mouse.x, y: mouse.y};

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function lerp(start, end, t){ return start + (end - start) * t; }

  function animate(){
    blobPos.x = lerp(blobPos.x, mouse.x, 0.12);
    blobPos.y = lerp(blobPos.y, mouse.y, 0.12);
    blob.style.left = blobPos.x + 'px';
    blob.style.top = blobPos.y + 'px';
    requestAnimationFrame(animate);
  }
  animate();

  // --- Hover-Overlay für Art ---
  document.querySelectorAll('.art').forEach(proj => {
    const overlay = document.createElement('div');
    overlay.classList.add('art-overlay-hover');
    overlay.innerHTML = proj.dataset.info.replace(/\n/g, '<br>');
    document.body.appendChild(overlay);

    proj.addEventListener('mouseenter', () => {
      overlay.style.opacity = 1;
    });

    proj.addEventListener('mouseleave', () => {
      overlay.style.opacity = 0;
    });
  });

  // --- Header scroll ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 50){
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Menü Links & Scroll-Aktualisierung ---
  const menuLinks = document.querySelectorAll('nav a');
  const sections = [
    document.querySelector('#projects'),
    document.querySelector('#ahorndurst'),
    document.querySelector('#contact'),
    document.querySelector('#simon-bau')
  ];

  // Klick-Effekt
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuLinks.forEach(l => {
        if(l !== link){
          l.classList.add('blur');
          l.classList.remove('active');
        } else {
          l.classList.remove('blur');
          l.classList.add('active');
        }
      });

      const target = document.querySelector(link.getAttribute('href'));
      if(target){
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Scroll-Aktualisierung
  function updateMenuOnScroll() {
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;

    let activeIndex = -1;

    sections.forEach((sec, index) => {
      const secTop = sec.offsetTop;
      const secBottom = secTop + sec.offsetHeight;
      if(scrollY + viewportHeight/2 >= secTop && scrollY + viewportHeight/2 < secBottom) {
        activeIndex = index;
      }
    });

    menuLinks.forEach((link, index) => {
      if(index === activeIndex){
        link.classList.add('active');
        link.classList.remove('blur');
        link.style.opacity = 1;
        link.style.filter = 'blur(0)';
      } else {
        link.classList.remove('active');
        link.classList.add('blur');
        link.style.opacity = 0.3;
        link.style.filter = 'blur(1px)';
      }
    });
  }

  window.addEventListener('scroll', updateMenuOnScroll);
  updateMenuOnScroll();

});
