// version 3: 06.11.2026


document.addEventListener('DOMContentLoaded', () => {


  // === general === //

  // cursor-blob //
 
  const blob = document.querySelector('.blob');

  if (blob) {
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let blobPos = { x: mouse.x, y: mouse.y };

    window.addEventListener('mousemove', e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    function lerp(start, end, t) {
      return start + (end - start) * t;
    }

    function animate() {
      blobPos.x = lerp(blobPos.x, mouse.x, 0.12);
      blobPos.y = lerp(blobPos.y, mouse.y, 0.12);

      blob.style.left = blobPos.x + 'px';
      blob.style.top = blobPos.y + 'px';

      requestAnimationFrame(animate);
    }

    animate();
  }


  // === header === //

  // header-scroll //
 
  const header = document.querySelector('header');

if (header) {
  window.addEventListener('scroll', () => {

    // Mobile: kein scrolled-Zustand
    if (window.innerWidth <= 768) {
      header.classList.remove('scrolled');
      return;
    }

    // Desktop: scrolled-Zustand wie bisher
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

  });
}

  // nav //

  const menuLinks = document.querySelectorAll('nav a');

  const sections = [
    document.querySelector('#home'),
    document.querySelector('#uebermich'),
    document.querySelector('#projects'),
    document.querySelector('#ticketsandevents'),
    document.querySelector('#contact'),
  ].filter(Boolean);

  // mobile nav //

const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

if (menuToggle && mainNav) {

  menuToggle.addEventListener('click', () => {

    mainNav.classList.toggle('open');

  });

  mainNav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      mainNav.classList.remove('open');

    });

  });

}

// logo-click //

  menuLinks.forEach(link => {
    link.addEventListener('click', () => {

      menuLinks.forEach(l => {
        if (l !== link) {
          l.classList.add('blur');
          l.classList.remove('active');
        } else {
          l.classList.remove('blur');
          l.classList.add('active');
        }
      });

      const target = document.querySelector(link.getAttribute('href'));

      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // scroll-active-state //

  function updateMenuOnScroll() {
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;

    let activeIndex = -1;

    sections.forEach((sec, index) => {
      const secTop = sec.offsetTop;
      const secBottom = secTop + sec.offsetHeight;

      if (
        scrollY + viewportHeight / 2 >= secTop &&
        scrollY + viewportHeight / 2 < secBottom
      ) {
        activeIndex = index;
      }
    });

      menuLinks.forEach((link, index) => {
        if (index === activeIndex) {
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


  // === projects-overlay === //

 document.querySelectorAll('.project-card').forEach(proj => {

  const overlay = document.createElement('div');
  overlay.classList.add('projects-overlay');

  overlay.innerHTML = `
    <button class="overlay-close">×</button>
    <div class="overlay-content">${proj.dataset.info}</div>
  `;

  document.body.appendChild(overlay);


  // === desktop hover ===

  proj.addEventListener('mouseenter', () => {

    if (window.innerWidth > 768) {
      overlay.style.opacity = '1';
    }

  });


  proj.addEventListener('mouseleave', () => {

    if (window.innerWidth > 768) {
      overlay.style.opacity = '0';
    }

  });


  // === mobile click ===

  proj.addEventListener('click', () => {

    if (window.innerWidth <= 768) {
      overlay.classList.add('open');
    }

  });


  // === mobile close ===

  overlay.querySelector('.overlay-close').addEventListener('click', () => {

    overlay.classList.remove('open');
    overlay.style.opacity = '0';

  });

});

  // === light-mode / dark-mode === //

  const savedTheme = localStorage.getItem("theme");

  // system-theme erkennen //
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  // initial-theme setzen //
  if (savedTheme) {

    document.body.classList.add(savedTheme);

  } else {

  document.body.classList.add(
    systemDark ? "dark-mode" : "light-mode"
  );
  }

  // toggle-button //
  const toggleButton = document.getElementById("theme-toggle");

    if (toggleButton) {

    toggleButton.addEventListener("click", () => {

      const isDark =
        document.body.classList.contains("dark-mode");

      if (isDark) {

        document.body.classList.remove("dark-mode");
        document.body.classList.add("light-mode");

        localStorage.setItem("theme", "light-mode");

      } else {

        document.body.classList.remove("light-mode");
        document.body.classList.add("dark-mode");

        localStorage.setItem("theme", "dark-mode");
      }
    });
  }


})
