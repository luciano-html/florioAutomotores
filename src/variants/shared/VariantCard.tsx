import { DealershipConfig, Vehicle } from '../../types/vehicle';
import { WhatsAppIcon } from '../../components/Icons';
import { buildWhatsAppVehicleUrl, formatVehiclePrice, getStatusLabel } from '../../utils/whatsapp';

interface Props {
  vehicle: Vehicle;
  config: DealershipConfig;
  index: number;
  onSelect: (v: Vehicle) => void;
}

export function VariantCard({ vehicle, config, index, onSelect }: Props) {
  const isSold = vehicle.status === 'vendido';
  const cover = vehicle.images[0] || './vehicles/corolla-cross-2025-1.jpg';
  const km = vehicle.km.toLocaleString('es-AR');
  // Miniatura de 540 px de la misma foto (scripts/miniaturas-tarjetas.js); si no existe, se usa la original.
  const thumb = /^\.\/vehicles\/[^/]+-1\.jpg$/.test(cover) ? cover.replace('./vehicles/', './vehicles/thumbs/') : null;

  return (
    <article className="vx-card" data-status={vehicle.status}>
      <button
        type="button"
        className="vx-card-media"
        onClick={() => onSelect(vehicle)}
        aria-label={`Ver ${vehicle.images.length} fotos y ficha de ${vehicle.brand} ${vehicle.model} ${vehicle.year}`}
      >
        <img
          src={thumb ?? cover}
          {...(thumb ? { srcSet: `${thumb} 540w, ${cover} 1080w`, sizes: '(max-width: 720px) 92vw, (max-width: 1024px) 46vw, 400px' } : {})}
          alt={`${vehicle.brand} ${vehicle.model} (${vehicle.year})`}
          width={720}
          height={900}
          loading="lazy"
          draggable={false}
        />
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
          {vehicle.year} · {km} km
        </p>

        <dl className="vx-specs tabular">
          <div>
            <dt>Año</dt>
            <dd>{vehicle.year}</dd>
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
            <a
              className="vx-btn vx-btn-wa"
              href={buildWhatsAppVehicleUrl(vehicle, config)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={17} />
              Consultar
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
