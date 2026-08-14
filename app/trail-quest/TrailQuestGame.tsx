"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { hikes } from "../data";
import { localizeHike } from "../i18n-data";
import { useLanguage, type Language } from "../i18n";
import { mazeMissions, say, trailTools, type MazeDiscovery, type ToolKey, type Words } from "./maze-data";
import {
  createTrailMaze,
  difficultySettings,
  findMazePath,
  keyPoint,
  mazeDistances,
  pointKey,
  seedFrom,
  traceMazeCorridor,
  type MazeDirection,
  type MazeDifficulty,
  type Point,
} from "./maze-engine";

type GameModal =
  | { type: "discovery"; discovery: MazeDiscovery }
  | { type: "trap"; trapIndex: number }
  | { type: "finish" }
  | null;
type MovementControl = "tap" | "swipe" | "both";
type SwipeStart = {
  pointerId: number;
  x: number;
  y: number;
  handled: boolean;
};
type ExplorerProfile = {
  id: string;
  face: string;
  hat: "cap" | "sunhat" | "beanie" | "ranger";
  hatColor: string;
  jacketColor: string;
  gear: string;
  badge: string;
  en: string;
  es: string;
};

const storageKey = "verneda-trail-maze-v3";
const swipeThreshold = 24;
const mazeStepDuration = 210;
const swipeDirections: MazeDirection[] = ["up", "right", "down", "left"];
const swipeArrows: Record<MazeDirection, string> = { up: "↑", right: "→", down: "↓", left: "←" };
const avatars = [
  { id: "gem-scout", face: "🧒🏻", hat: "cap", hatColor: "#2f75a8", jacketColor: "#ee7048", gear: "🔭", badge: "💎", en: "Gem scout with a cap and telescope", es: "Explorador de gemas con gorra y telescopio" },
  { id: "map-ranger", face: "👧🏽", hat: "sunhat", hatColor: "#e1aa36", jacketColor: "#3ca56d", gear: "🗺️", badge: "★", en: "Trail ranger with a sun hat and map", es: "Guardabosques con sombrero y mapa" },
  { id: "nature-detective", face: "🧒🏿", hat: "beanie", hatColor: "#df654c", jacketColor: "#377fa3", gear: "🔎", badge: "◆", en: "Nature detective with a beanie and magnifier", es: "Detective de naturaleza con gorro y lupa" },
  { id: "peak-finder", face: "👦🏼", hat: "ranger", hatColor: "#507b4b", jacketColor: "#d18b32", gear: "📷", badge: "✦", en: "Peak finder with a ranger hat and camera", es: "Buscador de cumbres con sombrero y cámara" },
] satisfies ExplorerProfile[];
const trapStories: { icon: string; title: Words; text: Words }[] = [
  { icon: "🌿", title: { en: "A bramble dead end!", es: "¡Las zarzas cortan el paso!" }, text: { en: "This little path disappears into prickly bushes. Back to the flag and try another way.", es: "Este camino desaparece entre arbustos con pinchos. Vuelve a la bandera y prueba por otro lado." } },
  { icon: "🌧️", title: { en: "A cloud hid the path!", es: "¡Una nube tapa el camino!" }, text: { en: "This turn is not the way through. Back to the flag and have another go.", es: "Por este giro no se llega. Vuelve a la bandera y prueba de nuevo." } },
  { icon: "🐐", title: { en: "That one is for the goats!", es: "¡Ese camino es para las cabras!" }, text: { en: "Goats can use tiny tracks that are not family trails. Let’s go back to the proper path.", es: "Las cabras pasan por sitios que no son caminos familiares. Vuelve y busca el sendero bueno." } },
  { icon: "🦊", title: { en: "A fox borrowed this path!", es: "¡Un zorro tomó prestado este camino!" }, text: { en: "The paw prints turn away from camp. Hop back to your last flag and choose again.", es: "Las huellas se alejan del campamento. Vuelve a tu última bandera y elige otra vez." } },
  { icon: "💦", title: { en: "Splashy boots!", es: "¡Botas chapoteadas!" }, text: { en: "This puddly shortcut ends here. Dry off at your last flag and try the other branch.", es: "Este atajo con charcos termina aquí. Sécate en la última bandera y prueba otro ramal." } },
  { icon: "🪨", title: { en: "A boulder says no!", es: "¡La roca dice que no!" }, text: { en: "A giant rock blocks this pretend trail. Your checkpoint is still safe.", es: "Una roca gigante bloquea este camino de mentira. Tu punto de control sigue a salvo." } },
];

function playChime(kind: "discovery" | "wrong" | "finish", enabled: boolean, existingContext?: AudioContext | null) {
  if (!enabled || !("AudioContext" in window)) return;
  const context = existingContext ?? new AudioContext();
  const closeAfterPlaying = !existingContext;
  const notes = kind === "discovery" ? [523, 659, 784] : kind === "finish" ? [392, 523, 659, 784] : [220, 156];
  notes.forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = kind === "wrong" ? "triangle" : "sine";
    oscillator.frequency.setValueAtTime(frequency, context.currentTime + index * 0.11);
    gain.gain.setValueAtTime(0.0001, context.currentTime + index * 0.11);
    gain.gain.exponentialRampToValueAtTime(kind === "wrong" ? 0.08 : 0.12, context.currentTime + index * 0.11 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + index * 0.11 + 0.24);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(context.currentTime + index * 0.11);
    oscillator.stop(context.currentTime + index * 0.11 + 0.26);
  });
  if (closeAfterPlaying) window.setTimeout(() => void context.close(), 900);
}

function speak(copy: string, language: Language, onDone?: () => void) {
  if (!("speechSynthesis" in window)) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(copy);
  utterance.lang = language === "es" ? "es-ES" : "en-GB";
  utterance.rate = 0.84;
  utterance.pitch = 1.08;
  utterance.onend = () => onDone?.();
  utterance.onerror = () => onDone?.();
  window.speechSynthesis.speak(utterance);
  return true;
}

function ExplorerAvatar({ profile, className = "" }: { profile: ExplorerProfile; className?: string }) {
  return (
    <span
      className={`explorer-character explorer-${profile.hat} ${className}`}
      style={{ "--explorer-hat": profile.hatColor, "--explorer-jacket": profile.jacketColor } as CSSProperties}
    >
      <i className="explorer-pack" aria-hidden="true">🎒</i>
      <i className="explorer-face" aria-hidden="true">{profile.face}</i>
      <i className="explorer-headwear" aria-hidden="true" />
      <i className="explorer-scarf" aria-hidden="true" />
      <i className="explorer-gear" aria-hidden="true">{profile.gear}</i>
      <i className="explorer-gem" aria-hidden="true">{profile.badge}</i>
    </span>
  );
}

