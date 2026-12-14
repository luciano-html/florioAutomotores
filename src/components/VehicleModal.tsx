import React, { useEffect, useId, useRef, useState } from 'react';
import { DealershipConfig, Vehicle } from '../types/vehicle';
import {
  buildWhatsAppVehicleUrl,
  formatKm,
  formatVehiclePrice,
  formatYear,
  getStatusLabel,
  isZeroKm,
} from '../utils/whatsapp';
import {
  CheckSealIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  ExpandIcon,
  WhatsAppIcon,
} from './Icons';

interface VehicleModalProps {
  vehicle: Vehicle | null;
  config: DealershipConfig;
  onClose: () => void;
  /** Abrir la ficha directo en la elección de vendedor (botón "Consultar" de la tarjeta) */
  focusSellers?: boolean;
}

export const VehicleModal: React.FC<VehicleModalProps> = ({
  vehicle,
  config,
  onClose,
  focusSellers = false,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sellersRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const programmaticTargetRef = useRef<number | null>(null);
  const programmaticClearTimerRef = useRef<number | undefined>(undefined);
  const titleId = useId();
  const lightboxTitleId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [settledAnnouncement, setSettledAnnouncement] = useState('');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Desde el botón "Consultar" de la tarjeta: llevar a los vendedores y enfocar el primero.
  useEffect(() => {
    if (!vehicle || !focusSellers) return;
    const t = window.setTimeout(() => {
      const box = sellersRef.current;
      if (!box) return;
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      box.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      box.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
    }, 120);
    return () => window.clearTimeout(t);
  }, [vehicle, focusSellers]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (vehicle) {
      programmaticTargetRef.current = null;
      setActiveIndex(0);
      setSettledAnnouncement('');
      setLightboxOpen(false);
      if (!dialog.open) {
        dialog.showModal();
      }
      if (trackRef.current) {
        trackRef.current.scrollTo({ left: 0, behavior: 'instant' as ScrollBehavior });
      }
    } else {
      programmaticTargetRef.current = null;
      setLightboxOpen(false);
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [vehicle]);

  // Sync top-layer photo lightbox <dialog>
  useEffect(() => {
    const lb = lightboxRef.current;
    if (!lb) return;

    if (lightboxOpen && vehicle) {
      if (!lb.open) {
        lb.showModal();
      }
    } else if (lb.open) {
      lb.close();
    }
  }, [lightboxOpen, vehicle]);

  // Fallback click-outside closing for browsers without <dialog closedby="any">
  useEffect(() => {
    if ('closedBy' in HTMLDialogElement.prototype) return;

    const attachBackdropClose = (el: HTMLDialogElement | null) => {
      if (!el) return () => {};
      const handleClick = (event: MouseEvent) => {
        if (event.target !== el) return;
        const rect = el.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) {
          el.close();
        }
      };
      el.addEventListener('click', handleClick);
      return () => el.removeEventListener('click', handleClick);
    };

    const cleanupMain = attachBackdropClose(dialogRef.current);
    const cleanupLb = attachBackdropClose(lightboxRef.current);
    return () => {
      cleanupMain();
      cleanupLb();
    };
  }, []);

  // Track active slide on scroll + announce after scroll settles
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !vehicle || vehicle.images.length <= 1) return;

    let rafId = 0;
    let settleTimer: number | undefined;

    const computeIndex = () => {
      const width = track.clientWidth || 1;
      return Math.max(
        0,
        Math.min(vehicle.images.length - 1, Math.round(track.scrollLeft / width))
      );
    };

    const supportsScrollEnd = 'onscrollend' in HTMLElement.prototype;

    const onScroll = () => {
      if (programmaticTargetRef.current === null) {
        if (!rafId) {
          rafId = window.requestAnimationFrame(() => {
            rafId = 0;
            if (programmaticTargetRef.current === null) {
              setActiveIndex(computeIndex());
            }
          });
        }
      }

      if (!supportsScrollEnd) {
        window.clearTimeout(settleTimer);
        settleTimer = window.setTimeout(() => {
          const idx = programmaticTargetRef.current ?? computeIndex();
          programmaticTargetRef.current = null;
          setActiveIndex(idx);
          setSettledAnnouncement(`Foto ${idx + 1} de ${vehicle.images.length}`);
        }, 180);
      }
    };

    const onScrollEnd = () => {
      const idx = programmaticTargetRef.current ?? computeIndex();
      programmaticTargetRef.current = null;
      window.clearTimeout(programmaticClearTimerRef.current);
      setActiveIndex(idx);
      setSettledAnnouncement(`Foto ${idx + 1} de ${vehicle.images.length}`);
    };

    const onManualInput = () => {
      programmaticTargetRef.current = null;
      window.clearTimeout(programmaticClearTimerRef.current);
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('pointerdown', onManualInput, { passive: true });
    track.addEventListener('wheel', onManualInput, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', onScrollEnd);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.clearTimeout(programmaticClearTimerRef.current);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('pointerdown', onManualInput);
      track.removeEventListener('wheel', onManualInput);
      track.removeEventListener('scrollend', onScrollEnd);
    };
  }, [vehicle]);

  const scrollToSlide = (targetIdx: number) => {
    const track = trackRef.current;
    if (!vehicle) return;
    const count = vehicle.images.length;
    const wrapped = ((targetIdx % count) + count) % count;
    programmaticTargetRef.current = wrapped;
    window.clearTimeout(programmaticClearTimerRef.current);
    setActiveIndex(wrapped);
    setSettledAnnouncement(`Foto ${wrapped + 1} de ${count}`);

    if (track) {
      const slide = track.children[wrapped] as HTMLElement | undefined;
      if (slide) {
        track.scrollTo({
          left: slide.offsetLeft,
          behavior: lightboxOpen ? ('instant' as ScrollBehavior) : undefined,
        });
      }
    }

    programmaticClearTimerRef.current = window.setTimeout(() => {
      programmaticTargetRef.current = null;
    }, lightboxOpen ? 50 : 600);
  };

  // Keyboard arrows inside fullscreen lightbox
  useEffect(() => {
    if (!lightboxOpen || !vehicle || vehicle.images.length <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollToSlide(activeIndex - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        scrollToSlide(activeIndex + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const activePhotoSrc = vehicle?.images[activeIndex] ?? vehicle?.images[0] ?? '';

  return (
    <>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = '';
          setLightboxOpen(false);
          onClose();
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {vehicle && (
          <div className="modal-shell">
          <div className="modal-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span className={`status-badge status-${vehicle.status}`}>
                {vehicle.status === 'disponible' && <CheckSealIcon size={15} />}
                {getStatusLabel(vehicle.status)}
              </span>
              {isZeroKm(vehicle) && <span className="status-badge status-0km">0 KM</span>}
              <span className="tabular" style={{ color: 'var(--color-ink-secondary)', fontSize: '0.92rem' }}>
                {vehicle.category} · {vehicle.location ?? config.address}, {config.city}
              </span>
            </div>
            <form method="dialog">
              <button
                type="submit"
                className="btn-icon-close"
                aria-label="Cerrar ficha del vehículo"
                autoFocus
              >
                <CloseIcon size={20} />
              </button>
            </form>
          </div>

          <div className="modal-content">
            <section
              className="carousel"
              aria-roledescription="carousel"
              aria-label={`Galería fotográfica de ${vehicle.brand} ${vehicle.model}`}
            >
              <div className="carousel-viewport">
                {vehicle.images.length > 1 && (
                  <div className="carousel-controls">
                    <button
                      type="button"
                      className="carousel-btn"
                      onClick={() => scrollToSlide(activeIndex - 1)}
                      aria-label="Foto anterior"
                    >
                      <ChevronLeftIcon size={20} />
                    </button>
                    <button
                      type="button"
                      className="carousel-btn"
                      onClick={() => scrollToSlide(activeIndex + 1)}
                      aria-label="Foto siguiente"
                    >
                      <ChevronRightIcon size={20} />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  className="carousel-expand-btn"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Ampliar foto ${activeIndex + 1} de ${vehicle.brand} ${vehicle.model}`}
                >
                  <ExpandIcon size={16} />
                  <span>Ampliar</span>
                </button>

                <div
                  ref={trackRef}
                  className="carousel-track"
                  tabIndex={0}
                  role="group"
                  aria-label="Fotografías"
                >
                  {vehicle.images.map((src, idx) => (
                    <div
                      key={`${vehicle.id}-img-${idx}`}
                      className="carousel-slide"
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${idx + 1} de ${vehicle.images.length}`}
                    >
                      <img
                        src={src}
                        alt={`${vehicle.brand} ${vehicle.model} — Vista ${idx + 1}`}
                        width={800}
                        height={500}
                        draggable={false}
                        onClick={() => {
                          setActiveIndex(idx);
                          setLightboxOpen(true);
                        }}
                        loading={idx === 0 ? undefined : 'lazy'}
                        {...(idx === 0 ? {} : ({ fetchpriority: 'low' } as Record<string, string>))}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <p className="visually-hidden" role="status" aria-live="polite">
                {settledAnnouncement}
              </p>

              {vehicle.images.length > 1 && (
                <nav className="carousel-markers" aria-label="Elegir fotografía">
                  {vehicle.images.map((_, idx) => (
                    <button
                      key={`marker-${idx}`}
                      type="button"
                      className="carousel-marker"
                      aria-label={`Ir a foto ${idx + 1}`}
                      aria-current={activeIndex === idx ? 'true' : undefined}
                      onClick={() => scrollToSlide(idx)}
                    />
                  ))}
                </nav>
              )}
            </section>

            <div>
              <h1
                id={titleId}
                style={{ fontSize: '2.2rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}
              >
                {vehicle.brand} {vehicle.model}
              </h1>
              <p style={{ color: 'var(--color-ink-secondary)', marginBottom: '0.75rem' }}>
                {vehicle.version} · Color {vehicle.color}
              </p>

              <div
                className="tabular"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 800,
                  fontSize: '1.65rem',
                  color: 'var(--color-white)',
                  marginBottom: vehicle.priceNote ? '0.2rem' : '0.75rem',
                }}
              >
                {vehicle.priceMode === 'consultar' ? 'Precio a consultar' : `Precio: ${formatVehiclePrice(vehicle)}`}
              </div>
              {vehicle.priceNote && (
                <p style={{ color: 'var(--color-accent-text)', fontWeight: 600, fontSize: '0.92rem', marginBottom: '0.75rem' }}>
                  {vehicle.priceNote}
                </p>
              )}

              {vehicle.status === 'vendido' ? (
                <span className="btn-primary" style={{ width: '100%', opacity: 0.55, pointerEvents: 'none' }}>
                  Unidad ya vendida
                </span>
              ) : (
                <div ref={sellersRef} className="detail-sellers" role="group" aria-labelledby={`${titleId}-sellers`}>
                  <p id={`${titleId}-sellers`} className="detail-sellers-title">
                    Consultá por WhatsApp con el vendedor que prefieras
                  </p>
                  <ul>
                    {config.sellers.map((seller) => (
                      <li key={seller.id}>
                        <a
                          href={buildWhatsAppVehicleUrl(vehicle, config, seller)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="detail-seller"
                          aria-label={`Consultar por ${vehicle.brand} ${vehicle.model} con ${seller.name} por WhatsApp (${seller.display})`}
                        >
                          <WhatsAppIcon size={20} />
                          <span>
                            <strong>{seller.name}</strong>
                            <small className="tabular">{seller.display}</small>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="detail-specs-grid">
                {isZeroKm(vehicle) ? (
                  <div className="detail-spec-box">
                    <span className="detail-spec-label">Condición</span>
                    <span className="detail-spec-val">0 KM</span>
                  </div>
                ) : (
                  <>
                    <div className="detail-spec-box">
                      <span className="detail-spec-label">Año modelo</span>
                      <span className="detail-spec-val">{vehicle.year}</span>
                    </div>
                    <div className="detail-spec-box">
                      <span className="detail-spec-label">Kilometraje</span>
                      <span className="detail-spec-val">{formatKm(vehicle.km)}</span>
                    </div>
                  </>
                )}
                <div className="detail-spec-box">
                  <span className="detail-spec-label">Transmisión</span>
                  <span className="detail-spec-val">{vehicle.transmission}</span>
                </div>
                <div className="detail-spec-box">
                  <span className="detail-spec-label">Combustible</span>
                  <span className="detail-spec-val">{vehicle.fuel}</span>
                </div>
              </div>

              <p style={{ color: 'var(--color-ink-secondary)', fontSize: '0.96rem' }}>
                {vehicle.description}
              </p>

              {vehicle.highlights.length > 0 && (
                <ul className="highlights-list">
                  {vehicle.highlights.map((item, i) => (
                    <li key={i}>
                      <CheckSealIcon size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

            </div>
          </div>
        </div>
      )}
      </dialog>

      <dialog
        ref={lightboxRef}
        className="lightbox-dialog"
        aria-labelledby={lightboxTitleId}
        onClose={() => {
          if (lightboxRef.current) lightboxRef.current.returnValue = '';
          setLightboxOpen(false);
        }}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        {vehicle && lightboxOpen && (
          <>
            <div className="modal-topbar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <strong
                  id={lightboxTitleId}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.03em',
                  }}
                >
                  {vehicle.brand} {vehicle.model} ({formatYear(vehicle)})
                </strong>
                <span className="tabular" style={{ color: 'var(--color-ink-secondary)', fontSize: '0.9rem' }}>
                  Foto {activeIndex + 1} de {vehicle.images.length}
                </span>
              </div>
              <button
                type="button"
                className="btn-icon-close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Cerrar foto ampliada"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="lightbox-stage">
              {vehicle.images.length > 1 && (
                <div className="carousel-controls">
                  <button
                    type="button"
                    className="carousel-btn"
                    onClick={() => scrollToSlide(activeIndex - 1)}
                    aria-label="Foto ampliada anterior"
                  >
                    <ChevronLeftIcon size={22} />
                  </button>
                  <button
                    type="button"
                    className="carousel-btn"
                    onClick={() => scrollToSlide(activeIndex + 1)}
                    aria-label="Foto ampliada siguiente"
                  >
                    <ChevronRightIcon size={22} />
                  </button>
                </div>
              )}

              <img
                src={activePhotoSrc}
                alt={`${vehicle.brand} ${vehicle.model} — Vista ampliada ${activeIndex + 1}`}
                draggable={false}
              />
            </div>

            {vehicle.images.length > 1 ? (
              <div className="lightbox-footer">
                <span style={{ color: 'var(--color-ink-muted)', fontSize: '0.85rem' }}>
                  Usá las flechas para recorrer todas las fotos
                </span>
                <nav className="carousel-markers" aria-label="Elegir fotografía ampliada">
                  {vehicle.images.map((_, idx) => (
                    <button
                      key={`lb-marker-${idx}`}
                      type="button"
                      className="carousel-marker"
                      aria-label={`Ver foto ${idx + 1} en grande`}
                      aria-current={activeIndex === idx ? 'true' : undefined}
                      onClick={() => scrollToSlide(idx)}
                    />
                  ))}
                </nav>
              </div>
            ) : (
              <div className="lightbox-footer" />
            )}
          </>
        )}
      </dialog>
    </>
  );
};
