import { useEffect, useRef, useState } from 'react';
import { DealershipConfig, Vehicle } from '../types/vehicle';
import { buildWhatsAppVehicleUrl, formatKm, formatVehiclePrice, getStatusLabel, isZeroKm } from '../utils/whatsapp';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, WhatsAppIcon } from './Icons';

interface Props {
  vehicle: Vehicle | null;
  config: DealershipConfig;
  onClose: () => void;
}

/** Ficha de una unidad: fotos, datos y los tres vendedores para elegir. */
export function VehicleSheet({ vehicle, config, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [photo, setPhoto] = useState(0);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (vehicle && !d.open) {
      setPhoto(0);
      d.showModal();
      stripRef.current?.scrollTo({ left: 0 });
    } else if (!vehicle && d.open) d.close();
  }, [vehicle]);

  const go = (i: number) => {
    const strip = stripRef.current;
    if (!strip || !vehicle) return;
    const next = Math.max(0, Math.min(vehicle.images.length - 1, i));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    strip.scrollTo({ left: next * strip.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };

  const onScroll = () => {
    const strip = stripRef.current;
    if (strip) setPhoto(Math.round(strip.scrollLeft / Math.max(1, strip.clientWidth)));
  };

  const v = vehicle;
  const facts: [string, string][] = v
    ? [
        ['Estado', isZeroKm(v) ? '0 KM' : 'Usado'],
        ...(isZeroKm(v) ? [] : ([['Año', String(v.year)], ['Kilómetros', formatKm(v.km)]] as [string, string][])),
        ['Tipo', v.category],
        ['Caja', v.transmission],
        ['Combustible', v.fuel],
        ['Color', v.color],
        ['Dónde está', `${v.location ?? config.address}, ${config.city}`],
      ]
    : [];

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {v && (
        <div className="sheet-body">
          <div className="sheet-photos">
            <div className="strip" ref={stripRef} onScroll={onScroll} tabIndex={0} aria-label="Fotos de la unidad">
              {v.images.map((src, i) => (
                <img
                  key={src + i}
                  src={src}
                  alt={`${v.brand} ${v.model}, foto ${i + 1} de ${v.images.length}`}
                  loading={i < 2 ? 'eager' : 'lazy'}
                />
              ))}
            </div>
            {v.images.length > 1 && (
              <div className="strip-controls">
                <button type="button" onClick={() => go(photo - 1)} disabled={photo === 0} aria-label="Foto anterior">
                  <ChevronLeftIcon />
                </button>
                <span aria-live="polite">
                  {photo + 1} de {v.images.length}
                </span>
                <button
                  type="button"
                  onClick={() => go(photo + 1)}
                  disabled={photo >= v.images.length - 1}
                  aria-label="Foto siguiente"
                >
                  <ChevronRightIcon />
                </button>
              </div>
            )}
          </div>

          <div className="sheet-info">
            <form method="dialog" className="sheet-close">
              <button type="submit" aria-label="Cerrar ficha">
                <CloseIcon />
              </button>
            </form>
            <h2 className="ts-title" id="sheet-title">
              {v.brand} {v.model}
            </h2>
            <p className="sheet-version">{v.version}</p>
            <p className="sheet-price">
              {formatVehiclePrice(v)}
              {v.priceNote ? ` · ${v.priceNote}` : ''}
              {v.status !== 'disponible' && <span className={`state state-${v.status}`}>{getStatusLabel(v.status)}</span>}
            </p>

            <dl className="facts">
              {facts.map(([k, val]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{val}</dd>
                </div>
              ))}
            </dl>

            <p className="sheet-desc">{v.description}</p>
            {v.highlights.length > 0 && (
              <ul className="highlights">
                {v.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}

            <h3 className="sellers-title">Consultá con quien prefieras</h3>
            <ul className="sheet-sellers">
              {config.sellers.map((s) => (
                <li key={s.id}>
                  <a className="btn btn-green" href={buildWhatsAppVehicleUrl(v, config, s)} target="_blank" rel="noopener">
                    <WhatsAppIcon size={18} />
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
            {v.instagramPostUrl && (
              <a className="quiet-link" href={v.instagramPostUrl} target="_blank" rel="noopener">
                Ver la publicación en Instagram
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
