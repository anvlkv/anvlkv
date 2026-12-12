import { onCleanup, onMount } from 'solid-js';

/** Degrees of lean at the far edge of the viewport. */
const MAX_TILT = 9;

// Each lens lets a different corner of every card lean forward. The axis sign
// flips per lens; the direction still comes from the card's offset to the
// centre of the screen.
const CORNERS: Record<string, [number, number]> = {
  hiring: [1, 1],
  audio: [-1, 1],
  rust: [1, -1],
  product: [-1, -1],
};

function checkedLens(): string {
  return document.querySelector<HTMLInputElement>('input[name="lens"]:checked')?.value ?? 'hiring';
}

/**
 * Leans every `[data-tilt]` card toward the centre of the screen, so the grid
 * reads as one concave arrangement. The selected lens decides which corner of
 * each card leans forward.
 *
 * Positions come from offsetLeft/offsetTop, not getBoundingClientRect: the
 * cards are themselves transformed, so the projected box would feed each tilt
 * back into its own measurement.
 */
export default function CardTilt() {
  onMount(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (cards.length === 0) return;

    let frame = 0;

    const apply = () => {
      frame = 0;
      if (reduce.matches) return;

      const [cornerX, cornerY] = CORNERS[checkedLens()] ?? CORNERS.hiring;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const halfW = vw / 2 || 1;
      const halfH = vh / 2 || 1;
      const scrollX = window.scrollX;
      const scrollY = window.scrollY;

      // Read every layout box first, then write, so layout is touched once.
      const boxes = cards.map((card) => {
        let left = 0;
        let top = 0;
        let node: HTMLElement | null = card;
        while (node) {
          left += node.offsetLeft;
          top += node.offsetTop;
          node = node.offsetParent as HTMLElement | null;
        }
        return {
          x: left + card.offsetWidth / 2 - scrollX,
          y: top + card.offsetHeight / 2 - scrollY,
        };
      });

      cards.forEach((card, index) => {
        const box = boxes[index];
        const ox = Math.max(-1, Math.min(1, (box.x - halfW) / halfW));
        const oy = Math.max(-1, Math.min(1, (box.y - halfH) / halfH));
        // Negative rotateY brings the right edge forward; negative rotateX
        // brings the top edge forward.
        const ry = (cornerX * ox * MAX_TILT).toFixed(2);
        const rx = (-cornerY * oy * MAX_TILT).toFixed(2);
        card.style.setProperty('--rx', `${rx}deg`);
        card.style.setProperty('--ry', `${ry}deg`);
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('change', schedule);
    document.addEventListener('tilt:refresh', schedule);
    reduce.addEventListener('change', schedule);

    // Lens swaps can change card heights; re-measure when the grid reflows.
    const observer = new ResizeObserver(schedule);
    cards.forEach((card) => observer.observe(card));

    onCleanup(() => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('change', schedule);
      document.removeEventListener('tilt:refresh', schedule);
      reduce.removeEventListener('change', schedule);
      observer.disconnect();
    });
  });

  return null;
}
