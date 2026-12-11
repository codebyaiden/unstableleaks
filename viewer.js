// Only approved, public evidence belongs in the static dataset.
export function mountViewer(dialog, main, e, icon, reduced) {
  let index = 0,
    scale = 1,
    x = 0,
    y = 0,
    start,
    origin,
    photo,
    closing = false;
  const points = new Map();
  const buttons = () => Array.from(main.querySelectorAll('[data-photo]'));
  function transform() {
    const bound = (a) => (a * (scale - 1)) / 2;
    x = Math.max(-bound(photo.width), Math.min(bound(photo.width), x));
    y = Math.max(-bound(photo.height), Math.min(bound(photo.height), y));
    photo.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
  }
  function zoom(s) {
    scale = Math.max(1, Math.min(5, s));
    transform();
  }
  function motion(reverse) {
    if (reduced.matches || !photo?.animate) return;
    const a = origin.getBoundingClientRect(),
      b = photo.getBoundingClientRect();
    if (!b.width) return;
    return photo.animate(
      [
        {
          transform: `translate(${a.left + a.width / 2 - innerWidth / 2}px,${a.top + a.height / 2 - innerHeight / 2}px) scale(${a.width / b.width})`,
        },
        { transform: 'none' },
      ],
      { direction: reverse ? 'reverse' : 'normal', duration: 290, easing: 'cubic-bezier(.22,.75,.22,1)' },
    );
  }
  function show(i, first = false) {
    const list = buttons();
    index = (i + list.length) % list.length;
    const img = list[index].querySelector('img');
    if (first) {
      origin = list[index];
      dialog.className = 'viewer';
      dialog.setAttribute('aria-label', 'Evidence');
      const control = (a, label, k) =>
        `<button class="icon-button" aria-label="${label}" data-view="${a}">${icon(k)}</button>`;
      dialog.innerHTML = `<img><div class="row">${list.length > 1 ? control('prev', 'Previous', 'back') + control('next', 'Next', 'arrow') : ''}${control('zoom', 'Toggle zoom', 'search')}${control('close', 'Close', 'close')}</div><p role="status"></p>`;
      photo = dialog.querySelector('img');
      dialog.showModal();
    }
    photo.src = img.src;
    photo.alt = img.alt;
    zoom(1);
    dialog.querySelector('p').textContent = index + 1 + ' / ' + list.length + ' · ' + img.alt;
    if (first) motion(false);
  }
  async function close() {
    if (closing) return;
    closing = true;
    zoom(1);
    await motion(true)?.finished.catch(() => {});
    if (dialog.matches('.viewer')) dialog.close();
    closing = false;
  }
  main.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-photo]');
    if (!b) return;
    const img = b.querySelector('img');
    if (img.hidden) {
      img.hidden = false;
      img.src = img.src;
      b.querySelector('span').hidden = true;
      return;
    }
    if (img.naturalWidth) show(buttons().indexOf(b), true);
  });
  main.addEventListener(
    'error',
    (ev) => {
      const b = ev.target.closest('[data-photo]');
      if (b) b.querySelector('span').hidden = false;
    },
    true,
  );
  dialog.addEventListener('close', () => {
    points.clear();
    photo = null;
    dialog.className = '';
    dialog.setAttribute('aria-label', 'Details');
  });
  dialog.addEventListener('cancel', (ev) => {
    if (photo) {
      ev.preventDefault();
      close();
    }
  });
  dialog.addEventListener('keydown', (ev) => {
    if (photo && scale === 1 && ['ArrowLeft', 'ArrowRight'].includes(ev.key))
      show(index + (ev.key === 'ArrowLeft' ? -1 : 1));
  });
  dialog.addEventListener('click', (ev) => {
    if (!photo) return;
    const k = ev.target.closest('button')?.dataset.view;
    if (k === 'zoom') zoom(scale === 1 ? 2 : 1);
    if (k === 'prev' || k === 'next') show(index + (k === 'prev' ? -1 : 1));
    if (k === 'close' || ev.target === dialog) close();
  });
  const distance = () => {
    const [a, b] = points.values();
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;
  };
  dialog.addEventListener('pointerdown', (ev) => {
    if (ev.target !== photo) return;
    photo.setPointerCapture(ev.pointerId);
    points.set(ev.pointerId, ev);
    start = { x: ev.clientX, y: ev.clientY, px: x, py: y, scale, d: points.size === 2 ? distance() : 0 };
  });
  dialog.addEventListener('pointermove', (ev) => {
    if (!points.has(ev.pointerId) || !photo) return;
    points.set(ev.pointerId, ev);
    if (points.size === 2 && start.d) zoom((start.scale * distance()) / start.d);
    else if (scale > 1 && !start.d) {
      x = start.px + ev.clientX - start.x;
      y = start.py + ev.clientY - start.y;
      transform();
    }
  });
  dialog.addEventListener('pointercancel', () => points.clear());
  dialog.addEventListener('pointerup', (ev) => {
    if (!points.delete(ev.pointerId) || !photo) return;
    const dx = ev.clientX - start.x;
    if (!start.d && scale === 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(ev.clientY - start.y))
      show(index - Math.sign(dx));
  });
  return (l) => {
    const pictures = (l.evidence || []).filter(
      (p) => p.rights === 'approved' && p.alt && p.source && p.src?.startsWith('/assets/'),
    );
    return pictures.length
      ? '<h2>Evidence</h2>' +
          pictures
            .map(
              (p) =>
                `<figure><button data-photo><img alt="${e(p.alt)}" src="${e(p.src)}"><span hidden>Image unavailable · Retry</span></button><figcaption><a href="${e(p.source)}">Source</a></figcaption></figure>`,
            )
            .join('')
      : '';
  };
}
