import { buildWhatsAppGeneralUrl, buildWhatsAppVehicleUrl, formatYearKm } from '../utils/whatsapp';
import { AdminPanel } from './admin/AdminPanel';
import { BranchMap } from './BranchMap';
import { Catalog } from './Catalog';
import { FlorioEmblem, InstagramIcon, WhatsAppIcon } from './Icons';
import { mapsUrl, waGeneral } from './links';
import { useCatalog } from './useCatalog';
import { VehicleSheet } from './VehicleSheet';

export function App() {
  const app = useCatalog();
  const { config, vehicles, featured } = app;

  if (app.isAdminView) {
    return (
      <>
        <AdminPanel
          vehicles={vehicles}
          config={config}
          {...app.admin}
          onBackToCatalog={() => app.toggleView(false)}
        />
        <Toast message={app.toastMessage} />
      </>
    );
  }

  const inStock = vehicles.filter((v) => v.status !== 'vendido').length;
  const lead = featured[0] ?? vehicles.find((v) => v.status === 'disponible') ?? vehicles[0];
  const [francia] = config.branches;
  const storefront = vehicles.find((v) => v.id === 'bmw-125i-sportive-2009')?.images[3];

  return (
    <>
      <a className="skip" href="#stock">
        Saltar al stock
      </a>

      <header className="ts-playbill opening">
        <p className="context">
          <FlorioEmblem size={44} className="emblem" />
          <span className="wordmark">{config.businessName}</span>
        </p>
        <h1 className="title">0 KM y usados en Santa Fe</h1>
        <div className="work">
          <span>{config.branches.map((b) => b.address).join(' y ')}</span>
          <span>Financiación</span>
          <span>Tomamos tu usado</span>
        </div>
        <div className="action">
          <a className="ts-button" href="#stock">
            Ver los {inStock} autos
          </a>
          <a className="quiet-link" href={waGeneral(config, 'Quería hacer una consulta.')} target="_blank" rel="noopener">
            o escribinos por WhatsApp
          </a>
        </div>
        <nav className="menu" data-ts-menu aria-label="Secciones">
          <a href="#stock">Stock</a>
          <a href="#pago">Financiación y canje</a>
          <a href="#locales">Locales</a>
          <a href="#vendedores" data-ts-keep>
            Vendedores
          </a>
        </nav>
      </header>

      <main className="ts-flow">
        {storefront && francia && (
          <section className="piece-2 arrival" aria-labelledby="arrival-title">
            <h2 className="heading" id="arrival-title">
              Pasá a verlos por el local
            </h2>
            <figure className="work">
              <img src={storefront} alt="BMW 125i negro estacionado frente al local de Florio Automotores" width={1086} height={1433} />
              <figcaption>
                {francia.name}, {francia.address}
              </figcaption>
            </figure>
          </section>
        )}

        {lead && (
          <section className="piece-3 lead" aria-labelledby="lead-title">
            <div className="heading">
              <h2 className="ts-title" id="lead-title">
                {lead.brand} {lead.model}
              </h2>
              <p className="lead-kind">
                {formatYearKm(lead)} · {lead.category} · {lead.transmission} · {lead.color}
              </p>
              <p className="lead-copy">{lead.description}</p>
              <div className="lead-actions">
                <button type="button" className="btn btn-red" onClick={() => app.setSelectedVehicle(lead)}>
                  Ver fotos y datos
                </button>
                <a className="btn btn-green" href={buildWhatsAppVehicleUrl(lead, config)} target="_blank" rel="noopener">
                  <WhatsAppIcon size={18} />
                  Consultar por este auto
                </a>
              </div>
            </div>
            <img
              className="work"
              src={lead.images[0]}
              alt={`${lead.brand} ${lead.model}, ${lead.color}`}
              width={1212}
              height={1600}
            />
            {lead.images[4] && <img className="other" src={lead.images[4]} alt="Interior de la misma unidad" loading="lazy" />}
          </section>
        )}

        <Catalog app={app} />

        <section className="piece-5 price" aria-labelledby="price-title">
          <h2 className="heading" id="price-title">
            ¿Cuánto sale?
          </h2>
          <p className="context">
            Si un auto dice «Consultar», el vendedor te pasa el precio por WhatsApp, junto con las formas de pago para esa unidad.
          </p>
        </section>

        <section className="piece-6 pay" id="pago" aria-labelledby="pay-title">
          <h2 className="heading" id="pay-title">
            Financiación, canje y consignación
          </h2>
          <ul className="records">
            <li>
              <h3>Financiación</h3>
              <p>Preguntá por las cuotas de la unidad que te interesa.</p>
              <a href={waGeneral(config, 'Quería consultar por la financiación.')} target="_blank" rel="noopener">
                Consultar financiación
              </a>
            </li>
            <li>
              <h3>Tomamos tu usado</h3>
              <p>Dejalo como parte de pago. Mandá marca, modelo, año y kilómetros para cotizarlo.</p>
              <a href={waGeneral(config, 'Quería cotizar mi usado para dejarlo como parte de pago.')} target="_blank" rel="noopener">
                Cotizar mi usado
              </a>
            </li>
            <li>
              <h3>Consignación</h3>
              <p>Si querés vender tu auto, lo dejás en el local y lo vendemos por vos.</p>
              <a href={waGeneral(config, 'Quería consultar cómo funciona la consignación para vender mi auto.')} target="_blank" rel="noopener">
                Preguntar por consignación
              </a>
            </li>
          </ul>
        </section>

        <section className="piece-7 branches" id="locales" aria-labelledby="branches-title">
          <div className="other">
            <h2 className="ts-title" id="branches-title">
              Dos locales en {config.city}
            </h2>
            <ol className="branch-list">
              {config.branches.map((b, i) => (
                <li key={b.id}>
                  <span className="pin" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <strong>{b.address}</strong>
                    <span>{b.name}</span>
                    <a href={mapsUrl(b.address, config.city)} target="_blank" rel="noopener">
                      Cómo llegar
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="work">
            <BranchMap config={config} />
          </div>
          <p className="context">
            Los horarios están por confirmar. Antes de ir, escribinos y te decimos en qué local está el auto que querés ver.
          </p>
        </section>

        <section className="piece-8 sellers" id="vendedores" aria-labelledby="sellers-title">
          <h2 className="heading" id="sellers-title">
            Hablá directo con un vendedor
          </h2>
          <ul className="records">
            {config.sellers.map((s) => (
              <li key={s.id}>
                <span className="seller-name">{s.name}</span>
                <a
                  className="btn btn-green"
                  href={buildWhatsAppGeneralUrl(config, `Hola ${s.name.split(' ')[0]}! Quería hacer una consulta.`, s.phone)}
                  target="_blank"
                  rel="noopener"
                >
                  <WhatsAppIcon size={18} />
                  {s.display}
                </a>
              </li>
            ))}
          </ul>
          <div className="action">
            <a href={config.instagramUrl} target="_blank" rel="noopener" className="insta">
              <InstagramIcon size={20} />
              Los ingresos nuevos también están en {config.instagramHandle}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p className="foot-brand">
          <FlorioEmblem size={32} />
          <span className="wordmark">{config.businessName}</span>
        </p>
        <p>{config.servicesSummary}</p>
        <p>
          {config.branches.map((b) => b.address).join(' · ')} · {config.city}
        </p>
        <p className="foot-small">
          Demo del catálogo web. <button type="button" onClick={() => app.toggleView(true)}>
            Panel de gestión
          </button>
        </p>
      </footer>

      <VehicleSheet vehicle={app.selectedVehicle} config={config} onClose={() => app.setSelectedVehicle(null)} />
      <Toast message={app.toastMessage} />
    </>
  );
}

function Toast({ message }: { message: string }) {
  return (
    <div role="status" aria-live="polite" className={message ? 'toast is-on' : 'toast'}>
      {message}
    </div>
  );
}
