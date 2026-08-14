/* Native document links are intentional: they avoid client-router interception in the Sites runtime. */
/* eslint-disable @next/next/no-html-link-for-pages */
import { T } from "../i18n";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-mountains" aria-hidden="true"><i /><i /><i /></div>
      <div className="shell footer-grid">
        <div className="footer-brand">
          <span className="brand-mark footer-brand-mark" aria-hidden="true"><i /><b>V</b></span>
          <p><strong><T en="Verneda with kids" es="Verneda en familia" /></strong><br /><T en="A family week around Val d’Aran" es="Una semana en familia por el Val d’Aran" /></p>
        </div>
        <div className="footer-safety">
          <strong><T en="A quick mountain reminder" es="Un recordatorio rápido" /></strong>
          <p><T en="Leave early, carry water and a warm layer, save the route offline and turn around while everyone still feels fine. Call 112 in an emergency." es="Salid pronto, llevad agua y algo de abrigo, guardad la ruta sin conexión y dad la vuelta cuando todos estén todavía bien. En una emergencia, llamad al 112." /></p>
        </div>
        <nav aria-label="Navegación del pie / Footer navigation">
          <a href="/#basecamp-escapes"><T en="Near-camp walks" es="Paseos cerca del camping" /></a>
          <a href="/morning-runs"><T en="Morning runs" es="Carreras matinales" /></a>
          <a href="/hikes"><T en="All hikes" es="Todas las rutas" /></a>
          <a href="/activities"><T en="Other family plans" es="Otros planes en familia" /></a>
          <a href="/trail-quest"><T en="Kids’ trail mazes" es="Juego de laberintos" /></a>
          <a href="/sources"><T en="Sources & credits" es="Fuentes y créditos" /></a>
        </nav>
      </div>
      <p className="footer-signoff">
        © <a href="https://javilorbada.com" target="_blank" rel="noopener noreferrer">Javi Lorbada</a> 2026 ·{" "}
        <T
          en={<><a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">MIT</a> code · Original content <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · Made with ♥️ from Asturias 🏔️</>}
          es={<>Código <a href="https://opensource.org/license/mit" target="_blank" rel="noopener noreferrer">MIT</a> · Contenido original <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a> · Hecho con ♥️ desde Asturias 🏔️</>}
        />
      </p>
    </footer>
  );
}
