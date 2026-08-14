export type WeatherLanguage = "es" | "en";

export const FORECAST_TIME_ZONE = "Europe/Madrid";
export const WEATHER_CACHE_KEY = "verneda-weather-v1";
export const WEATHER_CACHE_TTL_MS = 30 * 60 * 1000;
export const HIKING_HOURS = [6, 8, 10, 12, 14, 16, 18, 20] as const;

export const WEATHER_LINKS = {
  openMeteo: "https://open-meteo.com/en/docs",
  openMeteoLicence: "https://open-meteo.com/en/license",
  aemetTown: "https://www.aemet.es/es/eltiempo/prediccion/municipios/vielha-e-mijaran-id25243",
  aemetMountain: "https://www.aemet.es/es/eltiempo/prediccion/montana?p=cat1",
  aemetWarnings: "https://www.aemet.es/es/eltiempo/prediccion/avisos?k=cat",
  meteocatPyrenees: "https://www.meteo.cat/prediccio/pirineu",
  meteocatWarnings: "https://www.meteo.cat/wpweb/divulgacio/la-prediccio-meteorologica/situacio-meteorologica-de-perill/",
} as const;

export type ForecastHour = {
  time: string;
  hour: number;
  temperature: number;
  apparentTemperature: number;
  weatherCode: number;
  rainProbability: number;
  precipitation: number;
  windSpeed: number;
  windGust: number | null;
  uvIndex: number | null;
};

export type ForecastDay = {
  date: string;
  weatherCode: number;
  temperatureMax: number;
  temperatureMin: number;
  rainProbability: number;
  precipitation: number;
  windSpeedMax: number;
  windGustMax: number | null;
  uvIndexMax: number | null;
  hours: ForecastHour[];
};

export type CurrentForecast = {
  time: string;
  temperature: number;
  apparentTemperature: number;
  weatherCode: number;
  precipitation: number;
  windSpeed: number;
  windGust: number | null;
};

export type WeatherForecast = {
  fetchedAt: string;
  timezone: string;
  current: CurrentForecast;
  days: ForecastDay[];
};

export type WeatherViewMode = "loading" | "ready" | "error";

type FetchLike = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;
type UnknownRecord = Record<string, unknown>;

function asRecord(value: unknown, label: string): UnknownRecord {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`Missing ${label}`);
  return value as UnknownRecord;
}

function asString(value: unknown, label: string): string {
  if (typeof value !== "string") throw new Error(`Invalid ${label}`);
  return value;
}

function asNumber(value: unknown, label: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(`Invalid ${label}`);
  return value;
}

function asOptionalNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function asArray(value: unknown, label: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`Invalid ${label}`);
  return value;
}

function numberAt(values: unknown[], index: number, label: string): number {
  return asNumber(values[index], `${label}[${index}]`);
}

function optionalNumberAt(values: unknown[] | null, index: number): number | null {
  return values ? asOptionalNumber(values[index]) : null;
}

function optionalArray(record: UnknownRecord, key: string): unknown[] | null {
  return Array.isArray(record[key]) ? record[key] as unknown[] : null;
}

export function windyUrl(latitude: number, longitude: number): string {
  const lat = latitude.toFixed(4);
  const lng = longitude.toFixed(4);
  return `https://www.windy.com/${lat}/${lng}?${lat},${lng},11`;
}

export function buildForecastUrl(latitude: number, longitude: number): string {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set("timezone", FORECAST_TIME_ZONE);
  url.searchParams.set("forecast_days", "3");
  url.searchParams.set("temperature_unit", "celsius");
  url.searchParams.set("wind_speed_unit", "kmh");
  url.searchParams.set("precipitation_unit", "mm");
  url.searchParams.set("current", [
    "temperature_2m",
    "apparent_temperature",
    "weather_code",
    "precipitation",
    "wind_speed_10m",
    "wind_gusts_10m",
  ].join(","));
  url.searchParams.set("daily", [
    "weather_code",
    "temperature_2m_max",
    "temperature_2m_min",
    "precipitation_probability_max",
    "precipitation_sum",
    "wind_speed_10m_max",
    "wind_gusts_10m_max",
    "uv_index_max",
  ].join(","));
  url.searchParams.set("hourly", [
    "temperature_2m",
    "apparent_temperature",
    "weather_code",
    "precipitation_probability",
    "precipitation",
    "wind_speed_10m",
    "wind_gusts_10m",
    "uv_index",
  ].join(","));
  return url.toString();
}

export function isHikingWindowTime(time: string): boolean {
  const hour = Number(time.slice(11, 13));
  return HIKING_HOURS.includes(hour as (typeof HIKING_HOURS)[number]);
}

