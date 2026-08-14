import type { Metadata } from "next";
import { activities, activityIcons, directionsUrl, driveLabel } from "../data";
import { activityEs, activityHeroImageAlt } from "../i18n-data";
import { T } from "../i18n";
import ActivityImage from "../components/ActivityImage";

/* Native document links are intentional: they avoid client-router interception in the Sites runtime. */
/* eslint-disable @next/next/no-html-link-for-pages */

export const metadata: Metadata = {
  title: "6 planes con niños · Verneda en familia",
  description: "Animales, kayak, patinaje y otros planes que pueden disfrutar juntos niños de cuatro y seis años cerca de Camping Verneda.",
};

const categoryLabels = {
  animals: { en: "Animals & nature", es: "Animales y naturaleza" },
  water: { en: "Water adventure", es: "Aventura acuática" },
  adventure: { en: "High-energy", es: "Alta energía" },
  rain: { en: "Rain-proof", es: "A prueba de lluvia" },
  play: { en: "Play day", es: "Día de juego" },
};

export default function ActivitiesPage() {
  return (
    <main>
      <section className="inner-hero activity-hero">
        <div className="activity-hero-bubbles" aria-hidden="true"><i>🐾</i><i>🛶</i><i>🧗</i><i>⛸</i><i>🎈</i></div>
        <div className="shell activity-hero-grid">
          <div>
            <p className="eyebrow light"><T en={<><span>For a day without hiking</span> Six backup plans</>} es={<><span>Para un día sin ruta</span> Seis planes alternativos</>} /></p>
            <h1><T en={<>Sometimes today<br /><em>isn’t a hiking day.</em></>} es={<>A veces hoy<br /><em>no toca caminar.</em></>} /></h1>
            <p><T en="These are the other plans that seem to fit children aged four and six. You can see straight away who can join, how long to allow, whether to book and how far it is from camp." es="Estos son los otros planes que parecen encajar con niños de cuatro y seis años. Se ve enseguida quién puede hacerlo, cuánto tiempo dejar, si hay que reservar y cuánto hay desde el camping." /></p>
            <div className="hero-actions"><a className="button button-cream" href="#activity-list"><T en="See the 6 plans" es="Ver los 6 planes" /> <span>↓</span></a><a className="button button-outline-light" href="/?map=activity#map"><T en="Find them on the map" es="Verlos en el mapa" /></a></div>
          </div>
          <div className="activity-hero-feature">
            <ActivityImage activity={activities[0]} loading="eager" altText={activityHeroImageAlt} />
            <span className="activity-icon hero-activity-icon" aria-hidden="true">🐾</span>
            <div><small><T en="A hands-on animal day" es="Una tarde muy especial" /></small><strong><T en="Animal keeper at Aran Park" es="Una tarde como cuidador en Aran Park" /></strong><p><T en="Published Mondays and Thursdays · ages 3–11 with an adult" es="Programa publicado: lunes y jueves · de 3 a 11 años con un adulto" /></p></div>
            <a href="https://www.aran-park.com/dans-la-peau-d-un-soigneur" target="_blank" rel="noreferrer"><T en="Programme ↗" es="Programa ↗" /></a>
          </div>
        </div>
      </section>

      <section className="activity-catalog shell" id="activity-list" aria-labelledby="activity-list-title">
        <div className="section-intro">
          <div><p className="eyebrow"><T en={<><span>Choose by energy</span> Both children can join</>} es={<><span>Elegir según las ganas</span> Los dos niños pueden hacerlo</>} /></p><h2 id="activity-list-title"><T en={<>Six ideas,<br />with the useful details.</>} es={<>Seis planes,<br />con lo útil a la vista.</>} /></h2></div>
          <p><T en="Every plan on this page can work for the four- and six-year-old together. Check the operator’s current age rules before booking." es="Todos los planes de esta página pueden encajar para el niño de cuatro y el de seis juntos. Antes de reservar, conviene confirmar las edades con el operador." /></p>
        </div>

        <div className="full-activity-grid">
          {activities.map((activity, index) => (
            <article className={`full-activity category-${activity.category}`} id={activity.id} key={activity.id}>
              <div className="full-activity-visual">
                {activity.image ? <ActivityImage activity={activity} loading={index < 2 ? "eager" : "lazy"} showCredit /> : <div className="activity-graphic" aria-hidden="true"><i>{activityIcons[activity.category]}</i><span /><span /></div>}
                <span className="activity-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="activity-icon floating-activity-icon" aria-hidden="true">{activityIcons[activity.category]}</span>
              </div>
              <div className="full-activity-copy">
                <div className="activity-label-row"><span><T en={categoryLabels[activity.category].en} es={categoryLabels[activity.category].es} /></span><b><T en={`${driveLabel(activity.drive)} from camp`} es={`${driveLabel(activity.drive, "es")} desde el camping`} /></b></div>
                <p><T en={activity.place} es={activityEs[activity.id].place} /></p>
                <h2><T en={activity.name} es={activityEs[activity.id].name} /></h2>
                <h3><T en={activity.headline} es={activityEs[activity.id].headline} /></h3>
                <div className="activity-stats"><span><small><T en="Who" es="Quién" /></small><strong><T en={activity.age} es={activityEs[activity.id].age} /></strong></span><span><small><T en="Allow" es="Tiempo" /></small><strong><T en={activity.duration} es={activityEs[activity.id].duration} /></strong></span></div>
                <p className="activity-description"><T en={activity.detail} es={activityEs[activity.id].detail} /></p>
                <div className="booking-box"><span><T en="Before you go" es="Antes de ir" /></span><p><T en={activity.bookingNote} es={activityEs[activity.id].bookingNote} /></p></div>
                <div className="activity-link-row">
                  <a className="primary-route-link" href={directionsUrl(activity.mapDestination)} target="_blank" rel="noreferrer"><T en="Driving directions ↗" es="Cómo llegar ↗" /></a>
                  <a href={activity.sourceUrl} target="_blank" rel="noreferrer"><T en="Details / booking ↗" es="Detalles / reserva ↗" /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pairing-section">
        <div className="shell">
          <div className="section-intro dark-intro"><div><p className="eyebrow light"><T en={<><span>While we’re already there</span> Plans that are near each other</>} es={<><span>Ya que estamos por allí</span> Planes que quedan cerca</>} /></p><h2><T en={<>One drive,<br />two possible stops.</>} es={<>Un viaje,<br />dos posibles paradas.</>} /></h2></div><p><T en="These combinations avoid driving back and forth. Do the hike first, then add the second plan only if everyone still has the energy." es="Estas combinaciones evitan ir y volver por la misma carretera. Primero la ruta; el segundo plan solo si todavía quedan ganas." /></p></div>
          <div className="pairing-grid">
            <article><span><b>🥾</b> Artiga de Lin</span><i aria-hidden="true">+</i><span><b>🐾</b> Aran Park</span><p><T en="Waterfall morning, animals after lunch · western valley" es="Cascada por la mañana, animales después de comer · valle oeste" /></p></article>
            <article><span><b>🥾</b> Clòt der Os</span><i aria-hidden="true">+</i><span><b>🎈</b> <T en="Beret play park" es="Juegos de Beret" /></span><p><T en="Chairlift lakes and inflatables in the same high valley" es="Lagos en telesilla e hinchables en el mismo valle alto" /></p></article>
            <article><span><b>🥾</b> Sant Maurici</span><i aria-hidden="true">+</i><span><b>🛶</b> <T en="Lake Torrassa" es="Lago de la Torrassa" /></span><p><T en="Same eastern side—but choose a short paddle, not a second full day" es="Mismo lado este, pero elegid un remo corto, no otro día completo" /></p></article>
          </div>
        </div>
      </section>

    </main>
  );
}
