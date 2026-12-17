import { CatalogFilters, Vehicle, VehicleCategory } from '../types/vehicle';
import { formatVehiclePrice, formatYearKm, getStatusLabel } from '../utils/whatsapp';
import { thumbOf } from './links';
import { useCatalog } from './useCatalog';

type App = ReturnType<typeof useCatalog>;

const CONDITIONS: { value: CatalogFilters['condition']; label: string }[] = [
  { value: 'Todos', label: 'Todos' },
  { value: '0km', label: '0 KM' },
  { value: 'usado', label: 'Usados' },
];

const CATEGORIES: CatalogFilters['category'][] = ['Todas', 'Auto', 'SUV', 'Pick-up', 'Utilitario'];
const KM_STEPS = [50000, 100000, 150000, 200000];

export function Catalog({ app }: { app: App }) {
  const { filters, setFilters, filteredVehicles, vehicles, availableBrands } = app;
  const set = (patch: Partial<CatalogFilters>) => setFilters({ ...filters, ...patch });

  const presentCategories = CATEGORIES.filter(
    (c) => c === 'Todas' || vehicles.some((v) => v.category === (c as VehicleCategory))
  );
  const years = Array.from(new Set(vehicles.filter((v) => v.condition === 'usado').map((v) => v.year))).sort((a, b) => a - b);
  const n = filteredVehicles.length;

  return (
    <section className="piece-4 stock" id="stock" aria-labelledby="stock-title">
      <div className="stock-head">
        <h2 className="ts-title" id="stock-title">
          El stock de hoy
        </h2>
        <p className="count" aria-live="polite">
          {n === 1 ? '1 auto' : `${n} autos`}
          {app.hasActiveFilters ? ' con estos filtros' : ''}
        </p>
      </div>

      <form className="filters" role="search" aria-label="Filtrar el stock" onSubmit={(e) => e.preventDefault()}>
        <label className="field search">
          <span>Buscar</span>
          <input
            type="search"
            value={filters.query}
            placeholder="Marca, modelo o año"
            onChange={(e) => set({ query: e.target.value })}
          />
        </label>

        <fieldset className="segmented">
          <legend>Estado</legend>
          {CONDITIONS.map((c) => (
            <button
              key={c.value}
              type="button"
              aria-pressed={filters.condition === c.value}
              onClick={() => set({ condition: c.value })}
            >
              {c.label}
            </button>
          ))}
        </fieldset>

        <fieldset className="segmented">
          <legend>Tipo</legend>
          {presentCategories.map((c) => (
            <button key={c} type="button" aria-pressed={filters.category === c} onClick={() => set({ category: c })}>
              {c === 'Todas' ? 'Todos' : c}
            </button>
          ))}
        </fieldset>

        <label className="field">
          <span>Marca</span>
          <select value={filters.brand} onChange={(e) => set({ brand: e.target.value })}>
            <option value="Todas">Todas</option>
            {availableBrands.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Año desde</span>
          <select value={filters.minYear} onChange={(e) => set({ minYear: Number(e.target.value) })}>
            <option value={0}>Cualquiera</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Hasta</span>
          <select value={filters.maxKm} onChange={(e) => set({ maxKm: Number(e.target.value) })}>
            <option value={250000}>Cualquier km</option>
            {KM_STEPS.map((k) => (
              <option key={k} value={k}>
                {k.toLocaleString('es-AR')} km
              </option>
            ))}
          </select>
        </label>

        {app.hasActiveFilters && (
          <button type="button" className="clear" onClick={app.resetFilters}>
            Borrar filtros
          </button>
        )}
      </form>

      {n === 0 ? (
        <div className="empty">
          <p>No hay autos con esos filtros.</p>
          <button type="button" className="btn btn-red" onClick={app.resetFilters}>
            Ver todo el stock
          </button>
        </div>
      ) : (
        <ul className="records grid">
          {filteredVehicles.map((v, i) => (
            <li key={v.id}>
              <VehicleCard vehicle={v} eager={i < 3} onOpen={() => app.setSelectedVehicle(v)} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function VehicleCard({ vehicle: v, eager, onOpen }: { vehicle: Vehicle; eager: boolean; onOpen: () => void }) {
  const cover = v.images[0] ?? '';
  const thumb = thumbOf(cover);
  const unavailable = v.status !== 'disponible';

  return (
    <button type="button" className={`card${v.status === 'vendido' ? ' is-sold' : ''}`} onClick={onOpen}>
      <span className="card-photo">
        <img
          src={thumb ?? cover}
          {...(thumb ? { srcSet: `${thumb} 540w, ${cover} 1080w`, sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 30vw' } : {})}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          width={540}
          height={720}
        />
        {unavailable && <span className={`state state-${v.status}`}>{getStatusLabel(v.status)}</span>}
      </span>
      <span className="card-name">
        {v.brand} {v.model}
      </span>
      <span className="card-facts">
        {formatYearKm(v)} · {v.category} · {v.transmission}
      </span>
      <span className="card-price">{formatVehiclePrice(v)}</span>
    </button>
  );
}