export function filterHikingWindow<T extends { time: string }>(hours: T[]): T[] {
  return hours.filter((hour) => isHikingWindowTime(hour.time));
}

export function groupHikingHoursByDate(hours: ForecastHour[]): Map<string, ForecastHour[]> {
  const grouped = new Map<string, ForecastHour[]>();
  for (const hour of filterHikingWindow(hours)) {
    const date = hour.time.slice(0, 10);
    grouped.set(date, [...(grouped.get(date) ?? []), hour]);
  }
  return grouped;
}

export function parseForecastResponse(input: unknown, fetchedAt = new Date().toISOString()): WeatherForecast {
  const root = asRecord(input, "forecast response");
  const current = asRecord(root.current, "current forecast");
  const daily = asRecord(root.daily, "daily forecast");
  const hourly = asRecord(root.hourly, "hourly forecast");

  const hourlyTimes = asArray(hourly.time, "hourly.time");
  const hourlyTemperature = asArray(hourly.temperature_2m, "hourly.temperature_2m");
  const hourlyApparent = asArray(hourly.apparent_temperature, "hourly.apparent_temperature");
  const hourlyCodes = asArray(hourly.weather_code, "hourly.weather_code");
  const hourlyRainProbability = asArray(hourly.precipitation_probability, "hourly.precipitation_probability");
  const hourlyPrecipitation = asArray(hourly.precipitation, "hourly.precipitation");
  const hourlyWind = asArray(hourly.wind_speed_10m, "hourly.wind_speed_10m");
  const hourlyGusts = optionalArray(hourly, "wind_gusts_10m");
  const hourlyUv = optionalArray(hourly, "uv_index");

  const allHours: ForecastHour[] = hourlyTimes.map((value, index) => {
    const time = asString(value, `hourly.time[${index}]`);
    return {
      time,
      hour: Number(time.slice(11, 13)),
      temperature: numberAt(hourlyTemperature, index, "hourly.temperature_2m"),
      apparentTemperature: numberAt(hourlyApparent, index, "hourly.apparent_temperature"),
      weatherCode: numberAt(hourlyCodes, index, "hourly.weather_code"),
      rainProbability: numberAt(hourlyRainProbability, index, "hourly.precipitation_probability"),
      precipitation: numberAt(hourlyPrecipitation, index, "hourly.precipitation"),
      windSpeed: numberAt(hourlyWind, index, "hourly.wind_speed_10m"),
      windGust: optionalNumberAt(hourlyGusts, index),
      uvIndex: optionalNumberAt(hourlyUv, index),
    };
  });
  const groupedHours = groupHikingHoursByDate(allHours);

  const dates = asArray(daily.time, "daily.time").slice(0, 3).map((value, index) => asString(value, `daily.time[${index}]`));
  if (dates.length !== 3) throw new Error("Forecast must contain three days");

  const dailyCodes = asArray(daily.weather_code, "daily.weather_code");
  const dailyMax = asArray(daily.temperature_2m_max, "daily.temperature_2m_max");
  const dailyMin = asArray(daily.temperature_2m_min, "daily.temperature_2m_min");
  const dailyRainProbability = asArray(daily.precipitation_probability_max, "daily.precipitation_probability_max");
  const dailyPrecipitation = asArray(daily.precipitation_sum, "daily.precipitation_sum");
  const dailyWind = asArray(daily.wind_speed_10m_max, "daily.wind_speed_10m_max");
  const dailyGusts = optionalArray(daily, "wind_gusts_10m_max");
  const dailyUv = optionalArray(daily, "uv_index_max");

  return {
    fetchedAt,
    timezone: typeof root.timezone === "string" ? root.timezone : FORECAST_TIME_ZONE,
    current: {
      time: asString(current.time, "current.time"),
      temperature: asNumber(current.temperature_2m, "current.temperature_2m"),
      apparentTemperature: asNumber(current.apparent_temperature, "current.apparent_temperature"),
      weatherCode: asNumber(current.weather_code, "current.weather_code"),
      precipitation: asNumber(current.precipitation, "current.precipitation"),
      windSpeed: asNumber(current.wind_speed_10m, "current.wind_speed_10m"),
      windGust: asOptionalNumber(current.wind_gusts_10m),
    },
    days: dates.map((date, index) => ({
      date,
      weatherCode: numberAt(dailyCodes, index, "daily.weather_code"),
      temperatureMax: numberAt(dailyMax, index, "daily.temperature_2m_max"),
      temperatureMin: numberAt(dailyMin, index, "daily.temperature_2m_min"),
      rainProbability: numberAt(dailyRainProbability, index, "daily.precipitation_probability_max"),
      precipitation: numberAt(dailyPrecipitation, index, "daily.precipitation_sum"),
      windSpeedMax: numberAt(dailyWind, index, "daily.wind_speed_10m_max"),
      windGustMax: optionalNumberAt(dailyGusts, index),
      uvIndexMax: optionalNumberAt(dailyUv, index),
      hours: groupedHours.get(date) ?? [],
    })),
  };
}

