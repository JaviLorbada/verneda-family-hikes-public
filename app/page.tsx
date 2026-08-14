import AdventureMap from "./components/AdventureMap";
import BasecampEscapes from "./components/BasecampEscapes";
import HikeCard from "./components/HikeCard";
import WeatherWidget from "./components/WeatherWidget";
import { activities, activityIcons, driveLabel, mapItemCount, topHikes } from "./data";
import { activityEs, hikeEs } from "./i18n-data";
import { T } from "./i18n";
import ActivityImage from "./components/ActivityImage";

export default function Home() {
  return (
    <main>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-contours" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="shell home-hero-grid">
          <div className="home-hero-copy">
            <p className="eyebrow"><T en={<><span>A family guide</span> Val d’Aran</>} es={<><span>Guía familiar</span> Val d’Aran</>} /></p>
            <h1 id="home-title"><T en="A family week around Val d’Aran." es="Una semana en familia por el Val d’Aran." /></h1>
            <p className="hero-lead"><T en="I’ve put everything we need in one place: hikes that should work for ages four and six, realistic drive times, useful shortcuts and a few backup plans for tired legs or bad weather." es="He reunido aquí lo que necesitamos: rutas que deberían encajar con niños de cuatro y seis años, tiempos realistas de coche, posibles atajos y algunos planes B por si fallan las piernas o el tiempo." /></p>
            <div className="hero-actions">
              <a className="button button-hot" href="#map"><T en="See the map" es="Ver el mapa" /> <span aria-hidden="true">↓</span></a>
              <a className="button button-ghost" href="/hikes"><T en="Compare all 18 hikes" es="Comparar las 18 rutas" /></a>
            </div>
            <div className="trip-brief" aria-label="Datos orientativos del viaje / Trip guide">
              <span><small><T en="Staying at" es="Dormimos en" /></small><strong>Camping Verneda</strong></span>
              <span><small><T en="The kids" es="Los niños" /></small><strong><T en="Ages 4 & 6" es="4 y 6 años" /></strong></span>
              <span><small><T en="A good day" es="Un día razonable" /></small><strong>≤10 km · +500 m</strong></span>
            </div>
          </div>

          <div className="hero-photo-stack">
            <figure className="hero-main-photo">
              <img src="/media/encantats.jpg" alt="Estany de Sant Maurici with Els Encantats rising behind it" />
              <figcaption>
                <span><T en="The one we really want to do" es="La que más nos apetece" /></span>
                <strong>Els Encantats</strong>
                <small>6.9 km · +303 m</small>
              </figcaption>
            </figure>
            <div className="hero-compass" aria-label="Trip base to dream hike">
              <span aria-hidden="true">↗</span>
              <small><T en="Farther away, but worth it" es="Queda lejos, pero merece la pena" /></small>
              <strong><T en="~1 h 30 to Espot" es="~1 h 30 hasta Espot" /></strong>
            </div>
            <a className="photo-credit hero-credit" href="https://commons.wikimedia.org/wiki/File:Estany_de_Sant_Maurici,_Lleida.jpg" target="_blank" rel="noreferrer">Jolaus · CC0 ↗</a>
          </div>
        </div>

        <div className="hero-top-six shell" aria-label="Seis rutas recomendadas / Six recommended hikes">
          <div className="top-six-label"><b>Top 6</b><span><T en="Our first choices" es="Nuestras primeras opciones" /></span></div>
          {topHikes.map((hike, index) => (
            <a href={`/hikes?hike=${encodeURIComponent(hike.id)}`} key={hike.id} className={`mini-route effort-edge-${hike.effort}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><strong><T en={hike.name} es={hikeEs[hike.id].name} /></strong><small>{hike.distance} km · +{hike.climb} m</small></div>
              <b aria-hidden="true">→</b>
            </a>
          ))}
        </div>
      </section>

      <section className="map-section" id="map" aria-labelledby="map-title">
        <div className="shell">
          <div className="section-intro map-intro">
            <div>
              <p className="eyebrow"><T en={<><span>Everything in context</span> {mapItemCount} useful places</>} es={<><span>Para situarnos</span> {mapItemCount} sitios útiles</>} /></p>
              <h2 id="map-title"><T en={<>What’s near camp,<br />and what isn’t.</>} es={<>Qué queda cerca<br />del camping y qué no.</>} /></h2>
            </div>
            <p><T en="Use the filters to compare hikes, camp-door runs, other family plans, supermarkets and places to eat. Tap a point to see the useful details from Verneda." es="Puedes filtrar rutas, carreras desde el camping, otros planes con niños, supermercados y sitios donde comer. Toca un punto para ver los datos útiles desde Verneda." /></p>
          </div>
          <div className="map-weather-layout">
            <AdventureMap />
            <aside className="map-weather-sidebar" aria-label="Previsión local / Local forecast">
              <WeatherWidget variant="sidebar" />
            </aside>
          </div>
        </div>
      </section>

      <BasecampEscapes />

      <section className="top-six-section shell" aria-labelledby="six-title">
        <div className="section-intro">
          <div>
            <p className="eyebrow"><T en={<><span>If we only do six</span> Six different sorts of day</>} es={<><span>Si solo hacemos seis</span> Seis días bastante distintos</>} /></p>
            <h2 id="six-title"><T en={<>The six I’d look at<br />first.</>} es={<>Las seis que yo miraría<br />primero.</>} /></h2>
          </div>
          <div className="difficulty-key" aria-label="Difficulty colours">
            <span><i className="legend-gentle" /> <T en="Gentle" es="Fácil" /></span>
            <span><i className="legend-steady" /> <T en="Steady" es="Moderada" /></span>
            <span><i className="legend-stretch" /> <T en="Stretch" es="Exigente" /></span>
          </div>
        </div>

        <div className="hike-card-grid top-hike-grid">
          {topHikes.map((hike, index) => <HikeCard hike={hike} key={hike.id} priority={index < 2} index={index} />)}
        </div>

        <div className="dream-drive-note">
          <span className="dream-note-icon" aria-hidden="true">🏔️</span>
          <div><strong><T en="Yes, Sant Maurici is farther away" es="Sí, Sant Maurici queda más lejos" /></strong><p><T en="It is the only one of the six beyond the one-hour drive limit. I’ve kept it because seeing Els Encantats is the day we’re most excited about." es="Es la única de las seis que pasa del límite de una hora en coche. La he mantenido porque ver Els Encantats es el día que más ilusión nos hace." /></p></div>
          <a href="/hikes?hike=sant-maurici-ratera"><T en="See how to do it →" es="Ver cómo organizarla →" /></a>
        </div>
      </section>

      <section className="quest-banner shell" aria-labelledby="quest-title">
        <div className="quest-art" aria-hidden="true">
          <span className="quest-sun">✦</span>
          <span className="quest-peak quest-peak-one" />
          <span className="quest-peak quest-peak-two" />
          <span className="quest-boot">🥾</span>
          <span className="quest-badge">★</span>
        </div>
        <div className="quest-copy">
          <p className="eyebrow light"><T en={<><span>To get them excited beforehand</span> Ages 4–6</>} es={<><span>Para que se vayan animando</span> 4–6 años</>} /></p>
          <h2 id="quest-title"><T en={<>A proper trail maze<br />before each hike.</>} es={<>Un buen laberinto<br />antes de cada ruta.</>} /></h2>
          <p><T en="They choose an explorer, use maps, binoculars and a torch, and collect seven route discoveries. A wrong turn sends them to their last saved flag, not back to the beginning." es="Eligen explorador, usan mapa, prismáticos y linterna, y reúnen siete hallazgos de la ruta. Si se equivocan, vuelven a su última bandera, no al principio." /></p>
          <a className="button button-cream" href="/trail-quest"><T en="Open the kids’ game" es="Abrir el juego infantil" /> <span aria-hidden="true">★</span></a>
        </div>
        <div className="quest-missions" aria-label="Ejemplos del juego / Game examples">
          <span><b>💦</b> <T en="Unlock a waterfall" es="Descubre una cascada" /></span>
          <span><b>🫐</b> <T en="Collect a virtual berry" es="Reúne un fruto virtual" /></span>
          <span><b>⛰️</b> <T en="Reveal a viewpoint" es="Desbloquea un mirador" /></span>
          <span><b>🕳️</b> <T en="Spot an animal home" es="Busca una casa animal" /></span>
        </div>
      </section>

      <section className="activity-preview" aria-labelledby="activity-preview-title">
        <div className="shell">
          <div className="section-intro">
            <div>
              <p className="eyebrow"><T en={<><span>When nobody wants another hike</span> Six other ideas</>} es={<><span>Cuando hoy no apetece otra ruta</span> Seis planes distintos</>} /></p>
              <h2 id="activity-preview-title"><T en={<>Animals, water<br />and something for rain.</>} es={<>Animales, agua<br />y algo para la lluvia.</>} /></h2>
            </div>
            <p><T en="The useful bits are upfront: which child can join, how long it takes and whether it needs booking. The full page has all six." es="He dejado lo importante a la vista: qué niño puede hacerlo, cuánto dura y si hay que reservar. En la página están los seis planes." /></p>
          </div>

          <div className="activity-preview-grid">
            {activities.slice(0, 3).map((activity) => (
              <article key={activity.id} className={`preview-activity category-${activity.category}`}>
                {activity.image ? (
                  <ActivityImage activity={activity} loading="lazy" />
                ) : <div className="activity-fallback" aria-hidden="true">{activityIcons[activity.category]}</div>}
                <div>
                  <span className="activity-icon" aria-hidden="true">{activityIcons[activity.category]}</span>
                  <p><T en={`${activity.place} · ${driveLabel(activity.drive)}`} es={`${activityEs[activity.id].place} · ${driveLabel(activity.drive, "es")}`} /></p>
                  <h3><T en={activity.name} es={activityEs[activity.id].name} /></h3>
                  <strong><T en={activity.age} es={activityEs[activity.id].age} /></strong>
                  <a href={`/activities#${activity.id}`}><T en="See the details →" es="Ver los detalles →" /></a>
                </div>
              </article>
            ))}
          </div>
          <a className="section-link" href="/activities"><T en="See all 6 ideas" es="Ver los 6 planes" /> <span>→</span></a>
        </div>
      </section>

      <section className="morning-decision shell" aria-labelledby="morning-title">
        <div className="decision-title">
          <p className="eyebrow light"><span><T en="A quick chat over breakfast" es="Lo hablamos en el desayuno" /></span></p>
          <h2 id="morning-title"><T en={<>Check the sky.<br />Then decide.</>} es={<>Miramos el cielo.<br />Y decidimos.</>} /></h2>
          <p><T en="There is no need to lock the week in now. We can choose the day’s plan once we know the weather and how everyone feels." es="No hace falta cerrar ahora toda la semana. Podemos elegir el plan del día cuando sepamos qué tiempo hace y cómo estamos todos." /></p>
        </div>
        <div className="decision-cards">
          <article><span><T en="01 · clear all day" es="01 · despejado todo el día" /></span><strong>Sant Maurici <T en="or" es="o" /> Clòt der Os</strong><p><T en="Save the best views for a day like this." es="Es el día para guardar las mejores vistas." /></p></article>
          <article><span><T en="02 · warm and sunny" es="02 · sol y calor" /></span><strong>Aigües Tòrtes <T en="or" es="o" /> Artiga</strong><p><T en="Choose water, shade and a long picnic." es="Mejor agua, sombra y un pícnic largo." /></p></article>
          <article><span><T en="03 · clouds coming in" es="03 · van entrando nubes" /></span><strong>Carlac <T en="or" es="o" /> Castièro</strong><p><T en="Stay lower and keep an easy way back." es="Nos quedamos más abajo y con vuelta fácil." /></p></article>
          <article><span><T en="04 · steady rain" es="04 · lluvia de verdad" /></span><strong>Palai de Gèu <T en="or animal care" es="o animales" /></strong><p><T en="A good day does not have to be a hiking day." es="Un buen día no tiene por qué ser un día de ruta." /></p></article>
        </div>
      </section>

      <section className="access-strip">
        <div className="shell">
          <span aria-hidden="true">!</span>
          <div><strong><T en="One last check before leaving." es="Un último vistazo antes de salir." /></strong><p><T en="Parking, lifts, 4×4 taxis and mountain weather can change. Check them that morning." es="Aparcamientos, telesillas, taxis 4×4 y tiempo de montaña pueden cambiar. Conviene mirarlo esa misma mañana." /></p></div>
          <a href="/sources#live-planning"><T en="Open the useful links →" es="Abrir los enlaces útiles →" /></a>
        </div>
      </section>
    </main>
  );
}
