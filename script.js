/*
============================================================
CodeBuddy Hero Section JavaScript
============================================================

Developer notes:
- No external library required.
- Targets only the CodeBuddy hero section.
- Controls:
  1) rotating helper message
  2) portal mouse parallax
  3) floating particles
  4) sequential service-card reveal animation
- Load with defer before </body>.
============================================================
*/

(function () {
      const scene = document.getElementById('cbBgScene');
      const hero = document.querySelector('.cb-luxury-hero');
      const message = document.getElementById('cbMessageText');

      const messages = [
        'You bring the <b>ideas</b> and business expertise.',
        'CodeBuddy provides the <b>canvas, tools, and engineers</b>.',
        'Build web apps, dashboards, workflows, portals, and <b>more</b>.',
        'Launch software that is faster, easier, and <b>more reliable</b>.'
      ];

      let messageIndex = 0;

      function cycleMessage() {
        if (!message) return;
        message.style.opacity = '0';
        message.style.transform = 'translateY(6px)';

        setTimeout(function () {
          message.innerHTML = messages[messageIndex];
          message.style.opacity = '1';
          message.style.transform = 'translateY(0)';
          messageIndex = (messageIndex + 1) % messages.length;
        }, 180);
      }

      cycleMessage();
      setInterval(cycleMessage, 3500);

      if (scene && window.matchMedia('(pointer: fine)').matches) {
        hero.addEventListener('pointermove', function (event) {
          const rect = hero.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          scene.style.transform = 'rotateX(' + (3.5 - y * 4.5).toFixed(2) + 'deg) rotateY(' + (-5 + x * 6).toFixed(2) + 'deg) translateY(-2px)';
        });

        hero.addEventListener('pointerleave', function () {
          scene.style.transform = 'rotateX(3.5deg) rotateY(-5deg)';
        });
      }

      function createParticle() {
        if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const particle = document.createElement('span');
        particle.className = 'cb-particle';

        const particleType = Math.random();
        if (particleType > 0.68 && particleType <= 0.88) {
          particle.classList.add('is-soft');
        } else if (particleType > 0.88) {
          particle.classList.add('is-streak');
        }

        const startX = 40 + Math.random() * 55;
        const startY = 30 + Math.random() * 58;
        const drift = (Math.random() * 90 - 45).toFixed(0) + 'px';
        const duration = 4.8 + Math.random() * 3.6;

        particle.style.left = startX + '%';
        particle.style.top = startY + '%';
        particle.style.setProperty('--px', drift);
        particle.style.animationDuration = duration + 's';

        hero.appendChild(particle);

        setTimeout(function () {
          particle.remove();
        }, duration * 1000 + 250);
      }

      for (let i = 0; i < 16; i += 1) {
        setTimeout(createParticle, i * 150);
      }

      setInterval(createParticle, 420);

      const modules = Array.from(document.querySelectorAll('.cb-module'));
      const rays = Array.from(document.querySelectorAll('.cb-portal-ray'));
      hero.classList.add('cb-animate-start');

      function revealPortalServices() {
        modules.forEach(function (module) {
          module.classList.remove('is-visible', 'is-current');
        });

        rays.forEach(function (ray) {
          ray.classList.remove('is-active');
        });

        modules.forEach(function (module, index) {
          setTimeout(function () {
            module.classList.add('is-visible', 'is-current');

            if (rays[index]) {
              rays[index].classList.remove('is-active');
              void rays[index].offsetWidth;
              rays[index].classList.add('is-active');
            }

            setTimeout(function () {
              module.classList.remove('is-current');
            }, 1450);
          }, 420 + index * 430);
        });
      }

      revealPortalServices();
      setInterval(revealPortalServices, 9000);
    })();
