import { useEffect, useState } from 'react';
import { VARIANTS, VariantId } from './variantsMeta';

/** Selector de propuestas: una píldora chica abajo a la izquierda que abre un menú compacto. */
export function VariantSwitcher({ current }: { current: VariantId }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className="vx-switcher" aria-label="Elegir propuesta">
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
