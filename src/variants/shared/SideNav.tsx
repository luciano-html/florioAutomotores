import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon, PalazzoEmblem } from '../../components/Icons';
import { NavAction, NavLinkItem, NavSection, NavSectionId } from './navContent';

interface SideNavProps {
  id: string;
  open: boolean;
  sections: NavSection[];
  activeId: NavSectionId;
  /** nivel de drill-down en mobile: 1 = lista de secciones, 2 = links de la sección */
  level: 1 | 2;
  onSelectSection: (id: NavSectionId) => void;
  onBack: () => void;
  onClose: () => void;
  onAction: (action: NavAction) => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Sidebar izquierdo con 2 columnas (formato Ferrari). Cierra con Esc, backdrop y ✕; focus trap; scroll lock. */
export function SideNav({
  id,
  open,
  sections,
  activeId,
  level,
  onSelectSection,
  onBack,
  onClose,
  onAction,
}: SideNavProps) {
  const panelRef = useRef<HTMLElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const baseId = useId();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const active = sections.find((s) => s.id === activeId) ?? sections[0];

  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }, 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (current === first || !panelRef.current.contains(current))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || !panelRef.current.contains(current))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      openerRef.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    setOpenAccordion(null);
  }, [activeId, open]);

  const renderLink = (link: NavLinkItem) => {
    if (link.detail) {
      const expanded = openAccordion === link.id;
      const panelId = `${baseId}-${link.id}`;
      return (
        <li key={link.id} className="vx-side-item">
          <button
            type="button"
            className="vx-side-link"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setOpenAccordion(expanded ? null : link.id)}
          >
            <span>{link.label}</span>
            <ChevronDownIcon size={18} className="vx-side-caret" />
          </button>
          <div id={panelId} className="vx-side-detail" hidden={!expanded}>
            {link.detail.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            {link.detail.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
          </div>
        </li>
      );
    }
    if (link.href) {
      return (
        <li key={link.id} className="vx-side-item">
          <a
            className="vx-side-link"
            href={link.href}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span>{link.label}</span>
            {link.meta && <span className="vx-side-meta tabular">{link.meta}</span>}
          </a>
        </li>
      );
    }
    return (
      <li key={link.id} className="vx-side-item">
        <button type="button" className="vx-side-link" onClick={() => link.action && onAction(link.action)}>
          <span>{link.label}</span>
          {link.meta && <span className="vx-side-meta tabular">{link.meta}</span>}
        </button>
      </li>
    );
  };

  return (
    <div className="vx-sidenav-root" data-open={open ? 'true' : 'false'}>
      <div className="vx-backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        ref={panelRef}
        id={id}
        className="vx-sidenav"
        role="dialog"
        aria-modal="true"
        aria-label="Menú del sitio"
        data-level={level}
        aria-hidden={!open}
      >
        <div className="vx-side-actions">
          <PalazzoEmblem size={40} />
          <button type="button" className="vx-side-close" onClick={onClose} aria-label="Cerrar menú" data-autofocus>
            <CloseIcon size={18} />
          </button>
        </div>

        <nav className="vx-side-cols" aria-label="Secciones">
          <div className="vx-side-col vx-side-col-1">
            <p className="vx-side-label">Menú</p>
            <ul>
              {sections.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    className="vx-side-cat"
                    aria-current={s.id === active.id ? 'true' : undefined}
                    onClick={() => onSelectSection(s.id)}
                  >
                    <span>{s.label}</span>
                    <ChevronRightIcon size={18} />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="vx-side-col vx-side-col-2" key={active.id}>
            <button type="button" className="vx-side-back" onClick={onBack}>
              <ChevronLeftIcon size={18} /> Volver
            </button>
            <p className="vx-side-label">{active.label}</p>
            <ul>{active.links.map(renderLink)}</ul>
          </div>
        </nav>
      </aside>
    </div>
  );
}
