
document.addEventListener('DOMContentLoaded', () => {


  const typedCmd = document.getElementById('typedCmd');
  const cursorBlock = document.getElementById('cursorBlock');

  if (typedCmd) {
    const commands = [
      'whoami',
      'cat about.txt',
      'git log --oneline',
      'ls -la projects/',
    ];
    let cmdIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let pauseTimer = null;

    function typeStep() {
      const current = commands[cmdIdx];

      if (!deleting) {
        // Typing forward
        charIdx++;
        typedCmd.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          // Pause at end before deleting
          deleting = true;
          pauseTimer = setTimeout(typeStep, 2000);
          return;
        }
        setTimeout(typeStep, 75 + Math.random() * 40);
      } else {
        // Deleting
        charIdx--;
        typedCmd.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          cmdIdx = (cmdIdx + 1) % commands.length;
          setTimeout(typeStep, 400);
          return;
        }
        setTimeout(typeStep, 35);
      }
    }

    // Start after a short delay
    setTimeout(typeStep, 800);
  }


  // ----------------------------------------------------------
  // 2. SCROLL REVEAL (IntersectionObserver)
  //    Adds .reveal class to elements, then .visible on entry
  // ----------------------------------------------------------
  const revealTargets = document.querySelectorAll(
    '.bento-card, .about-layout, .post-row, .featured-post, .contact-layout, .book-list, .tag-list, .callout'
  );

  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger siblings in the same parent
        const siblings = [...entry.target.parentElement.children].filter(c => c.classList.contains('reveal'));
        const idx = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${idx * 60}ms`;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealTargets.forEach(el => revealObserver.observe(el));


  // ----------------------------------------------------------
  // 3. MOBILE NAV TOGGLE
  // ----------------------------------------------------------
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      // Animate hamburger → X
      const spans = menuToggle.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(4px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(4px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.querySelectorAll('span').forEach(s => {
          s.style.transform = '';
          s.style.opacity = '';
        });
      });
    });
  }


  // ----------------------------------------------------------
  // 4. CONTACT FORM
  //    Client-side validation + simulated send delay
  // ----------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const message = document.getElementById('message')?.value.trim();

      if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
      }

      // Basic email format check
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Simulate sending
      submitBtn.textContent = '// sending...';
      submitBtn.disabled = true;

      setTimeout(() => {
        contactForm.reset();
        submitBtn.textContent = 'send_message()';
        submitBtn.disabled = false;
        if (formSuccess) {
          formSuccess.style.display = 'block';
          setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
        }
      }, 1400);
    });
  }


  // ----------------------------------------------------------
  // 5. BLOG TAG FILTER
  //    Shows/hides .post-row elements by data-tag attribute
  // ----------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const postRows = document.querySelectorAll('.post-row');

  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const tag = btn.dataset.tag;

        postRows.forEach(row => {
          const match = tag === 'all' || row.dataset.tag === tag;
          row.classList.toggle('hidden', !match);
        });
      });
    });
  }


  // ----------------------------------------------------------
  // 6. NAV SCROLL EFFECT
  // ----------------------------------------------------------
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }


  // ----------------------------------------------------------
  // 7. DYNAMIC FOOTER YEAR
  // ----------------------------------------------------------
  document.querySelectorAll('#year').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

});