export async function fetchWeatherForecast(
  fetcher: FetchLike,
  latitude: number,
  longitude: number,
  fetchedAt = new Date().toISOString(),
): Promise<WeatherForecast> {
  const response = await fetcher(buildForecastUrl(latitude, longitude), {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`Weather request failed with ${response.status}`);
  return parseForecastResponse(await response.json(), fetchedAt);
}

export function readCachedForecast(raw: string | null): WeatherForecast | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as WeatherForecast;
    if (!parsed || typeof parsed.fetchedAt !== "string" || !Array.isArray(parsed.days) || parsed.days.length !== 3) return null;
    if (!parsed.current || typeof parsed.current.temperature !== "number") return null;
    if (parsed.days.some((day) => !day || typeof day.date !== "string" || !Array.isArray(day.hours))) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function getWeatherViewMode(input: { forecast: WeatherForecast | null; loading: boolean; error: boolean }): WeatherViewMode {
  if (input.forecast) return "ready";
  if (input.loading) return "loading";
  return input.error ? "error" : "loading";
}

export function formatForecastDate(date: string, language: WeatherLanguage): string {
  return new Intl.DateTimeFormat(language === "es" ? "es-ES" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: FORECAST_TIME_ZONE,
  }).format(new Date(`${date}T12:00:00Z`)).replace(/\.$/, "");
}

export function formatForecastTimestamp(timestamp: string, language: WeatherLanguage): string {
  return new Intl.DateTimeFormat(language === "es" ? "es-ES" : "en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: FORECAST_TIME_ZONE,
  }).format(new Date(timestamp)).replace(/\.$/, "");
}

export function formatForecastHour(time: string): string {
  return `${time.slice(11, 13)}:00`;
}

export function weatherIcon(code: number): string {
  if (code === 0) return "☀️";
  if (code <= 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 57) return "🌦️";
  if (code >= 61 && code <= 67) return "🌧️";
  if (code >= 71 && code <= 77) return "🌨️";
  if (code >= 80 && code <= 82) return "🌦️";
  if (code >= 85 && code <= 86) return "🌨️";
  if (code >= 95) return "⛈️";
  return "🌥️";
}

export function weatherDescription(code: number, language: WeatherLanguage): string {
  if (code === 0) return language === "es" ? "Despejado" : "Clear";
  if (code <= 2) return language === "es" ? "Algunas nubes" : "Some cloud";
  if (code === 3) return language === "es" ? "Cubierto" : "Overcast";
  if (code === 45 || code === 48) return language === "es" ? "Niebla" : "Fog";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return language === "es" ? "Lluvia posible" : "Possible rain";
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return language === "es" ? "Nieve posible" : "Possible snow";
  if (code >= 95) return language === "es" ? "Tormenta posible" : "Possible storm";
  return language === "es" ? "Cielo variable" : "Changeable sky";
}

function max(values: number[]): number {
  return values.length ? Math.max(...values) : 0;
}

export function planningNote(day: ForecastDay, language: WeatherLanguage): string {
  const early = day.hours.filter((hour) => hour.hour <= 12);
  const later = day.hours.filter((hour) => hour.hour >= 14);
  const earlyRain = max(early.map((hour) => hour.rainProbability));
  const laterRain = max(later.map((hour) => hour.rainProbability));
  const earlyFeels = early.map((hour) => hour.apparentTemperature);

  if (laterRain >= 45 && laterRain >= earlyRain + 15) return language === "es" ? "Puede llover después de comer" : "Rain may arrive after lunch";
  if (earlyFeels.length && Math.min(...earlyFeels) <= 12) return language === "es" ? "Más fresco por la mañana" : "A cooler start to the morning";
  if (earlyRain <= 20 && laterRain >= 30) return language === "es" ? "Buen margen seco temprano" : "A better dry window early";
  if ((day.windGustMax ?? day.windSpeedMax) >= 40) return language === "es" ? "Puede soplar algo de viento" : "It may get a little windy";
  if ((day.uvIndexMax ?? 0) >= 6) return language === "es" ? "El sol puede apretar a mediodía" : "The midday sun may feel strong";
  if (day.rainProbability <= 20) return language === "es" ? "Parece más estable a primera hora" : "Early hours look steadier";
  return language === "es" ? "Mejor decidirlo esa mañana" : "Worth deciding that morning";
}
