import { useCallback, useEffect, useMemo, useState } from 'react';
import { CatalogFilters, DealershipConfig, Vehicle, VehicleStatus } from '../../types/vehicle';
import { loadConfig, loadVehicles, resetDemoData, saveConfig, saveVehicles } from '../../utils/storage';
import { getStatusLabel } from '../../utils/whatsapp';
import { getHeroFraming } from './heroFraming';

export const INITIAL_FILTERS: CatalogFilters = {
  query: '',
  category: 'Todas',
  condition: 'Todos',
  brand: 'Todas',
  minYear: 0,
  maxKm: 250000,
  hideSold: false,
};

const HERO_MS = 6000;

function normalizeFeaturedRanks(list: Vehicle[]): Vehicle[] {
  const featured = list
    .filter((v) => v.featuredRank !== null)
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
  const rankMap = new Map<string, number>();
  featured.forEach((v, idx) => rankMap.set(v.id, idx + 1));
  return list.map((v) => ({ ...v, featuredRank: rankMap.get(v.id) ?? null }));
}

/** Carrusel de destacados: autoavance de 6 s con barra de progreso por marcador (lógica de App.tsx). */
export function useHeroCarousel(slides: Vehicle[], externallyPaused: boolean) {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [cycleKey, setCycleKey] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const count = slides.length;
  const safeIndex = count > 0 ? ((index % count) + count) % count : 0;
  const paused = externallyPaused || hoverPaused || userPaused || count <= 1;

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      const wrapped = ((next % count) + count) % count;
      setPrevIndex(safeIndex);
      setIndex(wrapped);
      setCycleKey((k) => k + 1);
    },
    [count, safeIndex]
  );

  // Con prefers-reduced-motion la barra no anima, así que avanza un timer.
  useEffect(() => {
    if (paused || typeof window === 'undefined') return;
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => goTo(safeIndex + 1), HERO_MS);
    return () => window.clearTimeout(t);
  }, [paused, safeIndex, cycleKey, goTo]);

  // Precarga la foto del slide siguiente para que la transición no parpadee.
  useEffect(() => {
    if (count <= 1) return;
    const next = slides[(safeIndex + 1) % count];
    if (!next) return;
    const img = new Image();
    img.src = getHeroFraming(next).src;
  }, [slides, safeIndex, count]);

  return {
    index: safeIndex,
    prevIndex: prevIndex !== null && prevIndex !== safeIndex ? prevIndex : null,
    cycleKey,
    paused,
    userPaused,
    setUserPaused,
    setHoverPaused,
    goTo,
  };
}

