// Języczek sekcji, która zajmuje środek ekranu, wysuwa się dalej: boczny spis treści pokazuje, gdzie jesteśmy.
let observer: IntersectionObserver | null = null;

const trackSheets = () => {
  observer?.disconnect();
  const sheets = document.querySelectorAll<HTMLElement>('[data-lg-sheet]');
  if (!sheets.length || !('IntersectionObserver' in window)) return;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('is-current', entry.isIntersecting));
    },
    { rootMargin: '-45% 0px -45% 0px' },
  );
  sheets.forEach((sheet) => observer?.observe(sheet));
};

trackSheets();
document.addEventListener('astro:page-load', trackSheets);
