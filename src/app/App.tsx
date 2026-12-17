import { buildWhatsAppGeneralUrl } from '../utils/whatsapp';
import { AdminPanel } from './admin/AdminPanel';
import { BranchMap } from './BranchMap';
import { Catalog } from './Catalog';
import { HeroCarousel } from './HeroCarousel';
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
        <AdminPanel vehicles={vehicles} config={config} {...app.admin} onBackToCatalog={() => app.toggleView(false)} />
        <Toast message={app.toastMessage} />
      </>
    );
  }

  const inStock = vehicles.filter((v) => v.status !== 'vendido').length;
  const slides = featured.length ? featured.slice(0, 4) : vehicles.filter((v) => v.status === 'disponible').slice(0, 1);
  const posts = vehicles.filter((v) => v.instagramPostUrl && v.images[1]).slice(0, 6);

  const pay = [
    { h: 'Financiación', p: 'Preguntá por las cuotas de la unidad que te interesa.', cta: 'Consultar financiación', msg: 'Quería consultar por la financiación.' },
    { h: 'Tomamos tu usado', p: 'Lo cotizamos y lo dejás como parte de pago. Mandá marca, modelo, año y kilómetros.', cta: 'Cotizar mi usado', msg: 'Quería cotizar mi usado para dejarlo como parte de pago.' },
    { h: 'Consignaciones', p: 'Dejás tu auto con nosotros y lo vendemos por vos.', cta: 'Preguntar', msg: 'Quería consultar cómo funciona la consignación para vender mi auto.' },
  ];

  return (
    <>
      <a className="skip" href="#stock">
        Saltar al stock
      </a>
      <span id="top" />

      <HeroCarousel slides={slides} config={config} inStock={inStock} paused={Boolean(app.selectedVehicle)} onOpen={app.setSelectedVehicle} />

      <main>
        <Catalog app={app} />

        <section className="pay" id="pago" aria-labelledby="price-title">
          <div className="pay-lead">
            <h2 id="price-title">¿Cuánto sale?</h2>
            <p>Si un auto dice «Consultar», el vendedor te pasa el precio por WhatsApp, junto con las formas de pago para esa unidad.</p>
          </div>
          <ul className="pay-list">
            {pay.map((r) => (
              <li key={r.h}>
                <div>
                  <h3>{r.h}</h3>
                  <p>{r.p}</p>
                </div>
                <a className="btn btn-green" href={waGeneral(config, r.msg)} target="_blank" rel="noopener">
                  {r.cta}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="steps" aria-labelledby="steps-title">
          <h2 id="steps-title">Cómo se consulta un auto</h2>
          <ol>
            <li>
              <h3>Elegís el auto</h3>
              <p>Abrís la ficha y mirás las fotos reales, el año, los kilómetros y en qué local está.</p>
            </li>
            <li>
              <h3>Elegís con quién hablar</h3>
              <p>{config.sellers.map((s) => s.name.split(' ')[0]).join(', ').replace(/, ([^,]*)$/, ' o $1')}: cada uno atiende su WhatsApp.</p>
            </li>
            <li>
              <h3>Te llega el mensaje armado</h3>
              <p>El WhatsApp sale con el auto, el año, los kilómetros y el local ya escritos.</p>
            </li>
          </ol>
        </section>

        {posts.length > 0 && (
          <section className="insta" aria-labelledby="insta-title">
            <div className="insta-head">
              <h2 id="insta-title">Cada auto del stock tiene su publicación en {config.instagramHandle}</h2>
              <a className="btn btn-dark" href={config.instagramUrl} target="_blank" rel="noopener">
                <InstagramIcon size={18} />
                Ver Instagram
              </a>
            </div>
            <ul className="insta-grid">
              {posts.map((v) => (
                <li key={v.id}>
                  <a href={v.instagramPostUrl} target="_blank" rel="noopener" aria-label={`Publicación de ${v.brand} ${v.model} en Instagram`}>
                    <img src={v.images[1]} alt="" loading="lazy" width={540} height={720} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <footer className="site-footer" id="locales">
        <div className="foot-main">
          <div className="foot-map">
            <BranchMap config={config} />
          </div>
          <div className="foot-data">
            <div className="foot-intro">
              <h2>Dónde estamos</h2>
              <p>Dos locales en {config.city} capital, con 0 KM y usados.</p>
            </div>
            <ul className="foot-branches">
              {config.branches.map((b, i) => (
                <li key={b.id}>
                  <span className="pin" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <strong>{b.address}</strong>
                    <span>
                      {b.name} · {config.city}
                    </span>
                  </div>
                  <a href={mapsUrl(b.address, config.city)} target="_blank" rel="noopener">
                    Cómo llegar <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="foot-facts">
              <div>
                <h3>Horarios</h3>
                <p>A confirmar. Escribinos antes de ir y te decimos en qué local está el auto.</p>
              </div>
              <div>
                <h3>Qué hacemos</h3>
                <p>{config.servicesSummary}</p>
              </div>
            </div>
            <div className="foot-sellers" id="vendedores">
              <h3>Hablá con un vendedor</h3>
              <ul>
                {config.sellers.map((s) => (
                  <li key={s.id}>
                    <div>
                      <strong>{s.name}</strong>
                      <span>{s.display}</span>
                    </div>
                    <a
                      className="btn btn-green"
                      href={buildWhatsAppGeneralUrl(config, `Hola ${s.name.split(' ')[0]}! Quería hacer una consulta.`, s.phone)}
                      target="_blank"
                      rel="noopener"
                      aria-label={`Escribirle a ${s.name} por WhatsApp`}
                    >
                      <WhatsAppIcon size={18} />
                      Escribir
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="foot-strip">
          <p className="foot-brand">
            <FlorioEmblem size={34} />
            <span>
              <strong>{config.businessName}</strong>
              <span>
                {config.branches.map((b) => b.address).join(' · ')} · {config.city}
              </span>
            </span>
          </p>
          <div className="foot-links">
            <a href={config.instagramUrl} target="_blank" rel="noopener">
              <InstagramIcon size={16} />
              {config.instagramHandle}
            </a>
            <a href={buildWhatsAppGeneralUrl(config)} target="_blank" rel="noopener">
              <WhatsAppIcon size={16} />
              {config.whatsappDisplayPrimary}
            </a>
            <a href="./ventajas.html">Por qué tener catálogo web</a>
            <button type="button" onClick={() => app.toggleView(true)}>
              Panel de gestión
            </button>
          </div>
        </div>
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
