import { useEffect, useState } from 'react';
import { DealershipConfig, Vehicle } from '../types/vehicle';
import { buildWhatsAppVehicleUrl } from '../utils/whatsapp';
import { FlorioEmblem, PauseIcon, PlayIcon, WhatsAppIcon } from './Icons';

const SLIDE_MS = 5000;

interface Props {
  slides: Vehicle[];
  config: DealershipConfig;
  inStock: number;
  paused: boolean;
  onOpen: (v: Vehicle) => void;
}

const shortName = (v: Vehicle) => {
  const m = v.model.split(' ');
  return v.brand.length <= 4 ? `${v.brand} ${m[0]}` : v.brand.split('-')[0];
};

const usePrefersReducedMotion = () => {
  const [reduce, setReduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduce(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduce;
};

/** Hero: foto del destacado a todo ancho, título abajo a la derecha y la ficha que se desliza abajo a la izquierda. */
export function HeroCarousel({ slides, config, inStock, paused: externallyPaused, onOpen }: Props) {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const reduce = usePrefersReducedMotion();
  const count = slides.length;
  const i = count ? index % count : 0;
  const paused = externallyPaused || hover || userPaused || count <= 1;

  const go = (n: number) => count && setIndex(((n % count) + count) % count);

  // Con movimiento reducido no hay barra animada: avanza un temporizador.
  useEffect(() => {
    if (!reduce || paused) return;
    const t = window.setTimeout(() => go(i + 1), SLIDE_MS + 1000);
    return () => window.clearTimeout(t);
  }, [reduce, paused, i, count]);

  // Precarga la foto siguiente.
  useEffect(() => {
    const next = slides[(i + 1) % Math.max(count, 1)];
    if (next?.images[0]) new Image().src = next.images[0];
  }, [i, slides, count]);

  const pos = (v: Vehicle) => (v.condition === '0km' ? '50% 70%' : '50% 64%');

  return (
    <header
      className="hero"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={() => setHover(false)}
    >
      <div className="hero-photos" aria-hidden="true">
        <div className="hero-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {slides.map((v, n) => (
            <img
              key={v.id}
              src={v.images[0]}
              alt=""
              style={{ objectPosition: pos(v) }}
              loading={n === 0 ? 'eager' : 'lazy'}
            />
          ))}
        </div>
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <nav className="hero-nav" aria-label="Secciones">
        <a className="brand" href="#top" aria-label={`${config.businessName}, inicio`}>
          <FlorioEmblem size={32} />
          <span>{config.businessName}</span>
        </a>
        <div className="hero-links">
          <a href="#stock">Stock</a>
          <a href="#pago">Financiación</a>
          <a href="#locales">Locales</a>
          <a href="#vendedores">Vendedores</a>
        </div>
      </nav>

      <div className="hero-offer">
        <h1>
          0 KM y usados
          <br />
          en Santa Fe
        </h1>
        <a className="btn btn-red" href="#stock">
          Ver los {inStock} autos
        </a>
      </div>

      {count > 0 && (
        <section className="hero-feature" aria-roledescription="carrusel" aria-label="Autos destacados">
          <div className="hero-markers" role="group" aria-label="Elegir destacado">
            {slides.map((v, n) => (
              <button
                key={v.id}
                type="button"
                className="marker"
                aria-current={n === i ? 'true' : undefined}
                aria-label={`Ver ${v.brand} ${v.model}`}
                onClick={() => go(n)}
              >
                <span className="marker-track">
                  {n === i && (
                    <span
                      key={`${i}-${userPaused}`}
                      className="marker-fill"
                      style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                      onAnimationEnd={() => go(i + 1)}
                    />
                  )}
                </span>
                <span className="marker-name">{shortName(v)}</span>
              </button>
            ))}
            {count > 1 && (
              <button
                type="button"
                className="hero-pause"
                aria-label={userPaused ? 'Seguir pasando los destacados' : 'Pausar los destacados'}
                onClick={() => setUserPaused((p) => !p)}
              >
                {userPaused ? <PlayIcon size={16} /> : <PauseIcon size={16} />}
              </button>
            )}
          </div>

          <div className="hero-captions">
            <div className="hero-caption-track" style={{ transform: `translateX(-${i * 100}%)` }}>
              {slides.map((v, n) => (
                <div key={v.id} className="hero-caption" aria-hidden={n !== i} {...(n !== i ? { inert: '' } : {})}>
                  <p className={v.condition === '0km' ? 'tag tag-zero' : 'tag'}>
                    {v.condition === '0km' ? '0 KM · Entrega inmediata' : `${v.year} · ${v.km.toLocaleString('es-AR')} KM`}
                  </p>
                  <h2>
                    {v.brand} {v.model}
                  </h2>
                  <p className="hero-version">
                    {v.version} · {v.color}
                  </p>
                  <div className="hero-actions">
                    <button type="button" className="btn btn-white" onClick={() => onOpen(v)}>
                      Ver ficha
                    </button>
                    <a className="btn btn-green" href={buildWhatsAppVehicleUrl(v, config)} target="_blank" rel="noopener">
                      <WhatsAppIcon size={18} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </header>
  );
}
