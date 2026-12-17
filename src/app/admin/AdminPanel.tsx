import { useState } from 'react';
import { DealershipConfig, Vehicle, VehicleStatus } from '../../types/vehicle';
import { formatVehiclePrice, formatYearKm, getStatusLabel } from '../../utils/whatsapp';
import { ArrowDownIcon, ArrowUpIcon, EditIcon, FlorioEmblem, PlusIcon, StarIcon, TrashIcon } from '../Icons';
import { thumbOf } from '../links';
import { AdminVehicleDialog } from './VehicleForm';

interface Props {
  vehicles: Vehicle[];
  config: DealershipConfig;
  onStatusChange: (id: string, status: VehicleStatus) => void;
  onSaveVehicle: (vehicle: Vehicle) => void;
  onDeleteVehicle: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onMoveFeatured: (id: string, direction: 'up' | 'down') => void;
  onUpdateWhatsApp: (phone: string) => void;
  onResetDemo: () => void;
  onBackToCatalog: () => void;
}

const STATUSES: VehicleStatus[] = ['disponible', 'reservado', 'vendido'];

/** Panel de gestión (#admin): estados en un toque, destacados, altas y el WhatsApp general. Sin clave en la demo. */
export function AdminPanel(p: Props) {
  const { vehicles, config } = p;
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Vehicle | null>(null);
  const [phone, setPhone] = useState(config.whatsappNumber);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const featured = vehicles
    .filter((v) => v.featuredRank !== null)
    .sort((a, b) => (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
  const count = (s: VehicleStatus) => vehicles.filter((v) => v.status === s).length;

  const open = (v: Vehicle | null) => {
    setEditing(v);
    setDialogOpen(true);
  };

  return (
    <div className="admin">
      <header className="admin-top">
        <p className="admin-brand">
          <FlorioEmblem size={36} />
          <span>
            <span className="wordmark">{config.businessName}</span>
            <span className="admin-sub">Panel de gestión</span>
          </span>
        </p>
        <div className="admin-top-actions">
          <button type="button" className="btn btn-line" onClick={p.onBackToCatalog}>
            Ver el sitio
          </button>
          <button type="button" className="btn btn-red" onClick={() => open(null)}>
            <PlusIcon size={18} />
            Cargar un auto
          </button>
        </div>
      </header>

      <p className="admin-summary">
        {vehicles.length} autos cargados: {count('disponible')} disponibles, {count('reservado')} reservados y{' '}
        {count('vendido')} vendidos.
      </p>

      <div className="admin-layout">
        <section aria-labelledby="inv-title" className="admin-box">
          <h1 id="inv-title" className="ts-title">
            Stock
          </h1>
          <ul className="admin-list">
            {vehicles.map((v) => {
              const cover = v.images[0] ?? '';
              const name = `${v.brand} ${v.model}`;
              return (
                <li key={v.id} className="admin-row">
                  <img src={thumbOf(cover) ?? cover} alt="" width={72} height={96} loading="lazy" />
                  <div className="admin-row-main">
                    <strong>{name}</strong>
                    <span>
                      {formatYearKm(v)} · {formatVehiclePrice(v)}
                    </span>
                    <div className="status-set" role="group" aria-label={`Estado de ${name}`}>
                      {STATUSES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`status-btn status-${s}`}
                          aria-pressed={v.status === s}
                          onClick={() => v.status !== s && p.onStatusChange(v.id, s)}
                        >
                          {getStatusLabel(s)}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="admin-row-tools">
                    <button
                      type="button"
                      className="icon-btn"
                      aria-pressed={v.featuredRank !== null}
                      aria-label={v.featuredRank !== null ? `Quitar ${name} de destacados` : `Destacar ${name}`}
                      title={v.featuredRank !== null ? 'Quitar de destacados' : 'Destacar'}
                      onClick={() => p.onToggleFeatured(v.id)}
                    >
                      <StarIcon filled={v.featuredRank !== null} />
                    </button>
                    <button type="button" className="icon-btn" aria-label={`Editar ${name}`} title="Editar" onClick={() => open(v)}>
                      <EditIcon />
                    </button>
                    {confirmDelete === v.id ? (
                      <span className="confirm">
                        <button
                          type="button"
                          className="btn btn-red btn-sm"
                          onClick={() => {
                            p.onDeleteVehicle(v.id);
                            setConfirmDelete(null);
                          }}
                        >
                          Borrar
                        </button>
                        <button type="button" className="btn btn-line btn-sm" onClick={() => setConfirmDelete(null)}>
                          No
                        </button>
                      </span>
                    ) : (
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Borrar ${name}`}
                        title="Borrar"
                        onClick={() => setConfirmDelete(v.id)}
                      >
                        <TrashIcon />
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <aside className="admin-side">
          <section aria-labelledby="feat-title" className="admin-box">
            <h2 id="feat-title">Destacados</h2>
            <p className="admin-help">El primero es el que aparece grande en el sitio, debajo de la portada.</p>
            {featured.length === 0 ? (
              <p className="admin-help">No hay destacados. Tocá la estrella de un auto para sumarlo.</p>
            ) : (
              <ol className="feat-list">
                {featured.map((v, i) => (
                  <li key={v.id}>
                    <span>
                      {v.brand} {v.model}
                    </span>
                    <span className="feat-tools">
                      <button
                        type="button"
                        className="icon-btn"
                        disabled={i === 0}
                        aria-label={`Subir ${v.brand} ${v.model}`}
                        onClick={() => p.onMoveFeatured(v.id, 'up')}
                      >
                        <ArrowUpIcon />
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        disabled={i === featured.length - 1}
                        aria-label={`Bajar ${v.brand} ${v.model}`}
                        onClick={() => p.onMoveFeatured(v.id, 'down')}
                      >
                        <ArrowDownIcon />
                      </button>
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section aria-labelledby="wa-title" className="admin-box">
            <h2 id="wa-title">WhatsApp de las consultas generales</h2>
            <form
              className="wa-form"
              onSubmit={(e) => {
                e.preventDefault();
                p.onUpdateWhatsApp(phone.trim());
              }}
            >
              <label htmlFor="wa-phone">Número con 549 y característica, sin espacios</label>
              <div>
                <input
                  id="wa-phone"
                  inputMode="numeric"
                  autoComplete="off"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <button type="submit" className="btn btn-line">
                  Guardar
                </button>
              </div>
            </form>
            <p className="admin-help">Cada auto se consulta con el vendedor que elija el comprador.</p>
          </section>

          <section aria-labelledby="demo-title" className="admin-box">
            <h2 id="demo-title">Datos de la demo</h2>
            <p className="admin-help">Los cambios se guardan en este navegador. Podés volver al stock original.</p>
            {confirmReset ? (
              <span className="confirm">
                <button
                  type="button"
                  className="btn btn-red btn-sm"
                  onClick={() => {
                    p.onResetDemo();
                    setConfirmReset(false);
                  }}
                >
                  Sí, restaurar
                </button>
                <button type="button" className="btn btn-line btn-sm" onClick={() => setConfirmReset(false)}>
                  Cancelar
                </button>
              </span>
            ) : (
              <button type="button" className="btn btn-line" onClick={() => setConfirmReset(true)}>
                Restaurar el stock original
              </button>
            )}
          </section>
        </aside>
      </div>

      <AdminVehicleDialog
        open={dialogOpen}
        editingVehicle={editing}
        nextFeaturedRank={featured.length + 1}
        onSave={(v) => {
          p.onSaveVehicle(v);
          setDialogOpen(false);
        }}
        onClose={() => setDialogOpen(false)}
      />
    </div>
  );
}