/** Estado de toda la vidriera (datos, filtros, admin, ficha, hero). Cada variante solo cambia la piel. */
export function useVariantApp() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => loadVehicles());
  const [config, setConfig] = useState<DealershipConfig>(() => loadConfig());
  const [isAdminView, setIsAdminView] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.hash === '#admin'
  );
  const [filters, setFilters] = useState<CatalogFilters>(INITIAL_FILTERS);
  const [onlySold, setOnlySold] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [navPaused, setNavPaused] = useState(false);

  useEffect(() => saveVehicles(vehicles), [vehicles]);
  useEffect(() => saveConfig(config), [config]);

  useEffect(() => {
    const sync = () => setIsAdminView(window.location.hash === '#admin');
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage((prev) => (prev === msg ? '' : prev)), 2800);
  };

  const toggleView = (admin: boolean) => {
    setIsAdminView(admin);
    if (admin) window.history.replaceState(null, '', '#admin');
    else if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname);
    }
    window.scrollTo({ top: 0 });
  };

  const availableBrands = useMemo(
    () => Array.from(new Set(vehicles.map((v) => v.brand))).sort((a, b) => a.localeCompare(b, 'es')),
    [vehicles]
  );

  const heroSlides = useMemo(() => {
    const featured = vehicles
      .filter((v) => v.featuredRank !== null && v.status !== 'vendido')
      .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
    if (featured.length > 0) return featured;
    const fallback = vehicles.find((v) => v.status === 'disponible') ?? vehicles[0];
    return fallback ? [fallback] : [];
  }, [vehicles]);

  const hero = useHeroCarousel(heroSlides, isAdminView || Boolean(selectedVehicle) || navPaused);

  const filteredVehicles = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    const weight = (s: VehicleStatus) => (s === 'disponible' ? 0 : s === 'reservado' ? 1 : 2);
    return vehicles
      .filter((v) => {
        if (onlySold && v.status !== 'vendido') return false;
        if (filters.hideSold && v.status === 'vendido') return false;
        if (filters.category !== 'Todas' && v.category !== filters.category) return false;
        if (filters.condition !== 'Todos' && v.condition !== filters.condition) return false;
        if (filters.brand !== 'Todas' && v.brand !== filters.brand) return false;
        if (filters.minYear > 0 && v.year < filters.minYear) return false;
        if (filters.maxKm < 250000 && v.km > filters.maxKm) return false;
        if (q) {
          const hay = `${v.brand} ${v.model} ${v.version} ${v.condition === '0km' ? '0 km 0km' : v.year} ${v.category}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => weight(a.status) - weight(b.status) || b.year - a.year || a.km - b.km);
  }, [vehicles, filters, onlySold]);

  const hasActiveFilters =
    onlySold ||
    filters.query.trim() !== '' ||
    filters.category !== 'Todas' ||
    filters.condition !== 'Todos' ||
    filters.brand !== 'Todas' ||
    filters.minYear > 0 ||
    filters.maxKm < 250000 ||
    filters.hideSold;

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setOnlySold(false);
  };

  // Admin
  const admin = {
    onStatusChange: (id: string, status: VehicleStatus) => {
      setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
      showToast(`Estado actualizado a "${getStatusLabel(status)}"`);
    },
    onSaveVehicle: (saved: Vehicle) => {
      setVehicles((prev) => {
        const exists = prev.some((v) => v.id === saved.id);
        const next = exists ? prev.map((v) => (v.id === saved.id ? saved : v)) : [saved, ...prev];
        return normalizeFeaturedRanks(next);
      });
      showToast('Vehículo guardado en el catálogo');
    },
    onDeleteVehicle: (id: string) => {
      setVehicles((prev) => normalizeFeaturedRanks(prev.filter((v) => v.id !== id)));
      showToast('Unidad eliminada del stock');
    },
    onToggleFeatured: (id: string) => {
      setVehicles((prev) => {
        const maxRank = prev.reduce((acc, v) => Math.max(acc, v.featuredRank ?? 0), 0);
        return normalizeFeaturedRanks(
          prev.map((v) =>
            v.id === id ? { ...v, featuredRank: v.featuredRank !== null ? null : maxRank + 1 } : v
          )
        );
      });
      showToast('Portada de Destacados actualizada');
    },
    onMoveFeatured: (id: string, direction: 'up' | 'down') => {
      setVehicles((prev) => {
        const featured = prev
          .filter((v) => v.featuredRank !== null)
          .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
        const idx = featured.findIndex((v) => v.id === id);
        if (idx === -1) return prev;
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (swapIdx < 0 || swapIdx >= featured.length) return prev;
        const copy = [...featured];
        const [moved] = copy.splice(idx, 1);
        copy.splice(swapIdx, 0, moved);
        const rankMap = new Map<string, number>();
        copy.forEach((v, i) => rankMap.set(v.id, i + 1));
        return prev.map((v) => ({ ...v, featuredRank: rankMap.get(v.id) ?? null }));
      });
    },
    onUpdateWhatsApp: (phone: string) => {
      setConfig((prev) => ({ ...prev, whatsappNumber: phone }));
      showToast('Número de WhatsApp actualizado');
    },
    onResetDemo: () => {
      const fresh = resetDemoData();
      setVehicles(fresh.vehicles);
      setConfig(fresh.config);
      resetFilters();
      showToast('Inventario original restaurado');
    },
  };

  return {
    vehicles,
    config,
    isAdminView,
    toggleView,
    filters,
    setFilters,
    onlySold,
    setOnlySold,
    resetFilters,
    hasActiveFilters,
    filteredVehicles,
    availableBrands,
    heroSlides,
    hero,
    selectedVehicle,
    setSelectedVehicle,
    toastMessage,
    setNavPaused,
    admin,
  };
}
