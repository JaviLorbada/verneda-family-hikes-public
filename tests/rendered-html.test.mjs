import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the adventure homepage with map and top six", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html lang="es" data-lang="es"/);
  assert.match(html, /<title>Verneda en familia/);
  assert.match(html, /A family week around Val d’Aran/);
  assert.match(html, /Una semana en familia por el Val d’Aran/);
  assert.match(html, /Top 6/);
  assert.match(html, /Tiempo en el camping/);
  assert.match(html, /El tiempo, de un vistazo/);
  assert.match(html, /map-weather-layout/);
  assert.match(html, /weather-widget-sidebar/);
  assert.match(html, /data-weather-state="loading"/);
  assert.match(html, /weather-skeleton/);
  assert.match(html, /Mapa interactivo de rutas, carreras matinales, aventuras sin coche, actividades, comida, supermercados y cumbres/);
  assert.match(html, /Todavía queda energía/);
  assert.match(html, /Paseo corto junto al Garona/);
  assert.match(html, /Sant Maurici, Ratera &amp; the Encantats/);
  assert.match(html, /A proper trail maze/);
  assert.match(html, /Un buen laberinto/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("renders the bilingual split-licensing footer with safe external links", async () => {
  const response = await render();
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Código <a[^>]+>MIT<\/a> · Contenido original <a[^>]+>CC BY 4\.0<\/a> · Hecho con ♥️ desde Asturias 🏔️/);
  assert.match(html, /<a[^>]+>MIT<\/a> code · Original content <a[^>]+>CC BY 4\.0<\/a> · Made with ♥️ from Asturias 🏔️/);
  assert.match(html, /href="https:\/\/javilorbada\.com" target="_blank" rel="noopener noreferrer">Javi Lorbada<\/a>/);
  assert.match(html, /href="https:\/\/opensource\.org\/license\/mit" target="_blank" rel="noopener noreferrer">MIT<\/a>/);
  assert.match(html, /href="https:\/\/creativecommons\.org\/licenses\/by\/4\.0\/" target="_blank" rel="noopener noreferrer">CC BY 4\.0<\/a>/);
  assert.doesNotMatch(html, /All rights reserved/);
});

test("keeps the homepage weather compact, expandable and beside the map", async () => {
  const [page, widget, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/WeatherWidget.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<div className="map-weather-layout">[\s\S]*?<AdventureMap \/>[\s\S]*?<WeatherWidget variant="sidebar" \/>/);
  assert.doesNotMatch(page, /home-weather-band/);
  assert.match(widget, /const isCollapsible = isSidebar \|\| isCompact/);
  assert.match(widget, /const \[detailsOpen, setDetailsOpen\] = useState\(!isCollapsible\)/);
  assert.match(widget, /className="weather-expand-toggle"/);
  assert.match(widget, /aria-expanded=\{detailsOpen\}/);
  assert.match(widget, /if \(isCollapsible\) setDetailsOpen\(true\)/);
  assert.match(widget, /function rememberCardLayout\(\)/);
  assert.match(widget, /card\.animate\(\[/);
  assert.match(widget, /className="weather-widget-details-shell"/);
  assert.match(widget, /data-open=\{detailsOpen\}/);
  assert.match(widget, /prefers-reduced-motion: reduce/);
  assert.match(css, /\.map-weather-layout\s*\{[^}]*grid-template-columns: minmax\(0, 2fr\) minmax\(350px, 1fr\);/s);
  assert.match(css, /\.map-weather-layout\s*\{[^}]*align-items: stretch;/s);
  assert.match(css, /\.map-weather-sidebar\s*\{[^}]*display: flex;/s);
  assert.match(css, /\.weather-widget-sidebar\s*\{[^}]*flex: 1 1 auto;[^}]*flex-direction: column;/s);
  assert.match(css, /\.weather-expand-toggle\s*\{[^}]*min-height: 46px;/s);
  assert.match(css, /data-details-open="false"[^}]*\.weather-day-card:first-child\s*\{[^}]*grid-column: 1 \/ -1;/s);
  assert.match(css, /\.weather-widget-sidebar \.weather-heading > p:not\(\.eyebrow\)\s*\{[^}]*font-size: 12px;/s);
  assert.match(css, /\.weather-widget-sidebar \.weather-current p\s*\{[^}]*font-size: 10px;/s);
  assert.match(css, /\.weather-widget-sidebar \.weather-day-metrics\s*\{[^}]*font-size: 9\.5px;/s);
  assert.match(css, /\.weather-widget-compact\[data-details-open="false"\] \.weather-day-card:not\(:first-child\)\s*\{[^}]*max-height: 0;[^}]*opacity: 0;[^}]*visibility: hidden;/s);
  assert.match(css, /\.weather-widget-compact\[data-details-open="false"\] \.weather-day-card:first-child\s*\{[^}]*grid-template-areas: "day temperature metrics note";[^}]*min-height: 88px;/s);
  assert.match(css, /@media \(max-width: 1120px\)[\s\S]*?\.map-weather-layout\s*\{[^}]*grid-template-columns: 1fr;/);
});

