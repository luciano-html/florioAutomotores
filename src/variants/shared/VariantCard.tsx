import { DealershipConfig, Vehicle } from '../../types/vehicle';
import { WhatsAppIcon } from '../../components/Icons';
import { formatVehiclePrice, formatYear, formatYearKm, getStatusLabel, isZeroKm } from '../../utils/whatsapp';

interface Props {
  vehicle: Vehicle;
  config: DealershipConfig;
  index: number;
  onSelect: (v: Vehicle) => void;
  /** Abre la ficha en la elección de vendedor */
  onContact: (v: Vehicle) => void;
}

export function VariantCard({ vehicle, config, index, onSelect, onContact }: Props) {
  const isSold = vehicle.status === 'vendido';
  const zeroKm = isZeroKm(vehicle);
  const cover = vehicle.images[0] || '';
  const km = zeroKm ? '0' : vehicle.km.toLocaleString('es-AR');
  // Miniatura de 540 px de la misma foto (scripts/miniaturas-tarjetas.js); si no existe, se usa la original.
  const thumb = /^\.\/vehicles\/[^/]+-1\.jpg$/.test(cover) ? cover.replace('./vehicles/', './vehicles/thumbs/') : null;

  return (
    <article className="vx-card" data-status={vehicle.status} data-condition={vehicle.condition}>
      <button
        type="button"
        className="vx-card-media"
        onClick={() => onSelect(vehicle)}
        aria-label={`Ver ${vehicle.images.length} fotos y ficha de ${vehicle.brand} ${vehicle.model} ${formatYear(vehicle)}`}
      >
        <img
          src={thumb ?? cover}
          {...(thumb ? { srcSet: `${thumb} 540w, ${cover} 1080w`, sizes: '(max-width: 720px) 92vw, (max-width: 1024px) 46vw, 400px' } : {})}
          alt={`${vehicle.brand} ${vehicle.model} (${formatYear(vehicle)})`}
          width={720}
          height={900}
          loading="lazy"
          draggable={false}
        />
        {zeroKm && vehicle.status === 'disponible' && (
          <span className="vx-badge" data-status="0km">
            0 KM
          </span>
        )}
        {vehicle.status !== 'disponible' && (
          <span className="vx-badge" data-status={vehicle.status}>
            {getStatusLabel(vehicle.status)}
          </span>
        )}
        <span className="vx-card-index tabular" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </button>

      <div className="vx-card-body">
        <p className="vx-card-cat">{vehicle.category}</p>
        <h3 className="vx-card-title">
          {vehicle.brand} {vehicle.model}
        </h3>
        <p className="vx-card-version">{vehicle.version}</p>

        <p className="vx-card-line tabular">
          {formatYearKm(vehicle)}
        </p>

        <dl className="vx-specs tabular">
          <div>
            <dt>Año</dt>
            <dd>{formatYear(vehicle)}</dd>
          </div>
          <div>
            <dt>Km</dt>
            <dd>{km}</dd>
          </div>
          <div>
            <dt>Caja</dt>
            <dd>{vehicle.transmission}</dd>
          </div>
          <div>
            <dt>Combustible</dt>
            <dd>{vehicle.fuel}</dd>
          </div>
          <div>
            <dt>Sede</dt>
            <dd>{vehicle.location ?? config.address}</dd>
          </div>
        </dl>

        <p className="vx-card-price tabular">{formatVehiclePrice(vehicle)}</p>

        <div className="vx-card-actions">
          <button type="button" className="vx-btn vx-btn-ghost" onClick={() => onSelect(vehicle)}>
            Ver ficha
          </button>
          {isSold ? (
            <span className="vx-btn vx-btn-off" aria-disabled="true">
              Vendido
            </span>
          ) : (
            <button
              type="button"
              className="vx-btn vx-btn-wa"
              onClick={() => onContact(vehicle)}
              aria-label={`Consultar por WhatsApp por ${vehicle.brand} ${vehicle.model}: elegí con qué vendedor de ${config.businessName} hablar`}
            >
              <WhatsAppIcon size={17} />
              Consultar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
