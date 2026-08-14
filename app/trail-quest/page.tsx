import type { Metadata } from "next";
import TrailQuestGame from "./TrailQuestGame";
import { T } from "../i18n";

export const metadata: Metadata = {
  title: "Laberintos de rutas · Juego para niños de 4–6 años",
  description: "Dieciocho laberintos interactivos con tres dificultades, hallazgos, herramientas y puntos de control para conocer las rutas jugando.",
};

export default function TrailQuestPage() {
  return (
    <main className="trail-quest-page">
      <section className="quest-hero">
        <div className="quest-hero-sky" aria-hidden="true"><i>✦</i><i>✦</i><i>☁</i></div>
        <div className="quest-hero-mountains" aria-hidden="true"><i /><i /><i /><b>🌲</b><b>🌲</b></div>
        <div className="shell quest-hero-content">
          <div>
            <p className="eyebrow light"><T en={<><span>A game before each hike</span> Ages 4–6</>} es={<><span>Un juego antes de cada ruta</span> 4–6 años</>} /></p>
            <h1><T en={<>Trail<br /><em>mazes!</em></>} es={<>Laberintos<br /><em>de rutas</em></>} /></h1>
            <p><T en="Choose a real hike, follow its winding maze and use the explorer tools. Every discovery saves progress before the next playful trick turn." es="Elige una ruta de verdad, recorre su laberinto y usa las herramientas. Cada hallazgo guarda el progreso antes del siguiente desvío con trampa." /></p>
            <a className="button button-cream" href="#choose-mission-title"><T en="Start playing" es="Empezar a jugar" /> <span aria-hidden="true">↓</span></a>
          </div>
          <div className="quest-hero-card">
            <span className="quest-hero-mascot" aria-hidden="true">🦊</span>
            <div><small><T en="Fina the fox says" es="Fina la zorra dice" /></small><strong><T en="“Take it one step at a time. Some paths are tricks!”" es="«Ve paso a paso. ¡Algunos caminos tienen trampa!»" /></strong></div>
            <span className="quest-age">4<span>•</span>5<span>•</span>6</span>
          </div>
        </div>
      </section>
      <TrailQuestGame />
    </main>
  );
}
