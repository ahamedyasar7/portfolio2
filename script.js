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

});