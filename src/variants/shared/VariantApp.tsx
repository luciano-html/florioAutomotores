import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminPanel } from '../../components/AdminPanel';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  InstagramIcon,
  MenuIcon,
  FlorioEmblem,
  PauseIcon,
  PlayIcon,
  SearchIcon,
  WhatsAppIcon,
} from '../../components/Icons';
import { ShowroomMap } from '../../components/ShowroomMap';
import { VehicleModal } from '../../components/VehicleModal';
import { VehicleCategory, VehicleCondition } from '../../types/vehicle';
import { buildWhatsAppGeneralUrl, formatKm, isZeroKm } from '../../utils/whatsapp';
import { getHeroFraming } from './heroFraming';
import { NAV_ORDER, NavAction, NavSectionId, buildNavSections } from './navContent';
import { SideNav } from './SideNav';
import { useVariantApp } from './useVariantApp';
import { VariantCard } from './VariantCard';
import { VariantSwitcher } from './VariantSwitcher';
import { VARIANTS, VariantId } from './variantsMeta';

const NAV_ID = 'vx-sidenav';

/** Ítems de la barra que tienen su propia sección en la página: hacen scroll en vez de abrir el sidebar. */
const BAR_SCROLL_TARGET: Partial<Record<NavSectionId, string>> = {
  financiacion: 'financiacion',
  sucursales: 'sucursal',
};

function smoothTo(id: string, focusSearch = false) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  if (focusSearch) {
    window.setTimeout(() => document.getElementById('filter-query')?.focus({ preventScroll: true }), reduced ? 0 : 450);
  }
}

