import type { Metadata } from "next";
import { activities, BASECAMP, hikes, microAdventures, morningRuns, peaks, usefulPlaces } from "../data";
import { activityEs, hikeEs, peakEs } from "../i18n-data";
import { T } from "../i18n";
import { WEATHER_LINKS, windyUrl } from "../weather";

export const metadata: Metadata = {
  title: "Fuentes y enlaces útiles · Verneda en familia",
  description: "Fuentes oficiales y enlaces de rutas, accesos, actividades, comida, supermercados, cumbres e imágenes usados en esta guía familiar.",
};

const liveLinks = [
  { label: "Open-Meteo · campsite forecast data", labelEs: "Open-Meteo · datos del camping", detail: "The key-free forecast source used by the three-day widget", detailEs: "La fuente sin clave que usa el widget de tres días", url: WEATHER_LINKS.openMeteo },
  { label: "AEMET · Vielha forecast", labelEs: "AEMET · previsión de Vielha", detail: "Official town forecast close to the campsite", detailEs: "Previsión oficial del municipio más cercano al camping", url: WEATHER_LINKS.aemetTown },
  { label: "AEMET · Catalan Pyrenees & warnings", labelEs: "AEMET · Pirineo Catalán y avisos", detail: "Mountain forecast with warning information for the Aran Valley", detailEs: "Previsión de montaña con avisos para el Valle de Arán", url: WEATHER_LINKS.aemetMountain },
  { label: "Meteocat · Pyrenees & danger map", labelEs: "Meteocat · Pirineo y mapa de avisos", detail: "Official high-mountain forecast and warning map above 1,500 metres", detailEs: "Previsión oficial de alta montaña y mapa de avisos por encima de 1.500 metros", url: WEATHER_LINKS.meteocatPyrenees },
  { label: "Windy · Camping Verneda", labelEs: "Windy · Camping Verneda", detail: "A detailed weather map centred on the campsite coordinates", detailEs: "Mapa meteorológico detallado centrado en las coordenadas del camping", url: windyUrl(BASECAMP.lat, BASECAMP.lng) },
  { label: "Live natural-area parking", labelEs: "Aparcamientos y accesos en directo", detail: "Regulated access and parking status for Val d’Aran valleys", detailEs: "Estado del acceso regulado y los aparcamientos en los valles de Val d’Aran", url: "https://www.aparcaran.conselharan.org/" },
  { label: "2026 Val d’Aran access notice", labelEs: "Aviso de accesos Val d’Aran 2026", detail: "Current summer regulation for Artiga, Varradòs, Aiguamòg, Valarties and other natural areas", detailEs: "Regulación de verano para Artiga, Varradòs, Aiguamòg, Valarties y otros espacios naturales", url: "https://www.conselharan.org/es/el-conselh-generau-daran-pone-en-marcha-el-dispositivo-de-regulacion-de-los-accesos-al-medio-natural-para-el-verano-de-2026/" },
  { label: "Aigüestortes access & 4×4 taxis", labelEs: "Acceso y taxis 4×4 de Aigüestortes", detail: "Official National Park access from Espot and Boí", detailEs: "Acceso oficial al Parque Nacional desde Espot y Boí", url: "https://parcsnaturals.gencat.cat/en/xarxa-de-parcs/aiguestortes/gaudeix-del-parc/com-accedir-hi/" },
  { label: "Val d’Aran 2025 hiking map", labelEs: "Mapa senderista Val d’Aran 2025", detail: "Official route lengths, profiles and route descriptions", detailEs: "Distancias, perfiles y descripciones oficiales de las rutas", url: "https://www.visitvaldaran.com/wp-content/uploads/2025/06/PRUEBA-FOLLETO-SENDERISMO-2025.pdf" },
  { label: "Baqueira summer operations", labelEs: "Baqueira en verano", detail: "Check live lift and marked walking-route status", detailEs: "Estado del telesilla y de las rutas señalizadas", url: "https://www.baqueira.es/en/summer/" },
];

