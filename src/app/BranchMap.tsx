import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { DealershipConfig } from '../types/vehicle';

/** Mapa de los locales. Francia 2025 está verificada en OSM; Monseñor Zaspe 3556 es aproximada (a confirmar). */
export function BranchMap({ config }: { config: DealershipConfig }) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!el.current) return;
    const map = L.map(el.current, {
      center: config.branches[0]?.coords ?? [-31.65, -60.72],
      zoom: 15,
      scrollWheelZoom: false,
    });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    config.branches.forEach((b, i) => {
      const icon = L.divIcon({
        className: 'map-pin',
        html: `<span>${i + 1}</span>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });
      L.marker(b.coords, { icon, title: `${b.name}, ${b.address}` })
        .addTo(map)
        .bindPopup(`<strong>${b.name}</strong><br>${b.address}, ${config.city}`);
    });

    const fit = () => {
      map.invalidateSize();
      if (config.branches.length > 1) {
        map.fitBounds(L.latLngBounds(config.branches.map((b) => b.coords)), { padding: [48, 48], maxZoom: 16 });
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
