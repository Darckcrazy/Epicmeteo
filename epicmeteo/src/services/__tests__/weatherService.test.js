import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";
import weatherService from "../weatherService";

// Mock per axios
vi.mock("axios");
const mockAxios = axios;

describe("weatherService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getCurrentWeather", () => {
    it("fetches current weather successfully", async () => {
      const mockResponse = {
        data: {
          name: "Roma",
          main: {
            temp: 25,
            feels_like: 27,
            humidity: 65,
            pressure: 1013,
          },
          weather: [
            {
              main: "Clear",
              description: "cielo sereno",
              icon: "01d",
            },
          ],
          wind: {
            speed: 5.2,
          },
          visibility: 10000,
        },
      };

      mockAxios.get.mockResolvedValue(mockResponse);

      const result = await weatherService.getCurrentWeather("Roma");

      expect(mockAxios.get).toHaveBeenCalledWith(
        expect.stringContaining("/weather"),
        expect.objectContaining({
          params: expect.objectContaining({
            q: "Roma",
            appid: expect.any(String),
            units: "metric",
            lang: "it",
          }),
        })
      );

      expect(result).toEqual(mockResponse.data);
    });

    it("handles API error", async () => {
      const error = new Error("API Error");
      mockAxios.get.mockRejectedValue(error);

      await expect(
        weatherService.getCurrentWeather("InvalidCity")
      ).rejects.toThrow("Errore nel recupero del meteo attuale");
    });

    it("handles 404 error for city not found", async () => {
      const error = new Error("City not found");
      error.response = { status: 404 };
      mockAxios.get.mockRejectedValue(error);

      await expect(
        weatherService.getCurrentWeather("NonExistentCity")
      ).rejects.toThrow('Città "NonExistentCity" non trovata');
    });

    it("handles 401 error for invalid API key", async () => {
      const error = new Error("Invalid API key");
      error.response = { status: 401 };
      mockAxios.get.mockRejectedValue(error);

      await expect(weatherService.getCurrentWeather("Roma")).rejects.toThrow(
        "API Key non valida"
      );
    });
  });

  describe("getForecast", () => {
    it("fetches forecast successfully", async () => {
      const mockResponse = {
        data: {
          list: [
            {
              dt: 1640995200,
              main: {
                temp: 26,
                temp_min: 20,
                temp_max: 30,
              },
              weather: [
                {
                  main: "Clear",
                  description: "cielo sereno",
                  icon: "01d",
                },
              ],
              dt_txt: "2022-01-01 12:00:00",
            },
          ],
        },
      };

      mockAxios.get.mockResolvedValue(mockResponse);

      const result = await weatherService.getForecast("Roma");

      expect(mockAxios.get).toHaveBeenCalledWith(
        expect.stringContaining("/forecast"),
        expect.objectContaining({
          params: expect.objectContaining({
            q: "Roma",
            appid: expect.any(String),
            units: "metric",
            lang: "it",
          }),
        })
      );

      expect(result).toEqual(mockResponse.data);
    });

    it("handles forecast API error", async () => {
      const error = new Error("Forecast API Error");
      mockAxios.get.mockRejectedValue(error);

      await expect(weatherService.getForecast("InvalidCity")).rejects.toThrow(
        "Errore nel recupero delle previsioni"
      );
    });
  });

  describe("getWeatherIcon", () => {
    it("returns correct icon URL for valid icon code", () => {
      const iconCode = "01d";
      const result = weatherService.getWeatherIcon(iconCode);

      expect(result).toBe(
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`
      );
    });

    it("handles empty icon code", () => {
      const result = weatherService.getWeatherIcon("");

      expect(result).toBe("https://openweathermap.org/img/wn/@2x.png");
    });

    it("handles null icon code", () => {
      const result = weatherService.getWeatherIcon(null);

      expect(result).toBe("https://openweathermap.org/img/wn/null@2x.png");
    });
  });

  describe("formatDate", () => {
    it("formats date correctly for Italian locale", () => {
      const timestamp = 1640995200; // 2022-01-01 12:00:00
      const result = weatherService.formatDate(timestamp);

      // Verifica che la data sia formattata correttamente
      expect(result).toMatch(/^\w+ \d{1,2} \w+$/);
    });

    it("handles different timestamps", () => {
      const timestamp1 = 1640995200; // 2022-01-01
      const timestamp2 = 1641081600; // 2022-01-02

      const result1 = weatherService.formatDate(timestamp1);
      const result2 = weatherService.formatDate(timestamp2);

      expect(result1).not.toBe(result2);
      expect(typeof result1).toBe("string");
      expect(typeof result2).toBe("string");
    });

    it("handles zero timestamp", () => {
      const result = weatherService.formatDate(0);

      expect(typeof result).toBe("string");
      expect(result.length).toBeGreaterThan(0);
    });

    it("handles negative timestamp", () => {
      const result = weatherService.formatDate(-1640995200);

      expect(typeof result).toBe("string");
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe("formatTime", () => {
    it("formats time correctly", () => {
      const timestamp = 1640995200; // 2022-01-01 12:00:00
      const result = weatherService.formatTime(timestamp);

      expect(result).toMatch(/^\d{2}:\d{2}$/);
    });
  });

  describe("API configuration", () => {
    it("uses correct API base URL", () => {
      // Verifica che le chiamate API usino l'URL corretto
      const mockResponse = { data: {} };
      mockAxios.get.mockResolvedValue(mockResponse);

      weatherService.getCurrentWeather("Roma");

      expect(mockAxios.get).toHaveBeenCalledWith(
        expect.stringContaining("https://api.openweathermap.org/data/2.5"),
        expect.any(Object)
      );
    });

    it("includes required parameters in API calls", () => {
      const mockResponse = { data: {} };
      mockAxios.get.mockResolvedValue(mockResponse);

      weatherService.getCurrentWeather("Roma");

      expect(mockAxios.get).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          params: expect.objectContaining({
            q: "Roma",
            appid: expect.any(String),
            units: "metric",
            lang: "it",
          }),
        })
      );
    });
  });

  describe("Error handling", () => {
    it("handles network errors", async () => {
      const networkError = new Error("Network Error");
      networkError.code = "NETWORK_ERROR";
      mockAxios.get.mockRejectedValue(networkError);

      await expect(weatherService.getCurrentWeather("Roma")).rejects.toThrow(
        "Errore nel recupero del meteo attuale"
      );
    });

    it("handles timeout errors", async () => {
      const timeoutError = new Error("Request timeout");
      timeoutError.code = "ECONNABORTED";
      mockAxios.get.mockRejectedValue(timeoutError);

      await expect(weatherService.getCurrentWeather("Roma")).rejects.toThrow(
        "Errore nel recupero del meteo attuale"
      );
    });

    it("handles malformed response", async () => {
      const mockResponse = { data: null };
      mockAxios.get.mockResolvedValue(mockResponse);

      const result = await weatherService.getCurrentWeather("Roma");

      expect(result).toBeNull();
    });
  });
});
