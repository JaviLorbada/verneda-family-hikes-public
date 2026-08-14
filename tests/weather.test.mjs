import assert from "node:assert/strict";
import test from "node:test";
import {
  FORECAST_TIME_ZONE,
  buildForecastUrl,
  fetchWeatherForecast,
  filterHikingWindow,
  formatForecastDate,
  formatForecastTimestamp,
  getWeatherViewMode,
  parseForecastResponse,
} from "../app/weather.ts";

function mockForecastResponse() {
  const dates = ["2026-08-09", "2026-08-10", "2026-08-11"];
  const times = dates.flatMap((date) => Array.from({ length: 24 }, (_, hour) => `${date}T${String(hour).padStart(2, "0")}:00`));
  const values = (makeValue) => times.map((_, index) => makeValue(index));

  return {
    timezone: FORECAST_TIME_ZONE,
    current: {
      time: "2026-08-09T12:00",
      temperature_2m: 22.4,
      apparent_temperature: 21.7,
      weather_code: 2,
      precipitation: 0,
      wind_speed_10m: 9.2,
      wind_gusts_10m: 17.8,
    },
    hourly: {
      time: times,
      temperature_2m: values((index) => 10 + (index % 24) / 2),
      apparent_temperature: values((index) => 9 + (index % 24) / 2),
      weather_code: values((index) => index % 24 >= 16 ? 61 : 2),
      precipitation_probability: values((index) => index % 24 >= 16 ? 55 : 10),
      precipitation: values((index) => index % 24 >= 16 ? 0.6 : 0),
      wind_speed_10m: values((index) => 8 + (index % 5)),
      wind_gusts_10m: values((index) => 14 + (index % 7)),
      uv_index: values((index) => Math.max(0, 7 - Math.abs(12 - (index % 24)))),
    },
    daily: {
      time: dates,
      weather_code: [61, 2, 3],
      temperature_2m_max: [23.6, 25.1, 21.9],
      temperature_2m_min: [9.2, 10.4, 8.7],
      precipitation_probability_max: [60, 20, 35],
      precipitation_sum: [2.8, 0, 0.9],
      wind_speed_10m_max: [18.4, 14.2, 22.5],
      wind_gusts_10m_max: [31.2, 25.8, 39.1],
      uv_index_max: [6.4, 7.1, 5.8],
    },
  };
}

test("parses current conditions and groups exactly three forecast days", () => {
  const forecast = parseForecastResponse(mockForecastResponse(), "2026-08-09T04:30:00Z");

  assert.equal(forecast.timezone, "Europe/Madrid");
  assert.equal(forecast.current.temperature, 22.4);
  assert.equal(forecast.current.apparentTemperature, 21.7);
  assert.equal(forecast.days.length, 3);
  assert.deepEqual(forecast.days.map((day) => day.date), ["2026-08-09", "2026-08-10", "2026-08-11"]);
  assert.ok(forecast.days.every((day) => day.hours.length === 8));
  assert.deepEqual(forecast.days[0].hours.map((hour) => hour.hour), [6, 8, 10, 12, 14, 16, 18, 20]);
});

test("filters the hiking window to the eight useful local hours", () => {
  const hours = Array.from({ length: 24 }, (_, hour) => ({ time: `2026-08-09T${String(hour).padStart(2, "0")}:00`, marker: hour }));
  assert.deepEqual(filterHikingWindow(hours).map((hour) => hour.marker), [6, 8, 10, 12, 14, 16, 18, 20]);
});

test("formats dates and timestamps in Europe/Madrid", () => {
  assert.match(formatForecastDate("2026-08-09", "es"), /dom.*9.*ago/i);
  assert.match(formatForecastDate("2026-08-09", "en"), /Sun.*9.*Aug/i);
  assert.match(formatForecastTimestamp("2026-08-09T04:30:00Z", "es"), /06:30/);
  assert.match(formatForecastTimestamp("2026-01-09T04:30:00Z", "en"), /05:30/);
});

test("builds a keyless three-day request and parses a mocked fetch response", async () => {
  const calls = [];
  const mockFetch = async (input) => {
    calls.push(String(input));
    return new Response(JSON.stringify(mockForecastResponse()), { status: 200, headers: { "content-type": "application/json" } });
  };
  const forecast = await fetchWeatherForecast(mockFetch, 42.7354056, 0.7464889, "2026-08-09T04:30:00Z");
  const url = new URL(calls[0]);

  assert.equal(url.origin + url.pathname, "https://api.open-meteo.com/v1/forecast");
  assert.equal(url.searchParams.get("forecast_days"), "3");
  assert.equal(url.searchParams.get("timezone"), "Europe/Madrid");
  assert.equal(url.searchParams.get("latitude"), "42.7354056");
  assert.equal(url.searchParams.get("longitude"), "0.7464889");
  assert.equal(url.searchParams.has("apikey"), false);
  assert.match(url.searchParams.get("current") ?? "", /apparent_temperature/);
  assert.match(url.searchParams.get("hourly") ?? "", /precipitation_probability/);
  assert.match(url.searchParams.get("daily") ?? "", /uv_index_max/);
  assert.equal(forecast.days.length, 3);
  assert.equal(calls.length, 1);
  assert.equal(buildForecastUrl(42.7354056, 0.7464889), calls[0]);
});

test("reports loading, error and ready view states without a network call", () => {
  const forecast = parseForecastResponse(mockForecastResponse());
  assert.equal(getWeatherViewMode({ forecast: null, loading: true, error: false }), "loading");
  assert.equal(getWeatherViewMode({ forecast: null, loading: false, error: true }), "error");
  assert.equal(getWeatherViewMode({ forecast, loading: false, error: false }), "ready");
  assert.equal(getWeatherViewMode({ forecast, loading: true, error: true }), "ready");
});

test("surfaces a mocked API failure without attempting a real request", async () => {
  const mockFetch = async () => new Response("Unavailable", { status: 503 });
  await assert.rejects(
    fetchWeatherForecast(mockFetch, 42.7354056, 0.7464889),
    /Weather request failed with 503/,
  );
});
