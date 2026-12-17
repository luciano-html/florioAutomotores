import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { DealershipConfig } from '../types/vehicle';

/**
 * Mapa de los locales con pines numerados y rótulos fijos.
 * Francia 2025: verificada en OSM. Monseñor Zazpe 3556: interpolada entre los números 3502 y 3598 de OSM.
 */
export function BranchMap({ config }: { config: DealershipConfig }) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!el.current) return;
    const map = L.map(el.current, {
      center: config.branches[0]?.coords ?? [-31.652, -60.719],
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
    });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    config.branches.forEach((b, i) => {
      const icon = L.divIcon({ className: 'map-pin', html: `<span>${i + 1}</span>`, iconSize: [38, 38], iconAnchor: [19, 19] });
      L.marker(b.coords, { icon, title: `${b.name}, ${b.address}`, keyboard: true })
        .addTo(map)
        .bindTooltip(`${i + 1} · ${b.address.toUpperCase()}`, { permanent: true, direction: 'right', offset: [20, 0], className: 'map-rotulo' });
    });

    const fit = () => {
      map.invalidateSize();
      if (config.branches.length > 1) {
        map.fitBounds(L.latLngBounds(config.branches.map((b) => b.coords)), { paddingTopLeft: [60, 80], paddingBottomRight: [240, 80], maxZoom: 16 });
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el.current);
    return () => {
      ro.disconnect();
      map.remove();
    };
  }, [config]);

  return <div ref={el} className="map" role="region" aria-label={`Mapa de los locales en ${config.city}`} />;
}