test("opens homepage hike choices directly in the route dialog", async () => {
  const [home, hikeCard, hikesExplorer] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/HikeCard.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/hikes/HikesExplorer.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(home, /href=\{`\/hikes\?hike=\$\{encodeURIComponent\(hike\.id\)\}`\}/);
  assert.match(hikeCard, /const detailsHref = `\/hikes\?hike=\$\{encodeURIComponent\(hike\.id\)\}`/);
  assert.match(hikeCard, /className="hike-card-open-area" href=\{detailsHref\}/);
  assert.match(hikesExplorer, /new URLSearchParams\(window\.location\.search\)\.get\("hike"\)/);
  assert.match(hikesExplorer, /setActiveHikeId\(requestedHike\)/);
});

test("lets the map expand into a touch-friendly full-window view", async () => {
  const [map, css] = await Promise.all([
    readFile(new URL("../app/components/AdventureMap.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(map, /const \[isFullscreen, setIsFullscreen\] = useState\(false\)/);
  assert.match(map, /event\.key === "Escape"/);
  assert.match(map, /mapRef\.current\?\.invalidateSize/);
  assert.match(map, /className="map-fullscreen-toggle"/);
  assert.match(map, /Pantalla completa/);
  assert.match(map, /Full screen/);
  assert.match(map, /aria-pressed=\{isFullscreen\}/);
  assert.match(map, /document\.body\.classList\.add\("map-fullscreen-open"\)/);
  assert.match(map, /document\.body\.classList\.remove\("map-fullscreen-open"\)/);
  assert.match(css, /\.map-fullscreen-toggle\s*\{[^}]*min-height: 48px;/s);
  assert.match(css, /\.map-explorer\.is-fullscreen\s*\{[^}]*position: fixed;[^}]*z-index: 2147483640;[^}]*height: 100dvh;/s);
  assert.match(css, /html\.map-fullscreen-open main > :not\(\.map-section\)[\s\S]*?visibility: hidden !important;/s);
  assert.match(css, /html\.map-fullscreen-open \.map-explorer\.is-fullscreen\s*\{[^}]*visibility: visible !important;/s);
  assert.match(css, /@media \(max-width: 900px\)[\s\S]*?\.map-explorer\.is-fullscreen \.map-list\s*\{[^}]*display: none;/s);
});

test("keeps optional hike and near-camp detail compact until requested", async () => {
  const [hikesPage, hikesExplorer, backpack, basecamp, css] = await Promise.all([
    readFile(new URL("../app/hikes/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/hikes/HikesExplorer.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/BackpackChecklist.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/BasecampEscapes.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(hikesPage, /inner-hero-stats/);
  assert.ok(hikesPage.indexOf("hikes-summary-strip") > hikesPage.indexOf("community-note"));
  assert.ok(hikesExplorer.indexOf("route-link-row") < hikesExplorer.indexOf("<BackpackChecklist"));
  assert.match(backpack, /<details className=\{`backpack-checklist/);
  assert.match(backpack, /<summary className="backpack-head">/);
  assert.match(backpack, /Abrir lista/);
  assert.match(basecamp, /<details className="escape-card"/);
  assert.match(basecamp, /<summary className="escape-card-summary">/);
  assert.match(basecamp, /escape-quick-metrics/);
  assert.match(css, /\.escape-card-summary\s*\{[^}]*min-height: 0;/s);
  assert.match(css, /\.escape-quick-metrics\s*\{[^}]*grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/s);
  assert.match(css, /\.escape-quick-metrics\s*\{[^}]*margin-top: 15px;/s);
  assert.match(css, /\.preview-activity\s*\{[^}]*height: clamp\(300px, 28vw, 340px\);[^}]*min-height: 0;[^}]*max-height: 340px;/s);
  assert.match(css, /@media \(max-width: 900px\)[\s\S]*?\.activity-preview-grid\s*\{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/s);
  assert.match(css, /@media \(max-width: 640px\)[\s\S]*?\.escape-grid,[\s\S]*?\.activity-preview-grid\s*\{[^}]*grid-template-columns: 1fr;/s);
});

test("server-renders all five dedicated guide pages", async () => {
  const pages = await Promise.all(["/hikes", "/activities", "/morning-runs", "/sources", "/trail-quest"].map(async (path) => {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    return response.text();
  }));

  assert.match(pages[0], /18 routes to compare/);
  assert.match(pages[0], /18 rutas para comparar/);
  assert.match(pages[0], /Miramos el tiempo antes de elegir ruta/);
  assert.match(pages[0], /Ver detalles/);
  assert.match(pages[0], /Qué montaña es esa/);
  assert.match(pages[1], /Seis planes/);
  assert.match(pages[1], /Animal keeper at Aran Park/);
  assert.doesNotMatch(pages[1], /Family rafting on the Garona|NaturAran treetop circuits/);
  assert.match(pages[2], /Carreras matinales/);
  assert.match(pages[2], /Aubèrt por el Camin Reiau/);
  assert.match(pages[3], /Enlaces de cada ruta/);
  assert.match(pages[3], /enlaces para esa mañana/i);
  assert.match(pages[3], /datos meteorológicos de Open-Meteo\.com/);
  assert.match(pages[3], /CC BY 4\.0/);
  assert.match(pages[4], /Trail/);
  assert.match(pages[4], /Elige explorador/);
  assert.match(pages[4], /Un juego antes de cada ruta/);
  assert.match(pages[4], /En el juego lo cojo/);
});

test("top navigation uses native links for reliable deployed routing", async () => {
  const header = await readFile(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(header, /next\/link/);
  assert.match(header, /href="\/#map"/);
  assert.match(header, /href="\/#basecamp-escapes"/);
  assert.match(header, /href="\/hikes"/);
  assert.match(header, /href="\/activities"/);
  assert.match(header, /href="\/morning-runs"/);
  assert.match(header, /href="\/trail-quest"/);
  assert.match(header, /href="\/sources"/);
  assert.ok(header.indexOf('href="/#map"') < header.indexOf('href="/hikes"'));
  assert.ok(header.indexOf('href="/hikes"') < header.indexOf('href="/#basecamp-escapes"'));
  assert.ok(header.indexOf('href="/#basecamp-escapes"') < header.indexOf('href="/activities"'));
  assert.ok(header.indexOf('href="/activities"') < header.indexOf('href="/morning-runs"'));
  assert.ok(header.indexOf('href="/morning-runs"') < header.indexOf('href="/trail-quest"'));
  assert.ok(header.indexOf('href="/trail-quest"') < header.indexOf('href="/sources"'));
  assert.match(header, /🗺️[\s\S]*🥾[\s\S]*🏕️[\s\S]*🦦[\s\S]*🏃[\s\S]*🧩[\s\S]*🔗/);
  assert.match(header, /Other activities/);
  assert.match(header, /Laberintos infantiles/);
  assert.doesNotMatch(header, /quick-nav-link|game-nav-link|nav-count/);
  assert.match(header, /<LanguageSelector \/>/);
  assert.match(header, /site-menu-toggle/);
  assert.match(header, /aria-current/);
});

test("keeps custom map markers, saved plans, maze games and visual assets wired", async () => {
  const [map, hikesExplorer, game, mazeData, mazeEngine, backpack, i18n, layout, css, data] = await Promise.all([
    readFile(new URL("../app/components/AdventureMap.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/hikes/HikesExplorer.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/trail-quest/TrailQuestGame.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/trail-quest/maze-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/trail-quest/maze-engine.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/components/BackpackChecklist.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/i18n.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/data.ts", import.meta.url), "utf8"),
    access(new URL("../public/og-adventure.jpg", import.meta.url)),
    access(new URL("../public/media/encantats.jpg", import.meta.url)),
    access(new URL("../public/media/hikes/artiga.jpg", import.meta.url)),
    access(new URL("../public/media/hikes/amitges.jpg", import.meta.url)),
  ]);

  assert.match(layout, /metadataBase: new URL\("https:\/\/verneda\.javilorbada\.com"\)/);
  assert.match(layout, /og-adventure\.jpg/);
  assert.match(layout, /icon: "\/favicon\.svg"/);
  assert.doesNotMatch(layout, /verneda-family-hikes\.javilorbada\.chatgpt\.site/);

  assert.match(map, /L\.tileLayer/);
  assert.match(map, /L\.divIcon/);
  assert.match(map, /activityIcons/);
  assert.match(map, /microAdventures/);
  assert.match(map, /morningRuns/);
  assert.match(map, /runLevel/);
  assert.match(map, /Morning runs/);
  assert.match(map, /useState<MapFilter>\("micro"\)/);
  assert.match(map, /new URLSearchParams\(window\.location\.search\)/);
  assert.match(map, /setSelectedId\(null\)/);
  assert.match(map, /usefulPlaces/);
  assert.match(map, /shop-symbol/);
  assert.match(map, /food-/);
  assert.match(map, /peak-symbol/);
  assert.match(map, /icon: "🏔️"/);
  assert.match(map, /map-symbol-glyph/);
  assert.match(map, /OpenStreetMap/);
  assert.match(hikesExplorer, /localStorage\.setItem\("verneda-six-v2"/);
  assert.match(hikesExplorer, /compact-route-grid/);
  assert.match(hikesExplorer, /className="route-detail-open"/);
  assert.match(hikesExplorer, /new URLSearchParams\(window\.location\.search\)\.get\("hike"\)/);
  assert.match(hikesExplorer, /removeHikeQueryParameter\(\)/);
  assert.match(hikesExplorer, /role="dialog" aria-modal="true"/);
  assert.match(hikesExplorer, /event\.key === "Escape"/);
  assert.match(hikesExplorer, /classList\.add\("route-dialog-open"\)/);
  assert.match(game, /verneda-trail-maze-v3/);
  assert.match(game, /mission\.discoveries/);
  assert.match(game, /speechSynthesis/);
  assert.match(game, /createTrailMaze/);
  assert.match(game, /AudioContext/);
  assert.match(game, /Back to my last flag/);
  assert.match(game, /Las zarzas cortan el paso/);
  assert.match(game, /setCheckpointKey/);
  assert.match(game, /maze-difficulty-/);
  assert.match(game, /activateTool/);
  assert.match(game, /function ExplorerAvatar/);
  assert.match(game, /gem-scout/);
  assert.match(game, /profile\.gear/);
  assert.match(game, /maze-reveal-scroll/);
  assert.match(game, /Ahora elige una opción/);
  assert.match(game, /Seguir jugando/);
  assert.match(game, /aria-pressed=\{isReading\}/);
  assert.match(game, /function printPassport/);
  assert.match(game, /function startFreshPassport/);
  assert.match(game, /passport-action-status/);
  assert.match(game, /const \[movementControl, setMovementControl\] = useState<MovementControl>\("both"\)/);
  assert.match(game, /saved\.movementControl[\s\S]*setMovementControl\(saved\.movementControl\)/);
  assert.match(game, /JSON\.stringify\(\{ completed, rangerName, avatar, soundOn, difficulty, movementControl \}\)/);
  assert.match(game, /onPointerDown=\{startBoardGesture\}/);
  assert.match(game, /onPointerMove=\{trackBoardGesture\}/);
  assert.match(game, /moveFromSwipe\(direction\)/);
  assert.match(game, /moveInDirection\(direction\)/);
  assert.match(game, /moveAlong\(directionRuns\[direction\]\)/);
  assert.match(game, /traceMazeCorridor\(maze\.path, position, direction, corridorStopKeys\)/);
  assert.match(game, /function visitStep\(index: number\)/);
  assert.match(game, /Puedes tocar un camino o deslizar al explorador/);
  assert.match(game, /data-control-mode=\{movementControl\}/);
  assert.match(game, /data-position=\{pointKey\(position\)\}/);
  assert.match(game, /Jugar a pantalla completa/);
  assert.match(game, /document\.body\.classList\.toggle\("maze-fullscreen-open", isFullscreenMaze\)/);
  assert.match(game, /top: isFullscreenMaze \? Math\.max\(0, top\) : currentScroller\.scrollTop/);
  assert.match(game, /new ResizeObserver\(recenterAfterResize\)/);
  assert.equal((mazeData.match(/hikeId: "/g) ?? []).length, 18);
  assert.match(mazeData, /Cave torch/);
  assert.match(mazeData, /missionExtras/);
  assert.match(mazeData, /The twin mountain teeth/);
  assert.match(mazeData, /The granite animal door/);
  assert.match(mazeEngine, /size: 13/);
  assert.match(mazeEngine, /findMazePath/);
  assert.match(mazeEngine, /traceMazeCorridor/);
  assert.match(mazeEngine, /validateTrailMaze/);
  assert.match(backpack, /verneda-backpack-/);
  assert.match(backpack, /Water bottles/);
  assert.match(backpack, /Binoculars for the peaks/);
  assert.match(hikesExplorer, /<BackpackChecklist hike=\{activeHike\} \/>/);
  assert.match(i18n, /verneda-language/);
  assert.match(i18n, /LanguageSelector/);
  assert.match(i18n, /useState<Language>\("es"\)/);
  assert.match(layout, /metadataBase: new URL/);
  assert.match(layout, /<html lang="es" data-lang="es"/);
  assert.match(layout, /url: "\/og-adventure\.jpg"/);
  assert.match(css, /@import "leaflet\/dist\/leaflet\.css"/);
  assert.match(css, /effort-card-gentle/);
  assert.match(css, /height: clamp\(440px, 52vh, 520px\)/);
  assert.match(css, /\.map-list-scroll\s*\{[^}]*min-height: 0;[^}]*overflow-y: auto;/s);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /\.maze-board/);
  assert.match(css, /\.maze-board-scroller/);
  assert.match(css, /\.maze-difficulty-picker/);
  assert.match(css, /\.maze-checkpoint-flag/);
  assert.match(css, /\.maze-reveal-art/);
  assert.match(css, /\.maze-trap-dialog/);
  assert.match(css, /\.explorer-headwear/);
  assert.match(css, /\.maze-mission-picker\s*\{[^}]*grid-template-columns: none;/s);
  assert.match(css, /\.maze-modal-actions button\s*\{[^}]*min-height: 62px;/s);
  assert.match(css, /@media \(max-width: 700px\)[\s\S]*?\.maze-modal-actions button\s*\{[^}]*min-height: 68px;/);
  assert.match(css, /\.maze-dialog\s*\{[^}]*max-height: calc\(100dvh - 16px\);/s);
  assert.match(css, /\.maze-board\.is-swipe-enabled\s*\{[^}]*touch-action: none;/s);
  assert.match(css, /\.maze-board-wrap\.is-fullscreen\s*\{[^}]*position: fixed;[^}]*height: 100dvh;/s);
  assert.match(css, /\.maze-board-wrap\.is-fullscreen \.maze-board-scroller\s*\{[^}]*overflow: auto;/s);
  assert.match(css, /body\.maze-fullscreen-open\s*\{[^}]*overflow: hidden;/s);
  assert.match(css, /\.maze-control-picker button\s*\{[^}]*min-height: 44px;/s);
  assert.match(css, /@media \(max-width: 700px\)[\s\S]*?\.maze-control-picker button\s*\{[^}]*min-height: 46px;/);
  assert.match(css, /\.maze-tile\.current/);
  assert.match(css, /@keyframes maze-swipe-confirm/);
  assert.match(css, /@media \(max-width: 900px\)[\s\S]*?\.site-nav\s*\{[^}]*display: none;[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
  assert.match(css, /\.site-nav\.menu-open\s*\{[^}]*display: grid;/);
  assert.match(css, /\.top-six-label\s*\{[^}]*grid-row: 1 \/ span 2;[^}]*padding: 14px 16px 14px 20px;/s);
  assert.match(css, /@media \(max-width: 1180px\)[\s\S]*?\.top-six-label\s*\{[^}]*grid-row: 1 \/ span 3;/);
  assert.match(css, /@media \(max-width: 900px\)[\s\S]*?\.top-six-label\s*\{[^}]*grid-row: auto;[^}]*grid-column: 1 \/ -1;/);
  assert.match(css, /\.compact-route-grid\s*\{[^}]*grid-template-columns: repeat\(3, minmax\(0, 1fr\)\);/s);
  assert.match(css, /\.compact-route-photo\s*\{[^}]*aspect-ratio: 16 \/ 10;/s);
  assert.match(css, /\.route-detail-overlay\s*\{[^}]*position: fixed;/s);
  assert.match(css, /\.route-detail-dialog\s*\{[^}]*max-height: min\(92dvh, 880px\);/s);
  assert.match(css, /\.route-detail-close\s*\{[^}]*width: 48px;[^}]*height: 48px;/s);
  assert.match(css, /@media \(max-width: 900px\)[\s\S]*?\.compact-route-grid\s*\{[^}]*grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/s);
  assert.match(css, /@media \(max-width: 640px\)[\s\S]*?\.compact-route-grid\s*\{[^}]*grid-template-columns: 1fr;/s);
  assert.match(css, /\.live-link-list/);
  assert.match(css, /\.footer-signoff/);
  assert.match(css, /\.quest-hero h1\s*\{[^}]*font-size: clamp\(50px, 16vw, 64px\);[^}]*transform-origin: left center;/s);
  assert.match(css, /\.quest-hero-card\s*\{[^}]*width: min\(calc\(100% - 16px\), 330px\);[^}]*transform: rotate\(1\.5deg\);/s);
  assert.match(css, /\.backpack-checklist/);
  assert.match(css, /\.basecamp-escapes/);
  assert.match(css, /\.morning-runs/);
  assert.match(css, /\.morning-run-card/);
  assert.match(css, /\.map-symbol\.run-hilly/);
  assert.match(css, /\.weather-widget-details-shell\s*\{[^}]*grid-template-rows: 0fr;[^}]*opacity: 0;/s);
  assert.match(css, /\.weather-widget-details-shell\[data-open="true"\]\s*\{[^}]*grid-template-rows: 1fr;[^}]*opacity: 1;/s);
  assert.match(css, /\.escape-filters/);
  assert.match(data, /Wikiloc · family track/);
  assert.match(data, /Gran Encantat/);
  assert.match(data, /Audèth steps to Pònt d’Arròs/);
  const morningRunBlock = data.match(/export const morningRuns:[\s\S]*?= \[([\s\S]*?)\n\];\n\nexport const usefulPlaces/)?.[1] ?? "";
  assert.equal((morningRunBlock.match(/\n {4}id: "/g) ?? []).length, 7);
  assert.match(morningRunBlock, /distance: 11\.66/);
  assert.match(morningRunBlock, /climb: 393/);
  assert.match(morningRunBlock, /Planned loop · two verified paths/);
  assert.match(data, /Verneda restaurant & pool terrace/);
  assert.match(data, /Mercadona Vielha/);
});
