import { useEffect, useState } from 'react';
import { VARIANTS, VariantId } from './variantsMeta';

/** Selector de propuestas: una píldora chica abajo a la izquierda que abre un menú compacto. */
export function VariantSwitcher({ current }: { current: VariantId }) {
  const [open, setOpen] = useState(false);
  // Se esconde al bajar (para no tapar títulos ni filtros) y vuelve al subir o cerca del inicio.
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > 240 && y > last);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className="vx-switcher" aria-label="Elegir propuesta" data-hidden={hidden && !open}>
      {open && (
        <ul id="vx-switcher-menu">
          <li>
            <a href="./">Inicio</a>
          </li>
          {VARIANTS.map((v) => (
            <li key={v.id}>
              <a href={v.href} aria-current={v.id === current ? 'page' : undefined}>
                {v.name}
              </a>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        className="vx-switcher-toggle"
        aria-expanded={open}
        aria-controls="vx-switcher-menu"
        onClick={() => setOpen(!open)}
      >
        Propuestas
      </button>
    </nav>
  );
}
