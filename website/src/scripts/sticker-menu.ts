const STICKER_SCROLL_Y = 56;

function syncStickerMenu(): void {
  const header = document.getElementById('site-header');
  if (!header) return;
  const compact = window.scrollY > STICKER_SCROLL_Y;
  header.classList.toggle('is-sticker', compact);

  const bleed = compact ? 72 : header.getBoundingClientRect().height || 80;
  document.documentElement.style.setProperty('--labore-header-bleed', `${bleed}px`);
}

export function initStickerMenu(): void {
  syncStickerMenu();
  window.addEventListener('scroll', syncStickerMenu, { passive: true });
  window.addEventListener('resize', syncStickerMenu, { passive: true });
}

initStickerMenu();
document.addEventListener('astro:page-load', () => {
  syncStickerMenu();
});