export default function SourcesPage() {
  const photoSources = [
    ...hikes.map((hike) => ({ label: hike.name, labelEs: hikeEs[hike.id].name, ...hike.image, creditEs: hikeEs[hike.id].imageCredit ?? hike.image.credit })),
    ...activities.filter((activity) => activity.image).map((activity) => ({ label: activity.name, labelEs: activityEs[activity.id].name, ...activity.image!, creditEs: activityEs[activity.id].imageCredit ?? activity.image!.credit })),
  ];

  return (
    <main>
      <section className="sources-hero">
        <div className="sources-topography" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="shell sources-hero-grid">
          <div>
            <p className="eyebrow light"><T en={<><span>Where this came from</span> Checked 8 August 2026</>} es={<><span>De dónde sale todo esto</span> Revisado el 8 de agosto de 2026</>} /></p>
            <h1><T en={<>Here are the links.<br /><em>Check them on the day.</em></>} es={<>Aquí están los enlaces.<br /><em>Revísalos ese día.</em></>} /></h1>
            <p><T en="Official route and access pages come first; Wikiloc, Komoot and AllTrails are there to help with photos and navigation. I’ve also kept the sources for activities, food, supermarkets and images." es="Primero están las páginas oficiales de rutas y accesos; Wikiloc, Komoot y AllTrails sirven como apoyo para fotos y navegación. También he guardado las fuentes de actividades, comida, supermercados e imágenes." /></p>
          </div>
          <div className="method-cards">
            <article><span>01</span><strong><T en="Official pages first" es="Primero, lo oficial" /></strong><p><T en="The park, tourism boards and operators are the starting point." es="El parque, turismo y los operadores son el punto de partida." /></p></article>
            <article><span>02</span><strong><T en="Tracks for context" es="Los tracks, como apoyo" /></strong><p><T en="Community routes help with terrain photos and realistic family timing." es="Las rutas de la comunidad ayudan con las fotos del terreno y los tiempos con niños." /></p></article>
            <article><span>03</span><strong><T en="Check again that morning" es="Mirarlo otra vez esa mañana" /></strong><p><T en="Weather, parking, taxis and lifts can all change." es="El tiempo, el aparcamiento, los taxis y los telesillas pueden cambiar." /></p></article>
          </div>
        </div>
      </section>

      <section className="live-links shell" id="live-planning" aria-labelledby="live-title">
        <div className="section-intro">
          <div><p className="eyebrow"><T en={<><span>Save this page</span> {liveLinks.length} useful links for that morning</>} es={<><span>Guarda esta página</span> {liveLinks.length} enlaces para esa mañana</>} /></p><h2 id="live-title"><T en={<>Weather, access<br />and lifts.</>} es={<>Tiempo, accesos<br />y telesillas.</>} /></h2></div>
          <p><T en="The widget is a handy starting point, not the final word. Check the official mountain forecast and warnings too; August access can also change with parking capacity, maintenance, wind and storms." es="El widget viene bien para empezar, pero no tiene la última palabra. Mira también la previsión de montaña y los avisos oficiales; en agosto los accesos pueden cambiar por aforo, mantenimiento, viento o tormentas." /></p>
        </div>
        <ul className="live-link-list">
          {liveLinks.map((link, index) => (
            <li key={link.url}><a href={link.url} target="_blank" rel="noreferrer">
              <span>{String(index + 1).padStart(2, "0")}</span><div><strong><T en={link.label} es={link.labelEs} /></strong><p><T en={link.detail} es={link.detailEs} /></p></div><b>↗</b>
            </a></li>
          ))}
        </ul>
        <p className="weather-source-attribution"><T en={<>The widget uses <a href={WEATHER_LINKS.openMeteo} target="_blank" rel="noopener noreferrer">weather data by Open-Meteo.com</a> under <a href={WEATHER_LINKS.openMeteoLicence} target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Values are rounded and regrouped into the 06:00–20:00 hiking window.</>} es={<>El widget usa <a href={WEATHER_LINKS.openMeteo} target="_blank" rel="noopener noreferrer">datos meteorológicos de Open-Meteo.com</a> con licencia <a href={WEATHER_LINKS.openMeteoLicence} target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Los valores están redondeados y reagrupados en la franja de 06:00 a 20:00.</>} /></p>
      </section>

      <section className="source-ledger" aria-labelledby="ledger-title">
        <div className="shell">
          <div className="section-intro dark-intro"><div><p className="eyebrow light"><T en={<><span>Route by route</span> Official page + tracks</>} es={<><span>Ruta por ruta</span> Página oficial + tracks</>} /></p><h2 id="ledger-title"><T en="Links for every hike." es="Enlaces de cada ruta." /></h2></div><p><T en="A related track may not be exactly the same route. Compare its start, finish, distance and line before saving it offline." es="Un track relacionado puede no ser exactamente la misma ruta. Compara inicio, final, distancia y trazado antes de guardarlo sin conexión." /></p></div>
          <div className="source-table" role="table" aria-label="Hike sources">
            <div className="source-table-head" role="row"><span role="columnheader"><T en="Hike" es="Ruta" /></span><span role="columnheader"><T en="Authoritative source" es="Fuente oficial" /></span><span role="columnheader"><T en="Outdoor-platform tracks" es="Tracks de plataformas" /></span></div>
            {hikes.map((hike, index) => (
              <div className="source-table-row" role="row" key={hike.id}>
                <span role="cell"><b>{String(index + 1).padStart(2, "0")}</b><a href={`/hikes#${hike.id}`}><T en={hike.name} es={hikeEs[hike.id].name} /></a></span>
                <span role="cell"><a href={hike.sourceUrl} target="_blank" rel="noreferrer"><T en={hike.sourceLabel} es={hikeEs[hike.id].sourceLabel} /> ↗</a></span>
                <span role="cell">{hike.trails.length ? hike.trails.map((trail, trailIndex) => <a href={trail.url} target="_blank" rel="noreferrer" key={trail.url}><T en={trail.label} es={hikeEs[hike.id].trails?.[trailIndex]?.label ?? trail.label} /> ↗{trail.note && <small><T en={trail.note} es={hikeEs[hike.id].trails?.[trailIndex]?.note ?? trail.note} /></small>}</a>) : <em><T en="No exact community track linked" es="Sin track comunitario exacto" /></em>}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="source-columns shell">
        <div className="source-column" aria-labelledby="activity-sources-title">
          <div className="source-column-title"><span>{activities.length}</span><div><p className="eyebrow"><span><T en="Operators & tourism" es="Operadores y turismo" /></span></p><h2 id="activity-sources-title"><T en="Activity sources" es="Fuentes de actividades" /></h2></div></div>
          <div className="simple-source-list">
            {activities.map((activity) => <a href={activity.sourceUrl} target="_blank" rel="noreferrer" key={activity.id}><span><T en={activity.name} es={activityEs[activity.id].name} /></span><small><T en={activity.place} es={activityEs[activity.id].place} /></small><b>↗</b></a>)}
          </div>
        </div>
        <div className="source-column" aria-labelledby="peak-sources-title">
          <div className="source-column-title"><span>7</span><div><p className="eyebrow"><span><T en="Coordinates & elevations" es="Coordenadas y altitudes" /></span></p><h2 id="peak-sources-title"><T en="Peak sources" es="Fuentes de cumbres" /></h2></div></div>
          <div className="simple-source-list">
            {peaks.map((peak) => <a href={peak.sourceUrl} target="_blank" rel="noreferrer" key={peak.id}><span>🏔️ <T en={peak.name} es={peakEs[peak.id].name} /></span><small>{peak.elevation.toLocaleString("en-GB")} m</small><b>↗</b></a>)}
          </div>
        </div>
        <div className="source-column" id="practical-sources" aria-labelledby="practical-sources-title">
          <div className="source-column-title"><span>{microAdventures.length + usefulPlaces.length + morningRuns.reduce((total, run) => total + run.sources.length, 0)}</span><div><p className="eyebrow"><span><T en="No-car routes & provisions" es="Rutas sin coche y provisiones" /></span></p><h2 id="practical-sources-title"><T en="Basecamp, runs & food" es="Camping, carreras y comida" /></h2></div></div>
          <div className="simple-source-list">
            {morningRuns.flatMap((run) => run.sources.map((source, index) => <a href={source.url} target="_blank" rel="noreferrer" key={`${run.id}-${source.url}`}><span>🏃 <T en={run.name.en} es={run.name.es} />{index > 0 ? ` · ${index + 1}` : ""}</span><small><T en={source.label.en} es={source.label.es} /></small><b>↗</b></a>))}
            {microAdventures.map((adventure) => <a href={adventure.sourceUrl} target="_blank" rel="noreferrer" key={adventure.id}><span>🧭 <T en={adventure.name.en} es={adventure.name.es} /></span><small><T en={adventure.sourceLabel.en} es={adventure.sourceLabel.es} /></small><b>↗</b></a>)}
            {usefulPlaces.map((place) => <a href={place.sourceUrl} target="_blank" rel="noreferrer" key={place.id}><span>{place.category === "shop" ? "🛒" : place.category === "mountain" ? "🥣" : "🍽️"} {place.name}</span><small><T en={place.place.en} es={place.place.es} /></small><b>↗</b></a>)}
          </div>
        </div>
      </section>

      <section className="photo-ledger shell" id="image-credits" aria-labelledby="photo-title">
        <div className="section-intro"><div><p className="eyebrow"><T en={<><span>Images</span> Every visual documented</>} es={<><span>Imágenes</span> Todas documentadas</>} /></p><h2 id="photo-title"><T en="Where the images came from." es="De dónde salen las imágenes." /></h2></div><p><T en="The guide combines original project illustrations with a small set of openly licensed photographs. Each credit links to its provenance or original source." es="La guía combina ilustraciones originales del proyecto con unas pocas fotografías de licencia abierta. Cada crédito enlaza con su procedencia o fuente original." /></p></div>
        <div className="photo-credit-grid">
          {photoSources.map((photo) => {
            const external = !photo.creditUrl.startsWith("/");
            return <a href={photo.creditUrl} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} key={`${photo.label}-${photo.src}`}>
              <img src={photo.src} alt="" loading="lazy" />
              <span><strong><T en={photo.label} es={photo.labelEs} /></strong><small><T en={photo.credit} es={photo.creditEs} /></small></span><b>{external ? "↗" : "→"}</b>
            </a>;
          })}
        </div>
      </section>

      <section className="research-disclaimer shell">
        <span aria-hidden="true">△</span>
        <div><strong><T en="This helps choose a hike; it does not replace a route map." es="Esto sirve para elegir ruta; no sustituye al mapa." /></strong><p><T en="Distances and ascent vary between official pages, platforms and GPS devices. Save a route offline, follow the signs and turn around early if the weather or the family is not having a good day." es="Las distancias y desniveles cambian entre páginas oficiales, plataformas y GPS. Guarda una ruta sin conexión, sigue las señales y da la vuelta pronto si el tiempo o la familia no tienen buen día." /></p></div>
        <a href="/hikes"><T en="Back to the hikes →" es="Volver a las rutas →" /></a>
      </section>
    </main>
  );
}
