import type { Metadata } from "next";
import HikesExplorer from "./HikesExplorer";
import WeatherWidget from "../components/WeatherWidget";
import { peaks } from "../data";
import { hikeEs, peakEs } from "../i18n-data";
import { T } from "../i18n";

export const metadata: Metadata = {
  title: "18 rutas con niños · Verneda en familia",
  description: "Compara 18 rutas desde Camping Verneda por distancia, desnivel, tiempo, coche, dificultad, telesilla o taxi y vistas de montaña.",
};

export default function HikesPage() {
  return (
    <main>
      <section className="inner-hero hikes-hero">
        <div className="inner-hero-contours" aria-hidden="true"><i /><i /><i /></div>
        <div className="shell inner-hero-grid">
          <div>
            <p className="eyebrow light"><T en={<><span>18 routes to compare</span> For ages four and six</>} es={<><span>18 rutas para comparar</span> Para niños de cuatro y seis</>} /></p>
            <h1><T en={<>The useful bits.<br /><em>Easy to find.</em></>} es={<>Lo importante.<br /><em>Fácil de encontrar.</em></>} /></h1>
            <p><T en="For each hike you can see where it starts, how far and steep it is, how long to allow with the kids, the drive from camp and whether a lift or taxi can make the day easier." es="En cada ruta puedes ver dónde empieza, cuánto mide, qué desnivel tiene, cuánto tiempo dejar con los niños, cuánto hay en coche y si un telesilla o taxi puede facilitar el día." /></p>
          </div>
          <div className="hero-photo-collage" aria-hidden="true">
            <img src="/media/hikes/artiga.jpg" alt="" />
            <img src="/media/hikes/carlac.jpg" alt="" />
            <img src="/media/hikes/amitges.jpg" alt="" />
            <span>18</span>
          </div>
        </div>
      </section>

      <section className="hikes-weather-shell shell" aria-label="Previsión local / Local forecast">
        <WeatherWidget variant="compact" />
      </section>

      <section className="routes-catalog shell" aria-label="Catálogo de rutas / Hike catalogue">
        <HikesExplorer />
      </section>

      <section className="peak-field-guide" id="peak-field-guide" aria-labelledby="peak-title">
        <div className="shell">
          <div className="section-intro dark-intro">
            <div><p className="eyebrow light"><T en={<><span>What mountain is that?</span> Seven peaks to recognise</>} es={<><span>¿Qué montaña es esa?</span> Siete cumbres para reconocer</>} /></p><h2 id="peak-title"><T en={<>A few names for<br />the skyline.</>} es={<>Algunos nombres<br />para el horizonte.</>} /></h2></div>
            <p><T en="Each note says which walks give you a good chance of seeing the peak. The exact view will always depend on the weather and where you are on the trail." es="Cada nota indica desde qué rutas hay buenas opciones de ver la cima. La vista exacta siempre dependerá del tiempo y del punto del camino en el que estéis." /></p>
          </div>
          <div className="peak-grid">
            {peaks.map((peak, index) => (
              <article id={`peak-${peak.id}`} key={peak.id}>
                <span className="peak-number">{String(index + 1).padStart(2, "0")}</span>
                <i aria-hidden="true">🏔️</i>
                <h3><T en={peak.name} es={peakEs[peak.id].name} /></h3>
                <strong>{peak.elevation.toLocaleString("en-GB")} m</strong>
                <p><T en={peak.note} es={peakEs[peak.id].note} /></p>
                <div><span><T en="Look for it from" es="Puedes buscarla desde" /></span>{peak.hikeIds.map((id) => {
                  const labels: Record<string, string> = {
                    "sant-maurici-ratera": "Sant Maurici",
                    amitges: "Amitges",
                    gerber: "Gerber",
                    aigues: "Aigües Tòrtes",
                    "seven-lakes": "Seven lakes",
                    "naut-villages": "Naut villages",
                    "estany-llong": "Estany Llong",
                    molieres: "Molières",
                    artiga: "Artiga de Lin",
                    "bassa-oles": "Bassa d’Oles",
                    castiero: "Castièro",
                    "camin-reiau": "Camin Reiau",
                    "clot-os": "Clòt der Os",
                    "saut-pish": "Saut deth Pish",
                    "dera-cascada": "Dera Cascada",
                    porcingles: "Porcingles",
                  };
                  const spanishLabels: Record<string, string> = {
                    "sant-maurici-ratera": "Sant Maurici", amitges: "Amitges", gerber: "Gerber", aigues: "Aigües Tòrtes", "seven-lakes": "Siete lagos", "naut-villages": "Pueblos de Naut", "estany-llong": "Estany Llong", molieres: "Molières", artiga: "Artiga de Lin", "bassa-oles": "Bassa d’Oles", castiero: "Castièro", "camin-reiau": "Camin Reiau", "clot-os": "Clòt der Os", "saut-pish": "Saut deth Pish", "dera-cascada": "Dera Cascada", porcingles: "Porcingles",
                  };
                  return <a href={`#${id}`} key={id}><T en={labels[id] ?? id} es={spanishLabels[id] ?? hikeEs[id]?.name ?? id} /></a>;
                })}</div>
                <a className="peak-source" href={peak.sourceUrl} target="_blank" rel="noreferrer"><T en="Peak source ↗" es="Fuente de la cima ↗" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="community-note shell">
        <span aria-hidden="true">⌁</span>
        <div><strong><T en="Check the official route before downloading a track." es="Mira primero la ruta oficial y luego el track." /></strong><p><T en="Wikiloc and Komoot are handy for photos and offline navigation, but their distance, ascent or exact line may differ from the version described here." es="Wikiloc y Komoot vienen bien para ver fotos y navegar sin conexión, pero su distancia, desnivel o trazado pueden ser distintos de la versión que se explica aquí." /></p></div>
        <a href="/sources"><T en="See all the sources →" es="Ver todas las fuentes →" /></a>
      </section>

      <section className="hikes-summary-strip shell" aria-label="Resumen de la guía / Guide summary">
        <span><small><T en="Within the usual drive" es="Dentro del coche habitual" /></small><strong><T en="14 routes ≤ 1 hour" es="14 rutas ≤ 1 hora" /></strong></span>
        <span><small><T en="Farther-away options" es="Opciones más lejanas" /></small><strong><T en="4 National Park routes" es="4 rutas del Parque Nacional" /></strong></span>
        <span><small><T en="Difficulty" es="Dificultad" /></small><strong><T en="Green · amber · coral" es="Verde · ámbar · coral" /></strong></span>
        <span><small><T en="Tracks" es="Tracks" /></small><strong><T en="Wikiloc + Komoot links" es="Enlaces de Wikiloc + Komoot" /></strong></span>
      </section>
    </main>
  );
}