export default function TrailQuestGame() {
  const { language } = useLanguage();
  const [selectedId, setSelectedId] = useState(mazeMissions[0].hikeId);
  const mission = mazeMissions.find((item) => item.hikeId === selectedId) ?? mazeMissions[0];
  const routeIndex = Math.max(0, mazeMissions.indexOf(mission));
  const sourceHike = hikes.find((item) => item.id === mission.hikeId)!;
  const hike = localizeHike(sourceHike, language);
  const [difficulty, setDifficulty] = useState<MazeDifficulty>("adventurer");
  const maze = useMemo(() => createTrailMaze(mission.hikeId, difficulty, routeIndex), [difficulty, mission.hikeId, routeIndex]);
  const activeDiscoveries = useMemo(() => mission.discoveries.slice(0, maze.discoveries.size), [maze.discoveries.size, mission.discoveries]);
  const [position, setPosition] = useState<Point>(maze.start);
  const [visited, setVisited] = useState<string[]>([pointKey(maze.start)]);
  const [collected, setCollected] = useState<string[]>([]);
  const [completed, setCompleted] = useState<string[]>([]);
  const [rangerName, setRangerName] = useState("");
  const [avatar, setAvatar] = useState(avatars[0].id);
  const [soundOn, setSoundOn] = useState(true);
  const [movementControl, setMovementControl] = useState<MovementControl>("both");
  const [hydrated, setHydrated] = useState(false);
  const [moving, setMoving] = useState(false);
  const [isFullscreenMaze, setIsFullscreenMaze] = useState(false);
  const [wrongMove, setWrongMove] = useState(false);
  const [recovering, setRecovering] = useState(false);
  const [gestureActive, setGestureActive] = useState(false);
  const [swipeFeedback, setSwipeFeedback] = useState<{ direction: MazeDirection; id: number } | null>(null);
  const [triggeredTraps, setTriggeredTraps] = useState<string[]>([]);
  const [checkpointKey, setCheckpointKey] = useState(pointKey(maze.start));
  const [modal, setModal] = useState<GameModal>(null);
  const [isReading, setIsReading] = useState(false);
  const [focusedTool, setFocusedTool] = useState<ToolKey | null>(null);
  const [passportMessage, setPassportMessage] = useState("");
  const [status, setStatus] = useState(language === "es" ? "Puedes tocar un camino o deslizar al explorador." : "You can tap a trail or swipe the explorer.");
  const moveTimer = useRef<number | null>(null);
  const recoveryTimer = useRef<number | null>(null);
  const swipeFeedbackTimer = useRef<number | null>(null);
  const swipeStart = useRef<SwipeStart | null>(null);
  const suppressTapUntil = useRef(0);
  const audioContext = useRef<AudioContext | null>(null);
  const boardScroller = useRef<HTMLDivElement | null>(null);
  const currentTile = useRef<HTMLButtonElement | null>(null);

  const missionPack = useMemo(() => {
    const result: ToolKey[] = ["map", "binoculars", "torch"];
    activeDiscoveries.forEach((item) => { if (!result.includes(item.tool)) result.push(item.tool); });
    (["water", "snack"] satisfies ToolKey[]).forEach((item) => { if (!result.includes(item)) result.push(item); });
    return result;
  }, [activeDiscoveries]);

  const distanceFromHere = useMemo(() => mazeDistances(maze.path, pointKey(position)), [maze, position]);
  const mapTargetKey = useMemo(() => {
    const uncollected = [...maze.discoveries.entries()]
      .filter(([, index]) => activeDiscoveries[index] && !collected.includes(activeDiscoveries[index].id))
      .map(([key]) => key)
      .sort((a, b) => (distanceFromHere.get(a) ?? Infinity) - (distanceFromHere.get(b) ?? Infinity));
    return uncollected[0] ?? pointKey(maze.end);
  }, [activeDiscoveries, collected, distanceFromHere, maze.discoveries, maze.end]);
  const routeFromHere = useMemo(
    () => findMazePath(maze.path, pointKey(position), mapTargetKey),
    [mapTargetKey, maze.path, position],
  );
  const mapHintKeys = useMemo(
    () => new Set(focusedTool === "map" ? routeFromHere.slice(1, difficultySettings[difficulty].mapHints + 1) : []),
    [difficulty, focusedTool, routeFromHere],
  );
  const revealedDiscoveryKeys = useMemo(() => {
    const result = new Set<string>();
    if (!focusedTool) return result;
    for (const [key, index] of maze.discoveries) {
      const discovery = activeDiscoveries[index];
      if (!discovery || collected.includes(discovery.id)) continue;
      if (focusedTool === "binoculars" && ["viewpoint", "animal", "lake"].includes(discovery.type)) result.add(key);
      if (focusedTool === "torch" && ["cave", "mine"].includes(discovery.type)) result.add(key);
      if (focusedTool === "magnifier" && (distanceFromHere.get(key) ?? Infinity) <= 5) result.add(key);
    }
    return result;
  }, [activeDiscoveries, collected, distanceFromHere, focusedTool, maze.discoveries]);
  const revealedTrapKeys = useMemo(() => {
    if (focusedTool !== "torch") return new Set<string>();
    return new Set([...maze.traps.keys()].filter((key) => (distanceFromHere.get(key) ?? Infinity) <= 5));
  }, [distanceFromHere, focusedTool, maze.traps]);
  const corridorStopKeys = useMemo(() => {
    const result = new Set<string>([...maze.traps.keys(), pointKey(maze.end)]);
    for (const [key, index] of maze.discoveries) {
      const discovery = activeDiscoveries[index];
      if (discovery && !collected.includes(discovery.id)) result.add(key);
    }
    return result;
  }, [activeDiscoveries, collected, maze.discoveries, maze.end, maze.traps]);
  const directionRuns = useMemo(() => {
    const result = {} as Record<MazeDirection, Point[]>;
    swipeDirections.forEach((direction) => {
      result[direction] = traceMazeCorridor(maze.path, position, direction, corridorStopKeys);
    });
    return result;
  }, [corridorStopKeys, maze.path, position]);
  const tappableDirections = useMemo(() => {
    const result = new Map<string, MazeDirection>();
    swipeDirections.forEach((direction) => {
      directionRuns[direction].forEach((point) => result.set(pointKey(point), direction));
    });
    return result;
  }, [directionRuns]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? "{}") as { completed?: string[]; rangerName?: string; avatar?: string; soundOn?: boolean; difficulty?: MazeDifficulty; movementControl?: MovementControl };
        if (saved.completed) setCompleted(saved.completed.filter((id) => mazeMissions.some((item) => item.hikeId === id)));
        if (saved.rangerName) setRangerName(saved.rangerName);
        if (saved.avatar) {
          const savedExplorer = avatars.find((item) => item.id === saved.avatar || item.face === saved.avatar);
          if (savedExplorer) setAvatar(savedExplorer.id);
        }
        if (typeof saved.soundOn === "boolean") setSoundOn(saved.soundOn);
        if (saved.movementControl && ["tap", "swipe", "both"].includes(saved.movementControl)) setMovementControl(saved.movementControl);
        if (saved.difficulty && ["easy", "adventurer", "explorer"].includes(saved.difficulty)) {
          const savedMaze = createTrailMaze(mazeMissions[0].hikeId, saved.difficulty, 0);
          setDifficulty(saved.difficulty);
          setPosition(savedMaze.start);
          setVisited([pointKey(savedMaze.start)]);
          setCheckpointKey(pointKey(savedMaze.start));
        }
      } catch {
        // A new local passport is safer than blocking play on invalid saved data.
      }
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(storageKey, JSON.stringify({ completed, rangerName, avatar, soundOn, difficulty, movementControl }));
  }, [avatar, completed, difficulty, hydrated, movementControl, rangerName, soundOn]);

  useEffect(() => {
    const scroller = boardScroller.current;
    const tile = currentTile.current;
    if (!scroller || !tile) return;
    let resizeFrame = 0;
    const centerExplorer = (behavior: ScrollBehavior) => {
      const currentScroller = boardScroller.current;
      const current = currentTile.current;
      if (!currentScroller || !current) return;
      const left = current.offsetLeft - currentScroller.clientWidth / 2 + current.clientWidth / 2;
      const top = current.offsetTop - currentScroller.clientHeight / 2 + current.clientHeight / 2;
      currentScroller.scrollTo({
        left: Math.max(0, left),
        top: isFullscreenMaze ? Math.max(0, top) : currentScroller.scrollTop,
        behavior,
      });
    };
    centerExplorer(moving || recovering ? "smooth" : "auto");

    if (!isFullscreenMaze) return;
    const recenterAfterResize = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => centerExplorer("auto"));
    };
    window.addEventListener("resize", recenterAfterResize);
    const observer = new ResizeObserver(recenterAfterResize);
    observer.observe(scroller);
    return () => {
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", recenterAfterResize);
      observer.disconnect();
    };
  }, [isFullscreenMaze, moving, position, recovering]);

  useEffect(() => {
    document.body.classList.toggle("maze-fullscreen-open", isFullscreenMaze);
    return () => document.body.classList.remove("maze-fullscreen-open");
  }, [isFullscreenMaze]);

  useEffect(() => () => {
    if (moveTimer.current) window.clearTimeout(moveTimer.current);
    if (recoveryTimer.current) window.clearTimeout(recoveryTimer.current);
    if (swipeFeedbackTimer.current) window.clearTimeout(swipeFeedbackTimer.current);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const context = audioContext.current;
    audioContext.current = null;
    if (context && context.state !== "closed") void context.close().catch(() => undefined);
  }, []);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (modal?.type === "discovery") {
          if ("speechSynthesis" in window) window.speechSynthesis.cancel();
          setIsReading(false);
          setModal(null);
        } else if (isFullscreenMaze) {
          setIsFullscreenMaze(false);
        }
      }
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isFullscreenMaze, modal]);

  function resetMaze() {
    if (moveTimer.current) window.clearTimeout(moveTimer.current);
    if (swipeFeedbackTimer.current) window.clearTimeout(swipeFeedbackTimer.current);
    swipeStart.current = null;
    setPosition(maze.start);
    setVisited([pointKey(maze.start)]);
    setCollected([]);
    setTriggeredTraps([]);
    setCheckpointKey(pointKey(maze.start));
    setMoving(false);
    setRecovering(false);
    setWrongMove(false);
    setGestureActive(false);
    setSwipeFeedback(null);
    setModal(null);
    setFocusedTool(null);
    setStatus(language === "es" ? "Nuevo intento: elige el camino desde la bandera." : "Fresh try: choose a trail from the start flag.");
  }

  function chooseMission(hikeId: string, scroll = false) {
    if (moveTimer.current) window.clearTimeout(moveTimer.current);
    if (swipeFeedbackTimer.current) window.clearTimeout(swipeFeedbackTimer.current);
    swipeStart.current = null;
    const nextMission = mazeMissions.find((item) => item.hikeId === hikeId) ?? mazeMissions[0];
    const nextIndex = Math.max(0, mazeMissions.indexOf(nextMission));
    const nextMaze = createTrailMaze(nextMission.hikeId, difficulty, nextIndex);
    setSelectedId(hikeId);
    setPosition(nextMaze.start);
    setVisited([pointKey(nextMaze.start)]);
    setCollected([]);
    setTriggeredTraps([]);
    setCheckpointKey(pointKey(nextMaze.start));
    setMoving(false);
    setRecovering(false);
    setWrongMove(false);
    setGestureActive(false);
    setSwipeFeedback(null);
    setModal(null);
    setFocusedTool(null);
    setStatus(movementControl === "tap"
      ? (language === "es" ? "Toca un tramo iluminado y avanza hasta el próximo giro." : "Tap a glowing trail and run to the next turn.")
      : movementControl === "swipe"
        ? (language === "es" ? "Desliza una vez y avanza hasta el próximo giro." : "Swipe once and run to the next turn.")
        : (language === "es" ? "Puedes tocar un camino o deslizar al explorador. Un gesto llega hasta el próximo giro." : "You can tap a trail or swipe the explorer. One gesture runs to the next turn."));
    if (scroll) window.requestAnimationFrame(() => document.getElementById("active-mission")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  function chooseDifficulty(nextDifficulty: MazeDifficulty) {
    if (nextDifficulty === difficulty) return;
    const nextMaze = createTrailMaze(mission.hikeId, nextDifficulty, routeIndex);
    setDifficulty(nextDifficulty);
    setPosition(nextMaze.start);
    setVisited([pointKey(nextMaze.start)]);
    setCollected([]);
    setTriggeredTraps([]);
    setCheckpointKey(pointKey(nextMaze.start));
    setMoving(false);
    setRecovering(false);
    setWrongMove(false);
    swipeStart.current = null;
    setGestureActive(false);
    setSwipeFeedback(null);
    setModal(null);
    setFocusedTool(null);
    setStatus(language === "es" ? "Nivel guardado. Empieza desde la bandera." : "Difficulty saved. Start at the flag.");
  }

  function surpriseMe() {
    const available = mazeMissions.filter((item) => item.hikeId !== selectedId);
    const surpriseIndex = (selectedId.length + completed.length * 7) % available.length;
    chooseMission(available[surpriseIndex].hikeId, true);
  }

  function activateAudio() {
    if (!soundOn || !("AudioContext" in window)) return null;
    if (!audioContext.current || audioContext.current.state === "closed") audioContext.current = new AudioContext();
    if (audioContext.current.state === "suspended") void audioContext.current.resume();
    return audioContext.current;
  }

  function showWrongMove() {
    setWrongMove(true);
    setStatus(language === "es" ? "Por ahí no sale ningún camino. Prueba otra dirección." : "There is no trail that way. Try another direction.");
    playChime("wrong", soundOn, activateAudio());
    window.setTimeout(() => setWrongMove(false), 430);
  }

  function activateTool(tool: ToolKey) {
    const nextTool = focusedTool === tool ? null : tool;
    setFocusedTool(nextTool);
    if (!nextTool) {
      setStatus(language === "es" ? "Herramienta guardada. Sigue explorando." : "Tool packed away. Keep exploring.");
      return;
    }
    const hints = difficultySettings[difficulty].mapHints;
    const toolMessages: Partial<Record<ToolKey, Words>> = {
      map: hints > 0
        ? { en: `The map marks your next ${hints} good step${hints === 1 ? "" : "s"}.`, es: `El mapa marca ${hints === 1 ? "tu siguiente paso bueno" : `tus ${hints} siguientes pasos buenos`}.` }
        : { en: "The map points to the next discovery, but you must choose the turns.", es: "El mapa señala el siguiente hallazgo, pero tú eliges los giros." },
      binoculars: { en: "Binoculars reveal distant lakes, animals and viewpoints.", es: "Los prismáticos descubren lagos, animales y miradores lejanos." },
      torch: { en: "The torch reveals caves and nearby trick paths.", es: "La linterna descubre cuevas y trampas cercanas." },
      magnifier: { en: "The lens reveals a nearby little discovery.", es: "La lupa descubre un pequeño hallazgo cercano." },
    };
    setStatus(toolMessages[nextTool] ? say(toolMessages[nextTool]!, language) : say(trailTools[nextTool].use, language));
  }

  function returnToCheckpoint() {
    setModal(null);
    setRecovering(true);
    setPosition(keyPoint(checkpointKey));
    setFocusedTool("map");
    setStatus(language === "es" ? "¡Fiu! Vuelves a tu última bandera. Nada se pierde." : "Phew! Back to your last flag. Nothing is lost.");
    recoveryTimer.current = window.setTimeout(() => setRecovering(false), 650);
  }

  function closeDiscovery() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setIsReading(false);
    setModal(null);
  }

  function readDiscovery(discovery: MazeDiscovery) {
    setIsReading(true);
    const started = speak(
      `${say(discovery.title, language)}. ${say(discovery.reveal, language)}. ${say(discovery.fact, language)}`,
      language,
      () => setIsReading(false),
    );
    if (!started) setIsReading(false);
  }

  function chooseMovementControl(nextControl: MovementControl) {
    setMovementControl(nextControl);
    swipeStart.current = null;
    setGestureActive(false);
    setStatus(nextControl === "tap"
      ? (language === "es" ? "Modo tocar: elige un camino iluminado y corre hasta el giro." : "Tap mode: choose a glowing trail and run to the turn.")
      : nextControl === "swipe"
        ? (language === "es" ? "Modo deslizar: un gesto te lleva hasta el próximo giro." : "Swipe mode: one gesture takes you to the next turn.")
        : (language === "es" ? "Puedes tocar un camino o deslizar al explorador. Un gesto llega hasta el próximo giro." : "You can tap a trail or swipe the explorer. One gesture runs to the next turn."));
  }

  function printPassport() {
    setPassportMessage(language === "es" ? "Preparando el pasaporte para imprimir…" : "Preparing your passport to print…");
    window.requestAnimationFrame(() => window.print());
  }

  function startFreshPassport() {
    if (completed.length > 0 && !window.confirm(language === "es" ? "¿Empezamos un pasaporte nuevo? Se borrarán las insignias de este dispositivo." : "Start a fresh passport? Badges on this device will be cleared.")) return;
    setCompleted([]);
    setRangerName("");
    setAvatar(avatars[0].id);
    chooseMission(mazeMissions[0].hikeId);
    setPassportMessage(language === "es" ? "Pasaporte nuevo listo. ¡A por la primera ruta!" : "Fresh passport ready. Let’s try the first route!");
  }

  function toggleFullscreenMaze() {
    setIsFullscreenMaze((current) => {
      const next = !current;
      setStatus(next
        ? (language === "es" ? "Pantalla de juego lista. Tu explorador queda siempre a la vista." : "Game view ready. Your explorer stays in sight.")
        : (language === "es" ? "Has vuelto a la página. El progreso sigue guardado." : "Back on the page. Your progress is still safe."));
      return next;
    });
  }

  function showSwipeConfirmation(direction: MazeDirection) {
    if (swipeFeedbackTimer.current) window.clearTimeout(swipeFeedbackTimer.current);
    setSwipeFeedback({ direction, id: Date.now() });
    swipeFeedbackTimer.current = window.setTimeout(() => setSwipeFeedback(null), 460);
  }

  function moveFromSwipe(direction: MazeDirection) {
    if (movementControl === "tap" || moving || modal) return;
    showSwipeConfirmation(direction);
    moveInDirection(direction);
  }

  function startBoardGesture(event: ReactPointerEvent<HTMLDivElement>) {
    if (movementControl === "tap" || moving || modal || (event.pointerType === "mouse" && event.button !== 0)) return;
    swipeStart.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, handled: false };
    setGestureActive(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture can fail if Safari has already cancelled the touch.
    }
  }

  function trackBoardGesture(event: ReactPointerEvent<HTMLDivElement>) {
    const gesture = swipeStart.current;
    if (!gesture || gesture.pointerId !== event.pointerId || gesture.handled) return;
    const deltaX = event.clientX - gesture.x;
    const deltaY = event.clientY - gesture.y;
    const horizontalDistance = Math.abs(deltaX);
    const verticalDistance = Math.abs(deltaY);
    const longestDistance = Math.max(horizontalDistance, verticalDistance);
    if (longestDistance < 9) return;
    suppressTapUntil.current = Date.now() + 700;
    if (event.cancelable) event.preventDefault();
    if (longestDistance < swipeThreshold || Math.abs(horizontalDistance - verticalDistance) < 4) return;

    gesture.handled = true;
    const direction: MazeDirection = horizontalDistance > verticalDistance
      ? (deltaX > 0 ? "right" : "left")
      : (deltaY > 0 ? "down" : "up");
    moveFromSwipe(direction);
  }

  function finishBoardGesture(event: ReactPointerEvent<HTMLDivElement>) {
    if (swipeStart.current?.pointerId === event.pointerId) swipeStart.current = null;
    setGestureActive(false);
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // The browser may already have released capture on pointercancel.
    }
  }

  function moveInDirection(direction: MazeDirection) {
    moveAlong(directionRuns[direction]);
  }

  function moveAlong(route: Point[]) {
    if (moving || modal) return;
    const validRoute = route.length > 0 && route.every((target, index) => {
      const previous = index === 0 ? position : route[index - 1];
      return maze.path.has(pointKey(target)) && Math.abs(previous.x - target.x) + Math.abs(previous.y - target.y) === 1;
    });
    if (!validRoute) {
      showWrongMove();
      return;
    }

    const soundContext = activateAudio();
    setMoving(true);
    setStatus(language === "es" ? "¡En marcha! Hasta el próximo giro…" : "Off we go! Running to the next turn…");

    function visitStep(index: number) {
      const target = route[index];
      const targetKey = pointKey(target);
      setPosition(target);
      setVisited((current) => current.includes(targetKey) ? current : [...current, targetKey]);
      moveTimer.current = window.setTimeout(() => {
        moveTimer.current = null;
        const trapIndex = maze.traps.get(targetKey);
        if (typeof trapIndex === "number") {
          setMoving(false);
          setTriggeredTraps((current) => current.includes(targetKey) ? current : [...current, targetKey]);
          setModal({ type: "trap", trapIndex });
          setStatus(language === "es" ? "¡Oh, no! Este camino era una trampa." : "Oh no! This path was a trap.");
          playChime("wrong", soundOn, soundContext);
          return;
        }

        const discoveryIndex = maze.discoveries.get(targetKey);
        const discovery = typeof discoveryIndex === "number" ? activeDiscoveries[discoveryIndex] : null;
        if (discovery && !collected.includes(discovery.id)) {
          setMoving(false);
          setCollected((current) => current.includes(discovery.id) ? current : [...current, discovery.id]);
          if (maze.solution.indexOf(targetKey) > maze.solution.indexOf(checkpointKey)) setCheckpointKey(targetKey);
          setFocusedTool(discovery.tool);
          setModal({ type: "discovery", discovery });
          setStatus(language === "es" ? `¡Has descubierto ${say(discovery.title, language)}!` : `You discovered ${say(discovery.title, language)}!`);
          playChime("discovery", soundOn, soundContext);
          return;
        }

        if (targetKey === pointKey(maze.end)) {
          setMoving(false);
          if (collected.length < activeDiscoveries.length) {
            const left = activeDiscoveries.length - collected.length;
            setFocusedTool("map");
            setStatus(language === "es" ? `¡Casi! Faltan ${left} hallazgo${left === 1 ? "" : "s"}. El mapa te ayuda a volver.` : `Almost! ${left} discover${left === 1 ? "y is" : "ies are"} still hidden. Use the map to go back.`);
            return;
          }
          setCompleted((current) => current.includes(mission.hikeId) ? current : [...current, mission.hikeId]);
          setModal({ type: "finish" });
          setStatus(language === "es" ? "¡Laberinto completado!" : "Maze complete!");
          playChime("finish", soundOn, soundContext);
          return;
        }

        if (index < route.length - 1) {
          visitStep(index + 1);
          return;
        }

        setMoving(false);
        setStatus(language === "es" ? "¡Llegaste al giro! Elige por dónde seguir." : "You reached the turn! Choose where to go next.");
      }, mazeStepDuration);
    }

    visitStep(0);
  }

  const selectedExplorer = avatars.find((item) => item.id === avatar) ?? avatars[0];
  const passportTitle = rangerName.trim()
    ? (language === "es" ? `Pasaporte de ${rangerName.trim()}` : `${rangerName.trim()}’s passport`)
    : (language === "es" ? "Mi pasaporte de laberintos" : "My maze passport");

  return (
    <>
      <section className="quest-game-intro maze-game-intro shell" aria-labelledby="choose-mission-title">
        <div>
          <p className="eyebrow"><span>{language === "es" ? "Paso 1" : "Step 1"}</span> {language === "es" ? "Prepara al explorador" : "Get the explorer ready"}</p>
          <h2 id="choose-mission-title">{language === "es" ? <>Elige explorador.<br />Luego, elige ruta.</> : <>Choose an explorer.<br />Then choose a hike.</>}</h2>
          <p>{language === "es" ? "Cada ruta tiene su propio laberinto. El nombre, el personaje y las insignias se guardan solo en este dispositivo." : "Each hike has its own maze. The name, character and badges are saved only on this device."}</p>
        </div>
        <div className="ranger-name-box maze-ranger-box">
          <label htmlFor="ranger-name">{language === "es" ? "Nombre del explorador" : "Explorer’s name"} <span>({language === "es" ? "opcional" : "optional"})</span></label>
          <input id="ranger-name" value={rangerName} onChange={(event) => setRangerName(event.target.value.slice(0, 18))} placeholder={language === "es" ? "p. ej. Luna" : "e.g. Luna"} />
          <div className="avatar-picker" role="group" aria-label={language === "es" ? "Elige un personaje" : "Choose a character"}>
            {avatars.map((item) => <button type="button" key={item.id} className={avatar === item.id ? "selected" : ""} onClick={() => setAvatar(item.id)} aria-pressed={avatar === item.id} aria-label={language === "es" ? item.es : item.en}><ExplorerAvatar profile={item} /></button>)}
          </div>
          <fieldset className="maze-difficulty-picker">
            <legend><span>{language === "es" ? "PARA ADULTOS" : "FOR GROWN-UPS"}</span>{language === "es" ? "Elegid una dificultad. Se queda guardada." : "Choose a difficulty. We’ll remember it."}</legend>
            <div>
              {([
                { id: "easy", icon: "🌱", en: "Easy", es: "Fácil", noteEn: "A longer warm-up · clearer branches", noteEs: "Un buen calentamiento · giros más claros" },
                { id: "adventurer", icon: "🧭", en: "Adventurer", es: "Aventurero", noteEn: "13×13 · winding branches · recommended", noteEs: "13×13 · ramales largos · recomendado" },
                { id: "explorer", icon: "⛰️", en: "Explorer", es: "Explorador", noteEn: "Longest · many decoys · almost no clues", noteEs: "El más largo · muchos engaños · casi sin pistas" },
              ] satisfies { id: MazeDifficulty; icon: string; en: string; es: string; noteEn: string; noteEs: string }[]).map((option) => (
                <button type="button" key={option.id} className={difficulty === option.id ? "selected" : ""} onClick={() => chooseDifficulty(option.id)} aria-pressed={difficulty === option.id}>
                  <span aria-hidden="true">{option.icon}</span><strong>{language === "es" ? option.es : option.en}{option.id === "adventurer" && <b>{language === "es" ? "Por defecto" : "Default"}</b>}</strong><small>{language === "es" ? option.noteEs : option.noteEn}</small>
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </section>

      <section className="mission-picker maze-mission-picker shell" aria-label={language === "es" ? "Elige un laberinto de ruta" : "Choose a trail maze"}>
        {mazeMissions.map((item, index) => {
          const itemHike = localizeHike(hikes.find((candidate) => candidate.id === item.hikeId)!, language);
          const done = completed.includes(item.hikeId);
          return (
            <button type="button" key={item.hikeId} className={`${selectedId === item.hikeId ? "selected" : ""} ${done ? "completed" : ""}`} onClick={() => chooseMission(item.hikeId)}>
              <img src={itemHike.image.src} alt="" />
              <span className="mission-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="mission-guide" aria-hidden="true">{item.guideIcon}</span>
              <div><small>{done ? (language === "es" ? "¡Hecho!" : "Done!") : itemHike.place}</small><strong>{itemHike.name}</strong><span>{index === 0 ? (language === "es" ? `Introducción guiada · ${difficultySettings[difficulty].discoveries} hallazgos` : `Guided introduction · ${difficultySettings[difficulty].discoveries} finds`) : (language === "es" ? `${difficultySettings[difficulty].discoveries} hallazgos · reto ${index + 1}/18` : `${difficultySettings[difficulty].discoveries} finds · challenge ${index + 1}/18`)}</span></div>
              {done && <b className="mission-done" aria-label={language === "es" ? "Completado" : "Completed"}>★</b>}
            </button>
          );
        })}
        <button type="button" className="surprise-mission" onClick={surpriseMe}><span aria-hidden="true">?</span><strong>{language === "es" ? "¡Sorpréndeme!" : "Surprise me!"}</strong><small>{language === "es" ? "Elige un laberinto al azar" : "Pick a random maze"}</small></button>
      </section>

      <section className={`active-mission maze-mission effort-card-${hike.effort} ${isFullscreenMaze ? "maze-fullscreen-active" : ""}`} id="active-mission" aria-labelledby="active-mission-title" style={{ "--maze-accent": mission.accent } as CSSProperties}>
        <div className="mission-photo maze-mission-photo">
          <img src={hike.image.src} alt={hike.image.alt} />
          <div className="mission-photo-shade" />
          <span className="guide-avatar" aria-hidden="true">{mission.guideIcon}</span>
          <div><small>{language === "es" ? "Te acompaña" : "Your guide"}</small><strong>{say(mission.guide, language)}</strong></div>
          <a href={`/hikes#${hike.id}`}>{language === "es" ? "Para adultos: ver la ruta real ↗" : "For grown-ups: see the real hike ↗"}</a>
        </div>

        <div className={`mission-play maze-play ${isFullscreenMaze ? "maze-fullscreen-parent" : ""}`}>
          <div className="mission-story maze-story">
            <div className="maze-story-topline">
              <p className="eyebrow"><span>{language === "es" ? "Paso 2" : "Step 2"}</span> {language === "es" ? `Laberinto ${mazeMissions.indexOf(mission) + 1} de ${mazeMissions.length}` : `Maze ${mazeMissions.indexOf(mission) + 1} of ${mazeMissions.length}`}</p>
              <div className="maze-utility-buttons">
                <button type="button" className={soundOn ? "active" : ""} onClick={() => setSoundOn((current) => !current)} aria-pressed={soundOn}><span aria-hidden="true">{soundOn ? "🔊" : "🔇"}</span>{soundOn ? (language === "es" ? "Sonido" : "Sound") : (language === "es" ? "Silencio" : "Muted")}</button>
                <button type="button" onClick={resetMaze}><span aria-hidden="true">↻</span>{language === "es" ? "Reiniciar" : "Restart"}</button>
              </div>
            </div>
            <h2 id="active-mission-title">{say(mission.call, language)}</h2>
            <p>{say(mission.story, language)}</p>
            <p className="maze-current-difficulty"><span aria-hidden="true">{difficulty === "easy" ? "🌱" : difficulty === "adventurer" ? "🧭" : "⛰️"}</span><b>{difficulty === "easy" ? (language === "es" ? "Fácil" : "Easy") : difficulty === "adventurer" ? (language === "es" ? "Aventurero" : "Adventurer") : (language === "es" ? "Explorador" : "Explorer")}</b> · {maze.width}×{maze.height} · {maze.traps.size} {language === "es" ? "desvíos con trampa" : "trick turns"}</p>
            {routeIndex === 0 && <div className="maze-gentle-guide"><span>1 <b>👣</b>{language === "es" ? "Toca o desliza hasta el giro" : "Tap or swipe to the turn"}</span><span>2 <b>✦</b>{language === "es" ? "Encuentra una sorpresa" : "Find a surprise"}</span><span>3 <b>🚩</b>{language === "es" ? "Tu progreso queda guardado" : "Your progress is saved"}</span></div>}
          </div>

          <section className="maze-backpack" aria-labelledby="maze-backpack-title">
            <div className="maze-backpack-title"><span aria-hidden="true">🎒</span><div><small>{language === "es" ? "TU MOCHILA" : "YOUR BACKPACK"}</small><strong id="maze-backpack-title">{language === "es" ? "Estas cosas te ayudarán" : "These things will help"}</strong></div></div>
            <div className="maze-tool-row">
              {missionPack.map((toolKey) => {
                const tool = trailTools[toolKey];
                const used = activeDiscoveries.some((discovery) => discovery.tool === toolKey && collected.includes(discovery.id));
                return <button type="button" key={toolKey} className={`${used ? "used" : ""} ${focusedTool === toolKey ? "focused" : ""}`} onClick={() => activateTool(toolKey)} aria-pressed={focusedTool === toolKey}><span aria-hidden="true">{tool.icon}</span><small>{say(tool.name, language)}</small>{used && <b aria-hidden="true">✓</b>}</button>;
              })}
            </div>
            {focusedTool && <p className="maze-tool-tip" aria-live="polite"><span aria-hidden="true">{trailTools[focusedTool].icon}</span>{say(trailTools[focusedTool].use, language)}</p>}
          </section>

          <section className={`maze-board-wrap ${isFullscreenMaze ? "is-fullscreen" : ""}`} aria-labelledby="maze-instruction-title" data-fullscreen={isFullscreenMaze ? "true" : "false"}>
            <div className="maze-board-heading">
              <div><small>{language === "es" ? "DE LA BANDERA AL CAMPAMENTO" : "FROM FLAG TO CAMP"}</small><strong id="maze-instruction-title">{language === "es" ? "Un gesto, hasta el próximo giro" : "One gesture to the next turn"}</strong></div>
              <div className="maze-board-actions">
                <span><b>{collected.length}</b>/{activeDiscoveries.length} {language === "es" ? "encontrados" : "found"}</span>
                <button type="button" className="maze-fullscreen-toggle" onClick={toggleFullscreenMaze} aria-pressed={isFullscreenMaze}>
                  <span aria-hidden="true">{isFullscreenMaze ? "×" : "⛶"}</span><strong>{isFullscreenMaze ? (language === "es" ? "Salir" : "Exit") : (language === "es" ? "Jugar a pantalla completa" : "Play full screen")}</strong>
                </button>
              </div>
            </div>
            <div className="maze-movement-help">
              <p><span className="maze-four-arrows" aria-hidden="true"><i>↑</i><i>→</i><i>↓</i><i>←</i></span><strong>{language === "es" ? "Puedes tocar un camino o deslizar al explorador. Avanzará solo hasta el giro." : "You can tap a trail or swipe the explorer. They will run to the turn."}</strong></p>
              <fieldset className="maze-control-picker">
                <legend>{language === "es" ? "Cómo quieres moverte" : "How do you want to move?"}</legend>
                {([
                  { id: "tap", icon: "👆", es: "Tocar", en: "Tap" },
                  { id: "swipe", icon: "↔", es: "Deslizar", en: "Swipe" },
                  { id: "both", icon: "✥", es: "Ambos", en: "Both" },
                ] satisfies { id: MovementControl; icon: string; es: string; en: string }[]).map((control) => (
                  <button type="button" key={control.id} className={movementControl === control.id ? "selected" : ""} onClick={() => chooseMovementControl(control.id)} aria-pressed={movementControl === control.id}><span aria-hidden="true">{control.icon}</span>{language === "es" ? control.es : control.en}</button>
                ))}
              </fieldset>
            </div>
            <div className="maze-board-scroller" ref={boardScroller}>
            <div
              className={`maze-board maze-difficulty-${difficulty} ${movementControl !== "tap" ? "is-swipe-enabled" : ""} ${gestureActive ? "is-gesturing" : ""} ${moving ? "is-moving" : ""} ${recovering ? "is-recovering" : ""} ${wrongMove ? "wrong-move" : ""}`}
              style={{ "--maze-cols": maze.width, "--maze-rows": maze.height } as CSSProperties}
              role="group"
              aria-label={language === "es" ? "Laberinto interactivo. Toca un camino o desliza en cuatro direcciones." : "Interactive maze. Tap a trail or swipe in four directions."}
              data-control-mode={movementControl}
              data-position={pointKey(position)}
              onPointerDown={startBoardGesture}
              onPointerMove={trackBoardGesture}
              onPointerUp={finishBoardGesture}
              onPointerCancel={finishBoardGesture}
              onLostPointerCapture={finishBoardGesture}
            >
              {Array.from({ length: maze.width * maze.height }, (_, index) => {
                const point = { x: index % maze.width, y: Math.floor(index / maze.width) };
                const key = pointKey(point);
                const isPath = maze.path.has(key);
                if (!isPath) return <span className={`maze-wall wall-${(index + seedFrom(mission.hikeId)) % 4}`} key={key} aria-hidden="true" />;
                const discoveryIndex = maze.discoveries.get(key);
                const discovery = typeof discoveryIndex === "number" ? activeDiscoveries[discoveryIndex] : null;
                const found = discovery ? collected.includes(discovery.id) : false;
                const availableDirection = tappableDirections.get(key);
                const available = Boolean(availableDirection) && !moving && !modal;
                const isStart = key === pointKey(maze.start);
                const isEnd = key === pointKey(maze.end);
                const isCurrent = key === pointKey(position);
                const trapTriggered = triggeredTraps.includes(key);
                const trapRevealed = revealedTrapKeys.has(key);
                const trapShown = trapTriggered || trapRevealed;
                const discoveryRevealed = revealedDiscoveryKeys.has(key);
                const discoveryNearby = Boolean(discovery) && (distanceFromHere.get(key) ?? Infinity) <= (difficulty === "easy" ? 5 : difficulty === "adventurer" ? 2 : 1);
                const showDiscovery = Boolean(discovery) && (found || discoveryRevealed || discoveryNearby);
                const isCheckpoint = key === checkpointKey && key !== pointKey(maze.start);
                const label = isEnd ? (language === "es" ? "Final del laberinto" : "Maze finish")
                  : showDiscovery && discovery ? (found ? say(discovery.title, language) : (language === "es" ? "Hallazgo misterioso" : "Mystery discovery"))
                    : available ? (language === "es" ? "Tramo disponible hasta el próximo giro" : "Available trail to the next turn")
                      : (language === "es" ? "Camino" : "Trail");
                return (
                  <button type="button" key={key} ref={isCurrent ? currentTile : undefined} data-current={isCurrent ? "true" : undefined} data-run-direction={availableDirection} className={`maze-tile ${isCurrent ? "current" : ""} ${available ? "available" : ""} ${visited.includes(key) ? "visited" : ""} ${showDiscovery ? "landmark" : ""} ${found ? "found" : ""} ${isStart ? "start" : ""} ${isEnd ? "end" : ""} ${mapHintKeys.has(key) ? "map-hint" : ""} ${trapShown ? "trap-revealed" : ""}`} onClick={(event) => { if (movementControl === "swipe" || Date.now() < suppressTapUntil.current) { event.preventDefault(); return; } if (availableDirection) moveInDirection(availableDirection); else showWrongMove(); }} aria-label={label}>
                    {isStart && <span className="maze-start-flag" aria-hidden="true">⚑</span>}
                    {isEnd && <span className="maze-finish" aria-hidden="true">⛺</span>}
                    {showDiscovery && discovery && !isStart && !isEnd && <span className="maze-landmark" aria-hidden="true">{found || discoveryRevealed ? discovery.icon : "✦"}</span>}
                    {isCheckpoint && <span className="maze-checkpoint-flag" aria-hidden="true">🚩</span>}
                    {trapShown && <span className={`maze-trap-icon ${trapRevealed && !trapTriggered ? "torch-peek" : ""}`} aria-hidden="true">{trapTriggered ? trapStories[(maze.traps.get(key) ?? 0) % trapStories.length].icon : "⚠️"}</span>}
                  </button>
                );
              })}
              <span className={`maze-kid ${moving ? "walking" : ""} ${movementControl !== "tap" ? "swipe-ready" : ""}`} style={{ "--kid-left": `${((position.x + 0.5) / maze.width) * 100}%`, "--kid-top": `${((position.y + 0.5) / maze.height) * 100}%` } as CSSProperties} aria-hidden="true">
                {movementControl !== "tap" && <span className="maze-direction-hint"><i>↑</i><i>→</i><i>↓</i><i>←</i></span>}
                <ExplorerAvatar profile={selectedExplorer} className="explorer-character-maze" /><b />
                {swipeFeedback && <i key={swipeFeedback.id} className={`maze-swipe-confirm swipe-${swipeFeedback.direction}`}>{swipeArrows[swipeFeedback.direction]}</i>}
              </span>
            </div>
            </div>
            <p className="maze-status" aria-live="polite"><span aria-hidden="true">👣</span>{status}</p>
            <div className="maze-legend"><span><i className="legend-next" />{language === "es" ? "siguiente paso" : "next step"}</span><span><i className="legend-find">✦</i>{language === "es" ? "hallazgo" : "discovery"}</span><span><i className="legend-checkpoint">🚩</i>{language === "es" ? "punto guardado" : "saved checkpoint"}</span><span><i className="legend-finish">⛺</i>{language === "es" ? "final" : "finish"}</span></div>
          </section>

          <div className={`badge-reveal maze-badge ${completed.includes(mission.hikeId) ? "unlocked" : ""}`} aria-live="polite">
            <span className="badge-medal" aria-hidden="true"><i>{mission.badgeIcon}</i><b>★</b></span>
            <div><small>{completed.includes(mission.hikeId) ? (language === "es" ? "LABERINTO TERMINADO" : "MAZE FINISHED") : `${collected.length} ${language === "es" ? "DE" : "OF"} ${activeDiscoveries.length} ${language === "es" ? "ENCONTRADOS" : "FOUND"}`}</small><strong>{completed.includes(mission.hikeId) ? `${say(mission.badge, language)}!` : (language === "es" ? "Todavía queda algo por encontrar…" : "There is still something to find…")}</strong><p>{language === "es" ? "Cada hallazgo deja una bandera: si hay una trampa, vuelves allí sin perder nada." : "Each discovery leaves a flag: a trick turn sends you there without losing anything."}</p></div>
          </div>
        </div>
      </section>

      <section className="safety-spell maze-safety shell" aria-labelledby="safety-spell-title">
        <span className="safety-mascot" aria-hidden="true">🦊</span>
        <div><p className="eyebrow"><span>{language === "es" ? "Una cosa importante" : "One important thing"}</span> {language === "es" ? "Antes de salir" : "Before the hike"}</p><h2 id="safety-spell-title">{language === "es" ? <>“En el juego lo cojo.<br />Fuera, solo lo miro.”</> : <>“I collect it in the game.<br />Outside, I only look.”</>}</h2><p>{language === "es" ? "Los frutos, flores, setas, piedras y casas de animales se quedan donde están. No se prueban, arrancan, tocan ni persiguen." : "Berries, flowers, mushrooms, rocks and animal homes stay where they are. Do not taste, pick, touch or chase them."}</p></div>
        <div className="spell-actions"><span><b>👀</b> {language === "es" ? "Mirar" : "Look"}</span><span><b>👂</b> {language === "es" ? "Escuchar" : "Listen"}</span><span><b>🫶</b> {language === "es" ? "Dejarlo en su sitio" : "Leave it where it is"}</span></div>
      </section>

      <section className="passport-section maze-passport" aria-labelledby="passport-title">
        <div className="shell">
          <div className="passport-heading">
            <div><p className="eyebrow light"><span>{language === "es" ? "Paso 3" : "Step 3"}</span> {language === "es" ? "Guarda tus insignias" : "Keep your badges"}</p><h2 id="passport-title">{passportTitle}</h2></div>
            <div className="passport-progress"><strong>{completed.length}<span>/{mazeMissions.length}</span></strong><p>{language === "es" ? "laberintos resueltos" : "mazes solved"}</p></div>
          </div>
          <div className="passport-grid maze-passport-grid">
            {mazeMissions.map((item) => {
              const done = completed.includes(item.hikeId);
              const itemHike = localizeHike(hikes.find((candidate) => candidate.id === item.hikeId)!, language);
              return (
                <button type="button" key={item.hikeId} className={done ? "stamped" : ""} onClick={() => chooseMission(item.hikeId, true)}>
                  <span className="passport-stamp"><i aria-hidden="true">{done ? item.badgeIcon : "?"}</i><b>{done ? "★" : ""}</b></span>
                  <small>{itemHike.name}</small><strong>{done ? say(item.badge, language) : (language === "es" ? "Sin completar" : "Not finished yet")}</strong>
                </button>
              );
            })}
          </div>
          <div className="passport-actions">
            <button type="button" className="passport-print" onClick={printPassport}><span aria-hidden="true">🖨️</span>{language === "es" ? "Imprimir mi pasaporte" : "Print my passport"}</button>
            <button type="button" className="passport-fresh" onClick={startFreshPassport}><span aria-hidden="true">↻</span>{language === "es" ? "Empezar un pasaporte nuevo" : "Start a fresh passport"}</button>
          </div>
          {passportMessage && <p className="passport-action-status" role="status">{passportMessage}</p>}
        </div>
      </section>

      {modal?.type === "discovery" && (
        <div className="discovery-overlay maze-modal-overlay">
          <button type="button" className="discovery-backdrop" onClick={closeDiscovery} aria-label={language === "es" ? "Cerrar hallazgo" : "Close discovery"} />
          <div className="discovery-dialog maze-dialog" role="dialog" aria-modal="true" aria-labelledby="discovery-title" aria-describedby="discovery-next-step">
            <button type="button" className="discovery-close" onClick={closeDiscovery} aria-label={language === "es" ? "Cerrar hallazgo" : "Close discovery"}>×</button>
            <div className={`maze-reveal-art reveal-${modal.discovery.type}`}>
              <img src={hike.image.src} alt="" />
              <i className="maze-reveal-shade" />
              <span className="maze-reveal-tool" aria-hidden="true">{trailTools[modal.discovery.tool].icon}</span>
              <span className="maze-reveal-feature" aria-hidden="true">{modal.discovery.icon}</span>
              <span className="maze-reveal-ring" aria-hidden="true" />
              {Array.from({ length: 11 }, (_, index) => <b key={index} style={{ "--spark": index } as CSSProperties} aria-hidden="true">✦</b>)}
            </div>
            <div className="discovery-copy maze-reveal-copy">
              <div className="maze-reveal-scroll">
                <p><span>✦</span> {language === "es" ? "¡LO HAS ENCONTRADO!" : "YOU FOUND IT!"}</p>
                <h2 id="discovery-title">{say(modal.discovery.title, language)}</h2>
                <strong>{say(modal.discovery.reveal, language)}</strong>
                <div className="maze-tool-used"><span aria-hidden="true">{trailTools[modal.discovery.tool].icon}</span><p><small>{language === "es" ? "TE HA AYUDADO" : "THIS HELPED"}</small>{say(trailTools[modal.discovery.tool].name, language)}</p></div>
                <div><span aria-hidden="true">🔎</span><p><small>{language === "es" ? "PARA CONTAR EN LA RUTA" : "ONE THING TO KNOW"}</small>{say(modal.discovery.fact, language)}</p></div>
              </div>
              <div className="maze-modal-actions">
                <p id="discovery-next-step" className="maze-action-prompt"><span aria-hidden="true">👇</span>{language === "es" ? "Ahora elige una opción" : "Now choose what to do"}</p>
                <button type="button" className={`maze-read-button ${isReading ? "is-reading" : ""}`} onClick={() => readDiscovery(modal.discovery)} aria-pressed={isReading}>
                  <span className="maze-action-icon" aria-hidden="true">🔊</span>
                  <span className="maze-action-copy"><small>{language === "es" ? "OÍR LA HISTORIA" : "HEAR THE STORY"}</small><strong aria-live="polite">{isReading ? (language === "es" ? "Escuchando…" : "Listening…") : (language === "es" ? "Escuchar" : "Listen")}</strong></span>
                </button>
                <button type="button" className="maze-continue-button" onClick={closeDiscovery}>
                  <span className="maze-action-copy"><small>{language === "es" ? "VOLVER AL CAMINO" : "BACK TO THE TRAIL"}</small><strong>{language === "es" ? "Seguir jugando" : "Keep playing"}</strong></span>
                  <span className="maze-action-icon maze-action-arrow" aria-hidden="true">→</span>
                </button>
              </div>
            </div>
            <div className="discovery-confetti" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <i key={index} style={{ "--i": index } as CSSProperties}>{index % 2 ? "●" : "✦"}</i>)}</div>
          </div>
        </div>
      )}

      {modal?.type === "trap" && (() => {
        const trap = trapStories[modal.trapIndex % trapStories.length];
        return (
          <div className="discovery-overlay maze-modal-overlay maze-trap-overlay">
            <div className="maze-trap-dialog" role="alertdialog" aria-modal="true" aria-labelledby="maze-trap-title">
              <div className="maze-trap-animation" aria-hidden="true"><span className="trap-explorer"><ExplorerAvatar profile={selectedExplorer} className="explorer-character-trap" /></span><b>{trap.icon}</b><i>!</i></div>
              <p>{language === "es" ? "POR AQUÍ NO ERA" : "NOT THIS WAY"}</p>
              <h2 id="maze-trap-title">{say(trap.title, language)}</h2>
              <strong>{say(trap.text, language)}</strong>
              <span className="maze-checkpoint-note">🚩 {language === "es" ? `Tus ${collected.length} hallazgo${collected.length === 1 ? "" : "s"} están a salvo.` : `Your ${collected.length} discover${collected.length === 1 ? "y is" : "ies are"} safe.`}</span>
              <button type="button" onClick={returnToCheckpoint}><span aria-hidden="true">↩</span>{language === "es" ? "Volver a mi última bandera" : "Back to my last flag"}</button>
            </div>
          </div>
        );
      })()}

      {modal?.type === "finish" && (
        <div className="discovery-overlay maze-modal-overlay maze-finish-overlay">
          <div className="maze-finish-dialog" role="dialog" aria-modal="true" aria-labelledby="maze-finish-title">
            <div className="maze-finish-medal" aria-hidden="true"><span>{mission.badgeIcon}</span><b>★</b></div>
            <p>{language === "es" ? "¡HAS LLEGADO!" : "YOU MADE IT!"}</p>
            <h2 id="maze-finish-title">{say(mission.badge, language)}!</h2>
            <strong>{language === "es" ? `¡Muy bien${rangerName.trim() ? `, ${rangerName.trim()}` : ""}! Has reunido ${activeDiscoveries.length} hallazgos y has llegado al campamento.` : `Well done${rangerName.trim() ? `, ${rangerName.trim()}` : ""}! You found all ${activeDiscoveries.length} discoveries and reached camp.`}</strong>
            <div className="maze-finish-actions"><button type="button" onClick={resetMaze}>{language === "es" ? "Jugar otra vez" : "Play again"}</button><button type="button" onClick={surpriseMe}>{language === "es" ? "Siguiente laberinto sorpresa →" : "Next surprise maze →"}</button></div>
            <div className="maze-finish-confetti" aria-hidden="true">{Array.from({ length: 22 }, (_, index) => <i key={index} style={{ "--i": index } as CSSProperties}>{index % 3 === 0 ? "★" : index % 2 ? "●" : "✦"}</i>)}</div>
          </div>
        </div>
      )}
    </>
  );
}
