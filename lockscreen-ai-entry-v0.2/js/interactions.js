(function () {
  // Each phone column is 320px wide; fit phones (393px) inside that
  function fitPhones() {
    document.querySelectorAll('.phone-wrapper').forEach((wrap) => {
      const parent = wrap.parentElement; // .frame
      const cellW = parent.clientWidth;
      const PHONE_W = 393 + 8;
      const scale = Math.min(cellW / PHONE_W, 1);
      wrap.style.setProperty('--device-scale', scale.toFixed(4));
      wrap.style.height = (852 * scale + 24) + 'px';
    });
  }
  fitPhones();
  window.addEventListener('resize', fitPhones);

  // Light interactivity — chip toggle, glow click reveals "this would advance to bridge"
  document.querySelectorAll('.chip').forEach((c) => {
    c.addEventListener('click', () => c.classList.toggle('active'));
  });

  // Like/heart toggle
  document.querySelectorAll('.like-stat').forEach((stat) => {
    stat.addEventListener('click', (e) => {
      e.stopPropagation();
      const heart = stat.querySelector('.heart');
      const liked = stat.dataset.liked === '1';
      stat.dataset.liked = liked ? '0' : '1';
      if (heart) {
        heart.textContent = liked ? '♡' : '♥';
        heart.style.color = liked ? '' : 'var(--liked-red)';
      }
    });
  });

  // ChatGPT CTA — purely decorative, ripple on click
  document.querySelectorAll('.cgpt-jump').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const ripple = document.createElement('span');
      const rect = btn.getBoundingClientRect();
      ripple.style.cssText = `position:absolute;left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,0.35);transform:translate(-50%,-50%);pointer-events:none;animation:ripple 0.6s ease-out forwards;`;
      btn.style.position = 'relative';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject ripple keyframes
  const style = document.createElement('style');
  style.textContent = `@keyframes ripple { to { width: 320px; height: 320px; opacity: 0; } }`;
  document.head.appendChild(style);
})();
