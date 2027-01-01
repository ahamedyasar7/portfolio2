document.addEventListener('DOMContentLoaded', () => {

  /* =========================
     STAT COUNTER
  ========================= */

  const counters = document.querySelectorAll('.stat-number');

  const formatStat = (value) => {
    if (value >= 1000) {
      const scaled = (value / 1000).toFixed(1).replace(/\.0$/, '');
      return `${scaled}K+`;
    }
    return value.toString();
  };

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = Number(counter.getAttribute('data-target'));

      if (!Number.isFinite(target) || target < 0) {
        counter.innerText = '0';
        return;
      }

      const duration = 1200;
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const currentValue = Math.floor(target * progress);
        counter.innerText = formatStat(currentValue);

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = formatStat(target);
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const statsSection = document.querySelector('.stats-section');

  if (statsSection) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounters();
            obs.disconnect();
          }
        });
      },
      {
        threshold: 0.5
      }
    );

    observer.observe(statsSection);
  }


  /* =========================
     HERO VIDEO SCROLL FADE & PARALLAX
  ========================= */

  const heroWrapper = document.querySelector('.hero-video-wrapper');
  const heroVideo = document.getElementById('heroBgVideo');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroVideo && heroWrapper) {
    if (prefersReducedMotion) {
      heroVideo.pause();
    } else {
      let ticking = false;

      const updateVideoOnScroll = () => {
        const wrapperHeight = heroWrapper.offsetHeight || 1;
        const scrollY = window.scrollY;
        const progress = Math.min(Math.max(scrollY / (wrapperHeight * 0.9), 0), 1);

        // Gentle downward parallax + smooth fade out before Skills
        const translateY = scrollY * 0.28;
        const opacity = 0.72 * (1 - progress * 0.92);

        heroVideo.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(1.06)`;
        heroVideo.style.opacity = opacity.toFixed(3);

        ticking = false;
      };

      const onScroll = () => {
        if (!ticking) {
          requestAnimationFrame(updateVideoOnScroll);
          ticking = true;
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', updateVideoOnScroll, { passive: true });
      updateVideoOnScroll();
    }
  }

});
