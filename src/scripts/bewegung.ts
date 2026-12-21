/**
 * Bewegung auf der Seite, sparsam eingesetzt:
 * - [data-beobachten] bekommt die Klasse "sichtbar", sobald es im Bild ist (startet kleine Zeichnungen einmalig).
 * Inhalte sind nie versteckt: Ohne JavaScript oder mit "Bewegung reduzieren" ist alles sofort lesbar.
 */
const elemente = document.querySelectorAll<HTMLElement>('[data-beobachten]');

if ('IntersectionObserver' in window) {
  const beobachter = new IntersectionObserver(
    (eintraege) => {
      eintraege.forEach((eintrag) => {
        if (!eintrag.isIntersecting) return;
        eintrag.target.classList.add('sichtbar');
        beobachter.unobserve(eintrag.target);
      });
    },
    { threshold: 0.45 },
  );
  elemente.forEach((element) => beobachter.observe(element));
} else {
  elemente.forEach((element) => element.classList.add('sichtbar'));
}