export function VariantApp({ variant }: { variant: VariantId }) {
  const app = useVariantApp();
  const { config, vehicles, hero, heroSlides } = app;
  const meta = VARIANTS.find((v) => v.id === variant);
  const heroMode = meta?.heroMode ?? 'track';

  const [navOpen, setNavOpen] = useState(false);
  const [navSection, setNavSection] = useState<NavSectionId>('catalogo');
  const [navLevel, setNavLevel] = useState<1 | 2>(1);
  const [view, setView] = useState<'cards' | 'list'>('cards');
  const [contactFocus, setContactFocus] = useState(false);
  const [moreFilters, setMoreFilters] = useState(false);
  const extraFilters =
    (app.filters.category !== 'Todas' ? 1 : 0) +
    (app.filters.brand !== 'Todas' ? 1 : 0) +
    (app.filters.minYear > 0 ? 1 : 0) +
    (app.filters.maxKm < 250000 ? 1 : 0);

  const sections = useMemo(() => buildNavSections(vehicles, config), [vehicles, config]);
  const showLocation = useMemo(
    () => new Set(vehicles.map((v) => v.location ?? config.address)).size > 1,
    [vehicles, config.address]
  );
  const { setNavPaused } = app;
  useEffect(() => setNavPaused(navOpen), [navOpen, setNavPaused]);

  const closeNav = useCallback(() => setNavOpen(false), []);

  const openSection = (id: NavSectionId) => {
    setNavSection(id);
    setNavLevel(2);
    setNavOpen(true);
  };
  const openMenu = () => {
    setNavSection('catalogo');
    setNavLevel(1);
    setNavOpen(true);
  };

  const goSection = (target: string) => {
    if (app.isAdminView) app.toggleView(false);
    window.setTimeout(() => smoothTo(target), 80);
  };

  const goCatalog = (focusSearch = false) => {
    if (app.isAdminView) app.toggleView(false);
    window.setTimeout(() => smoothTo('catalogo', focusSearch), 80);
  };

  const runAction = (action: NavAction) => {
    closeNav();
    if (action.type === 'scroll') {
      if (app.isAdminView) app.toggleView(false);
      window.setTimeout(() => smoothTo(action.target), 80);
      return;
    }
    app.resetFilters();
    if (action.type === 'category') {
      app.setFilters((f) => ({ ...f, category: action.category as 'Todas' | VehicleCategory }));
    } else if (action.type === 'condition') {
      app.setFilters((f) => ({ ...f, condition: action.condition }));
    } else if (action.type === 'brand') {
      app.setFilters((f) => ({ ...f, brand: action.brand }));
    } else if (action.type === 'sold') {
      app.setOnlySold(true);
    }
    goCatalog();
  };

  const slideState = (idx: number) => (idx === hero.index ? 'active' : idx === hero.prevIndex ? 'prev' : 'idle');
  const playing = !hero.paused;

  return (
    <>
      <div className="vx" data-variant={variant} data-hero-mode={heroMode} data-text-rise={meta?.textRise ? 'true' : undefined}>
        <a className="vx-skip" href="#catalogo">
          Saltar al catálogo
        </a>

        <header className="vx-bar">
          <button
            type="button"
            className="vx-burger"
            aria-label="Abrir menú"
            aria-expanded={navOpen}
            aria-controls={NAV_ID}
            onClick={openMenu}
          >
            <MenuIcon size={22} />
          </button>

          <a
            href="#inicio"
            className="vx-logo"
            onClick={(e) => {
              if (app.isAdminView) {
                e.preventDefault();
                app.toggleView(false);
              }
            }}
          >
            <FlorioEmblem size={34} />
            <span className="vx-logo-text">
              <strong>FLORIO</strong>
              <small>Automotores · Santa Fe</small>
            </span>
          </a>

          <nav className="vx-bar-nav" aria-label="Navegación principal">
            {NAV_ORDER.map((item) => {
              const target = BAR_SCROLL_TARGET[item.id];
              if (target) {
                return (
                  <a
                    key={item.id}
                    href={`#${target}`}
                    className="vx-bar-link"
                    onClick={(e) => {
                      e.preventDefault();
                      goSection(target);
                    }}
                  >
                    {item.label}
                  </a>
                );
              }
              return (
                <button
                  key={item.id}
                  type="button"
                  className="vx-bar-link"
                  aria-expanded={navOpen && navSection === item.id}
                  aria-controls={NAV_ID}
                  onClick={() => openSection(item.id)}
                >
                  {item.label}
                  <ChevronDownIcon size={14} className="vx-bar-caret" />
                </button>
              );
            })}
          </nav>

          <button type="button" className="vx-bar-search" aria-label="Buscar en el catálogo" onClick={() => goCatalog(true)}>
            <SearchIcon size={16} />
            <span>Buscar</span>
          </button>
        </header>

        <SideNav
          id={NAV_ID}
          open={navOpen}
          sections={sections}
          activeId={navSection}
          level={navLevel}
          onSelectSection={(id) => {
            setNavSection(id);
            setNavLevel(2);
          }}
          onBack={() => setNavLevel(1)}
          onClose={closeNav}
          onAction={runAction}
        />

        <main id="inicio">
          {app.isAdminView ? (
            <div className="vx-legacy">
              <AdminPanel
                vehicles={vehicles}
                config={config}
                onStatusChange={app.admin.onStatusChange}
                onSaveVehicle={app.admin.onSaveVehicle}
                onDeleteVehicle={app.admin.onDeleteVehicle}
                onToggleFeatured={app.admin.onToggleFeatured}
                onMoveFeatured={app.admin.onMoveFeatured}
                onUpdateWhatsApp={app.admin.onUpdateWhatsApp}
                onResetDemo={app.admin.onResetDemo}
                onBackToCatalog={() => app.toggleView(false)}
              />
            </div>
          ) : (
            <>
              {heroSlides.length > 0 && (
                <section
                  className="vx-hero"
                  aria-roledescription={heroSlides.length > 1 ? 'carousel' : undefined}
                  aria-label="Unidades destacadas"
                >
                  <div
                    className="vx-track"
                    style={{ ['--i' as string]: hero.index }}
                    aria-live={playing ? 'off' : 'polite'}
                  >
                    {heroSlides.map((slide, idx) => {
                      const state = slideState(idx);
                      const framing = getHeroFraming(slide);
                      const Title = idx === 0 ? 'h1' : 'h2';
                      return (
                        <div
                          key={slide.id}
                          className="vx-slide"
                          data-state={state}
                          aria-hidden={state !== 'active'}
                          role="group"
                          aria-roledescription="slide"
                          aria-label={`${idx + 1} de ${heroSlides.length}`}
                        >
                          <div className="vx-slide-media">
                            <img
                              src={framing.src}
                              alt=""
                              style={{ objectPosition: framing.position }}
                              draggable={false}
                              {...(idx === 0 ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
                            />
                          </div>
                          <div className="vx-slide-scrim" />
                          <div className="vx-slide-copy">
                            <Title className="vx-slide-title">
                              <span className="vx-slide-brand">{slide.brand}</span>
                              <span className="vx-slide-model">{slide.model}</span>
                            </Title>
                            <p className="vx-slide-sub tabular">
                              {slide.version} · {isZeroKm(slide) ? '0 KM' : `${slide.year} · ${formatKm(slide.km)}`}
                            </p>
                            <ul className="vx-chips tabular" aria-label="Datos de la unidad">
                              {isZeroKm(slide) ? (
                                <li className="vx-chip-0km">0 KM · Entrega inmediata</li>
                              ) : (
                                <>
                                  <li>Año {slide.year}</li>
                                  <li>{formatKm(slide.km)}</li>
                                </>
                              )}
                              <li>{slide.transmission}</li>
                              <li>{slide.fuel}</li>
                            </ul>
                            <button
                              type="button"
                              className="vx-pill"
                              tabIndex={state === 'active' ? undefined : -1}
                              onClick={() => app.setSelectedVehicle(slide)}
                            >
                              Conocé más
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {heroSlides.length > 1 && (
                    <div
                      className="vx-controls"
                      onMouseEnter={() => hero.setHoverPaused(true)}
                      onMouseLeave={() => hero.setHoverPaused(false)}
                      onFocus={() => hero.setHoverPaused(true)}
                      onBlur={() => hero.setHoverPaused(false)}
                    >
                      <span className="vx-counter tabular">
                        Destacado {hero.index + 1} de {heroSlides.length}
                      </span>

                      <div className="vx-markers" role="group" aria-label="Elegir unidad destacada">
                        {heroSlides.map((slide, idx) => {
                          const current = idx === hero.index;
                          return (
                            <button
                              key={slide.id}
                              type="button"
                              className="vx-marker"
                              aria-label={`Mostrar ${slide.brand} ${slide.model}`}
                              aria-current={current ? 'true' : undefined}
                              onClick={() => hero.goTo(idx)}
                            >
                              <span className="vx-marker-track">
                                {current && (
                                  <span
                                    key={`fill-${hero.index}-${hero.cycleKey}`}
                                    className="vx-marker-fill"
                                    style={{ animationPlayState: hero.paused ? 'paused' : 'running' }}
                                    onAnimationEnd={() => hero.goTo(hero.index + 1)}
                                  />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="vx-arrows">
                        <button
                          type="button"
                          className="vx-icon-btn"
                          aria-pressed={hero.userPaused}
                          aria-label={hero.userPaused ? 'Reanudar rotación automática' : 'Pausar rotación automática'}
                          onClick={() => hero.setUserPaused(!hero.userPaused)}
                        >
                          {hero.userPaused ? <PlayIcon size={17} /> : <PauseIcon size={17} />}
                        </button>
                        <button
                          type="button"
                          className="vx-icon-btn"
                          aria-label="Destacado anterior"
                          onClick={() => hero.goTo(hero.index - 1)}
                        >
                          <ChevronLeftIcon size={18} />
                        </button>
                        <button
                          type="button"
                          className="vx-icon-btn"
                          aria-label="Siguiente destacado"
                          onClick={() => hero.goTo(hero.index + 1)}
                        >
                          <ChevronRightIcon size={18} />
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              )}

              <section id="catalogo" className="vx-section vx-catalog">
                <div className="vx-wrap">
                  <div className="vx-head">
                    <h2 className="vx-h2">{app.hasActiveFilters ? 'Resultados' : 'Catálogo'}</h2>
                    <div className="vx-head-tools">
                      <div className="vx-viewtoggle" role="group" aria-label="Vista del catálogo">
                        <button type="button" aria-pressed={view === 'cards'} onClick={() => setView('cards')}>
                          Tarjetas
                        </button>
                        <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>
                          Lista
                        </button>
                      </div>
                      <p className="vx-head-meta tabular">
                        {app.filteredVehicles.length}{' '}
                        {app.filteredVehicles.length === 1 ? 'unidad' : 'unidades'}
                      </p>
                    </div>
                  </div>

                  <search className="vx-filters" aria-label="Buscador y filtros de inventario">
                    <form onSubmit={(e) => e.preventDefault()}>
                      <div className="vx-field vx-field-search">
                        <label htmlFor="filter-query">Buscar modelo o versión</label>
                        <div className="vx-search-wrap">
                          <SearchIcon size={16} />
                          <input
                            id="filter-query"
                            type="search"
                            value={app.filters.query}
                            onChange={(e) => app.setFilters((p) => ({ ...p, query: e.target.value }))}
                            placeholder="Haval, Ranger, Corolla, 0 KM…"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            enterKeyHint="search"
                          />
                        </div>
                      </div>

                      <fieldset className="vx-field vx-cats">
                        <legend>0 KM o usado</legend>
                        <div>
                          {(
                            [
                              ['Todos', 'Todos'],
                              ['0km', '0 KM'],
                              ['usado', 'Usados'],
                            ] as const
                          ).map(([value, text]) => (
                            <label key={value} className="vx-cat">
                              <input
                                type="radio"
                                name="vx-condition"
                                className="visually-hidden"
                                checked={app.filters.condition === value}
                                onChange={() => app.setFilters((p) => ({ ...p, condition: value as 'Todos' | VehicleCondition }))}
                              />
                              <span>{text}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <button
                        type="button"
                        className="vx-more-toggle"
                        aria-expanded={moreFilters}
                        aria-controls="vx-filters-more"
                        onClick={() => setMoreFilters((o) => !o)}
                      >
                        {moreFilters ? 'Menos filtros' : 'Más filtros'}
                        {extraFilters > 0 && <span className="vx-more-count tabular">{extraFilters}</span>}
                      </button>

                      <div id="vx-filters-more" className="vx-filters-more" data-open={moreFilters}>
                      <fieldset className="vx-field vx-cats">
                        <legend>Categoría</legend>
                        <div>
                          {(['Todas', 'Auto', 'SUV', 'Pick-up'] as const).map((cat) => (
                            <label key={cat} className="vx-cat">
                              <input
                                type="radio"
                                name="vx-category"
                                className="visually-hidden"
                                checked={!app.onlySold && app.filters.category === cat}
                                onChange={() => {
                                  app.setOnlySold(false);
                                  app.setFilters((p) => ({ ...p, category: cat }));
                                }}
                              />
                              <span>{cat}</span>
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      <div className="vx-field">
                        <label htmlFor="filter-brand">Marca</label>
                        <select
                          id="filter-brand"
                          value={app.filters.brand}
                          onChange={(e) => app.setFilters((p) => ({ ...p, brand: e.target.value }))}
                        >
                          <option value="Todas">Todas las marcas</option>
                          {app.availableBrands.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="vx-field">
                        <label htmlFor="filter-year">Año desde</label>
                        <select
                          id="filter-year"
                          value={app.filters.minYear}
                          onChange={(e) => app.setFilters((p) => ({ ...p, minYear: Number(e.target.value) }))}
                        >
                          <option value={0}>Todos los años</option>
                          <option value={2020}>2020 o más nuevo</option>
                          <option value={2017}>2017 o más nuevo</option>
                          <option value={2012}>2012 o más nuevo</option>
                        </select>
                      </div>

                      <div className="vx-field">
                        <label htmlFor="filter-km">Kilometraje máx.</label>
                        <select
                          id="filter-km"
                          value={app.filters.maxKm}
                          onChange={(e) => app.setFilters((p) => ({ ...p, maxKm: Number(e.target.value) }))}
                        >
                          <option value={250000}>Sin tope de km</option>
                          <option value={60000}>Hasta 60.000 km</option>
                          <option value={100000}>Hasta 100.000 km</option>
                          <option value={150000}>Hasta 150.000 km</option>
                          <option value={200000}>Hasta 200.000 km</option>
                        </select>
                      </div>
                      </div>

                      <div className="vx-filter-foot">
                        {vehicles.some((v) => v.status === 'vendido') && (
                          <label className="vx-check" htmlFor="filter-hide-sold">
                            <input
                              id="filter-hide-sold"
                              type="checkbox"
                              checked={app.filters.hideSold}
                              onChange={(e) => app.setFilters((p) => ({ ...p, hideSold: e.target.checked }))}
                            />
                            <span>Ocultar vendidos</span>
                          </label>
                        )}
                        {app.onlySold && <span className="vx-tag">Solo vendidos</span>}
                        {app.hasActiveFilters && (
                          <button type="button" className="vx-link-btn" onClick={app.resetFilters}>
                            Limpiar filtros
                          </button>
                        )}
                      </div>
                    </form>
                  </search>

                  <p className="vx-visually-status" role="status" aria-live="polite">
                    {app.filteredVehicles.length} unidades encontradas
                  </p>

                  {app.filteredVehicles.length === 0 ? (
                    <div className="vx-empty">
                      <h3>Ninguna unidad coincide con esos filtros</h3>
                      <p>Probá ampliar el año o el kilometraje, o escribinos por WhatsApp y te avisamos apenas ingrese lo que buscás.</p>
                      <div className="vx-empty-actions">
                        <button type="button" className="vx-btn vx-btn-ghost" onClick={app.resetFilters}>
                          Limpiar filtros
                        </button>
                        <a
                          className="vx-btn vx-btn-wa"
                          href={buildWhatsAppGeneralUrl(
                            config,
                            `Hola ${config.businessName}! Estoy buscando un auto que no encontré en el catálogo web. ¿Me avisan si ingresa?`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <WhatsAppIcon size={17} />
                          Avisame si ingresa
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="vx-grid" data-view={view}>
                      {app.filteredVehicles.map((v) => (
                        <VariantCard
                          key={v.id}
                          vehicle={v}
                          config={config}
                          showLocation={showLocation}
                          onSelect={(veh) => {
                            setContactFocus(false);
                            app.setSelectedVehicle(veh);
                          }}
                          onContact={(veh) => {
                            setContactFocus(true);
                            app.setSelectedVehicle(veh);
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </section>

              <section id="financiacion" className="vx-finance" aria-labelledby="vx-finance-title">
                <div className="vx-wrap vx-finance-inner">
                  <div className="vx-finance-lead">
                    <h2 id="vx-finance-title">Financiación, canje y consignaciones</h2>
                    <p>
                      0 KM con entrega inmediata y usados seleccionados, en{' '}
                      {config.branches.map((b) => b.address).join(' y ')}.
                    </p>
                    <a
                      className="vx-btn vx-btn-wa vx-finance-cta"
                      href={buildWhatsAppGeneralUrl(
                        config,
                        `Hola ${config.businessName}! Quería consultar por la financiación.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon size={18} />
                      Consultá tu financiación
                    </a>
                  </div>
                  <ul className="vx-finance-more">
                    <li>
                      <a
                        href={buildWhatsAppGeneralUrl(
                          config,
                          `Hola ${config.businessName}! Quería cotizar mi usado para dejarlo como parte de pago.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppIcon size={20} />
                        <span>
                          <strong>Tomamos tu usado</strong>
                          <small>Lo cotizamos y lo dejás como parte de pago.</small>
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={buildWhatsAppGeneralUrl(
                          config,
                          `Hola ${config.businessName}! Quería consultar cómo funciona la consignación para vender mi auto.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <WhatsAppIcon size={20} />
                        <span>
                          <strong>Consignaciones</strong>
                          <small>Dejás tu auto con nosotros y lo vendemos por vos.</small>
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </section>

              <div className="vx-legacy vx-map">
                <ShowroomMap config={config} />
              </div>
            </>
          )}
        </main>

        <footer className="vx-footer">
          <div className="vx-wrap vx-footer-inner">
            <div className="vx-footer-brand">
              <FlorioEmblem size={38} />
              <div>
                <strong>{config.businessName}</strong>
                <span>
                  {config.branches.map((b) => b.address).join(' · ')}, {config.city}
                </span>
                <span className="vx-footer-sellers tabular">
                  {config.sellers.map((s) => (
                    <span key={s.id}>
                      {s.name.split(' ')[0]} {s.display}
                    </span>
                  ))}
                </span>
              </div>
            </div>
            <div className="vx-footer-links">
              <a href={buildWhatsAppGeneralUrl(config)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={16} /> WhatsApp
              </a>
              <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={16} /> {config.instagramHandle}
              </a>
              <button type="button" className="vx-link-btn" onClick={() => app.toggleView(!app.isAdminView)}>
                {app.isAdminView ? 'Salir de gestión' : 'Panel de gestión'}
              </button>
            </div>
          </div>
        </footer>

        <VariantSwitcher current={variant} />

        {app.toastMessage && (
          <div role="status" aria-live="polite" className="toast-banner">
            {app.toastMessage}
          </div>
        )}
      </div>

      <VehicleModal
        vehicle={app.selectedVehicle}
        config={config}
        focusSellers={contactFocus}
        onClose={() => {
          setContactFocus(false);
          app.setSelectedVehicle(null);
        }}
      />
    </>
  );
}

