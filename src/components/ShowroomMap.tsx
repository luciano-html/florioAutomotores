import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { DealershipConfig } from '../types/vehicle';
import { buildWhatsAppGeneralUrl } from '../utils/whatsapp';
import {
  CheckSealIcon,
  ClockIcon,
  ExternalLinkIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';

interface ShowroomMapProps {
  config: DealershipConfig;
}

export const ShowroomMap: React.FC<ShowroomMapProps> = ({ config }) => {
  const mapElRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapElRef.current || mapInstanceRef.current) return;

    // Francia 2025: verificada en OSM Nominatim. Monseñor Zaspe 3556: aproximada (a confirmar con el cliente).
    const map = L.map(mapElRef.current, {
      center: config.branches[0]?.coords ?? [-31.676, -60.763],
      zoom: 15,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    const markers = config.branches.map((branch, idx) => {
      const pin = L.divIcon({
        className: 'florio-map-pin',
        html: `<div style="width:42px;height:42px;border-radius:50%;background:#1f3c78;border:3px solid #c41a1e;display:grid;place-items:center;box-shadow:0 8px 20px rgba(7, 13, 26, 0.65);color:#ffffff;font-family:'Montserrat',sans-serif;font-style:normal;font-weight:800;font-size:16px;">${idx + 1}</div>`,
        iconSize: [42, 42],
        iconAnchor: [21, 21],
      });
      return L.marker(branch.coords, { icon: pin })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:'Montserrat',sans-serif;padding:2px 4px;">
            <strong style="font-size:14px;text-transform:uppercase;">${branch.name}</strong><br/>
            <span style="font-size:12px;color:#3d5fa3;">${branch.address}, ${config.city}</span><br/>
            <span style="font-size:12px;color:#1f7a35;font-weight:700;">WhatsApp: ${config.whatsappDisplayPrimary}</span>
          </div>`
        );
    });

    const fit = () => {
      map.invalidateSize();
      if (markers.length > 1) {
        map.fitBounds(L.latLngBounds(config.branches.map((b) => b.coords)), { padding: [70, 70], maxZoom: 16 });
      }
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(mapElRef.current);

    mapInstanceRef.current = map;

    return () => {
      observer.disconnect();
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [config.branches, config.city, config.whatsappDisplayPrimary]);

  const mapsUrl = (address: string) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, ${config.city}, Argentina`)}`;

  return (
    <section id="sucursal" className="location-section">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Nuestros locales en {config.city}</h2>
          <p className="section-meta">{config.experienceNote}</p>
        </div>

        <div className="location-grid">
          <div className="location-info">
            <div className="info-blocks">
              {config.branches.map((branch, idx) => (
                <div className="info-row" key={branch.id}>
                  <MapPinIcon size={22} />
                  <div>
                    <h3 style={{ fontSize: '1.45rem', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                      {idx + 1}. {branch.address}
                    </h3>
                    <p style={{ color: 'var(--color-ink-secondary)', margin: 0 }}>
                      {branch.name} · {config.city} ·{' '}
                      <a href={mapsUrl(branch.address)} target="_blank" rel="noopener noreferrer">
                        Cómo llegar
                      </a>
                    </p>
                  </div>
                </div>
              ))}

              <div className="info-row">
                <ClockIcon size={22} />
                <div>
                  <h3 style={{ fontSize: '1.35rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    Horarios de atención
                  </h3>
                  <p className="tabular" style={{ color: 'var(--color-ink-secondary)', margin: 0 }}>
                    {config.hoursSchedule}
                  </p>
                </div>
              </div>

              <div className="info-row">
                <CheckSealIcon size={22} />
                <div>
                  <h3 style={{ fontSize: '1.35rem', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
                    0 KM, Usados, Canje y Financiación
                  </h3>
                  <p style={{ color: 'var(--color-ink-secondary)', margin: 0 }}>
                    {config.servicesSummary}. Escribile por WhatsApp al vendedor que prefieras:
                  </p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.6rem' }}>
                {config.sellers.map((seller) => (
                  <a
                    key={seller.id}
                    href={buildWhatsAppGeneralUrl(
                      config,
                      `Hola ${seller.name.split(' ')[0]}! Quería coordinar una visita a uno de los locales de ${config.businessName}.`,
                      seller.phone
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-wa"
                    aria-label={`WhatsApp de ${seller.name}, ${seller.display}`}
                  >
                    <WhatsAppIcon size={18} />
                    {seller.name.split(' ')[0]} · {seller.display}
                  </a>
                ))}
                {config.landlinePhone && (
                  <a href={`tel:${config.landlinePhone}`} className="btn-secondary">
                    <PhoneIcon size={18} />
                    Fijo: {config.landlineDisplay}
                  </a>
                )}
              </div>

              <div className="social-links">
                <a
                  href={mapsUrl(config.branches[0]?.address ?? config.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MapPinIcon size={17} />
                  Cómo llegar
                  <ExternalLinkIcon size={15} />
                </a>
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <InstagramIcon size={17} />
                  {config.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          <div
            ref={mapElRef}
            className="map-container"
            role="region"
            aria-label={`Mapa de los locales de ${config.businessName} en ${config.city}`}
          />
        </div>
      </div>
    </section>
  );
};
