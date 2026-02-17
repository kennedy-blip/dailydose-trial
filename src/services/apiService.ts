import axios from 'axios';
import { API_CONFIG, WEATHER_CONDITIONS, WEATHER_ICONS } from '@/config/apis';

// Types
export type WeatherData = {
  temperature: number;
  condition: string;
  location: string;
  humidity: number;
  windSpeed: number;
  icon: string;
};

export type CurrencyData = {
  base: string;
  rates: Record<string, number>;
};

export type Joke = {
  setup: string;
  punchline: string;
};

export type DictionaryEntry = {
  word: string;
  phonetic: string;
  meanings: Array<{
    partOfSpeech: string;
    definitions: Array<{
      definition: string;
      example?: string;
    }>;
  }>;
};

export type NewsArticle = {
  title: string;
  description: string;
  url: string;
  source: string;
};

export type Quote = {
  content: string;
  author: string;
};

// Weather API call with geocoding for city search
export const fetchWeather = async (city: string = 'New York'): Promise<WeatherData> => {
  try {
    // 1. Get coordinates for the city using Open-Meteo Geocoding API
    const geoResponse = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
    
    if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
      throw new Error('City not found');
    }

    const { latitude, longitude, name, admin1, country } = geoResponse.data.results[0];
    const locationName = `${name}${admin1 ? `, ${admin1}` : ''}, ${country}`;

    // 2. Get weather for those coordinates
    const response = await axios.get(API_CONFIG.WEATHER.url, {
      params: {
        latitude,
        longitude,
        current_weather: true,
        temperature_unit: 'fahrenheit',
        hourly: 'relativehumidity_2m'
      }
    });
    
    const data = response.data;
    const weatherCode = data.current_weather.weathercode;
    
    return {
      temperature: data.current_weather.temperature,
      condition: WEATHER_CONDITIONS[weatherCode] || 'Unknown',
      location: locationName,
      humidity: data.hourly?.relativehumidity_2m?.[0] || 65,
      windSpeed: data.current_weather.windspeed,
      icon: WEATHER_ICONS[weatherCode] || 'sunny',
    };
  } catch (error) {
    console.error('Weather fetch error:', error);
    // Return mock data or throw
    return {
      temperature: 72,
      condition: 'Sunny',
      location: city + ' (Fallback Data)',
      humidity: 65,
      windSpeed: 5,
      icon: 'sunny',
    };
  }
};

// Currency API call
export const fetchCurrency = async (): Promise<CurrencyData> => {
  try {
    const response = await axios.get(API_CONFIG.CURRENCY.url);
    return response.data;
  } catch (error) {
    console.error('Currency fetch error:', error);
    // Return fallback rates
    return {
      base: 'USD',
      rates: API_CONFIG.CURRENCY.fallbackRates
    };
  }
};

// Joke API call
export const fetchJoke = async (): Promise<Joke> => {
  try {
    const response = await axios.get(API_CONFIG.JOKE.url);
    return {
      setup: response.data.setup,
      punchline: response.data.punchline
    };
  } catch (error) {
    console.error('Joke fetch error:', error);
    return API_CONFIG.JOKE.fallbackJoke;
  }
};

// Dictionary API call
export const fetchDictionary = async (word: string): Promise<DictionaryEntry> => {
  try {
    const response = await axios.get(API_CONFIG.DICTIONARY.url(word));
    const entry = response.data[0];
    return {
      word: entry.word,
      phonetic: entry.phonetic || '',
      meanings: entry.meanings.slice(0, 2),
    };
  } catch (error) {
    console.error('Dictionary fetch error:', error);
    return API_CONFIG.DICTIONARY.fallbackEntry;
  }
};

// News API call
export const fetchNews = async (): Promise<NewsArticle[]> => {
  try {
    const response = await axios.get(API_CONFIG.NEWS.url);
    // Handle demo API response
    if (response.data.articles) {
      return response.data.articles.slice(0, 5).map((article: any) => ({
        title: article.title,
        description: article.description || 'No description',
        url: article.url,
        source: article.source?.name || 'Unknown',
      }));
    }
    throw new Error('Invalid news response');
  } catch (error) {
    console.error('News fetch error:', error);
    return API_CONFIG.NEWS.fallbackArticles;
  }
};

// Quote API call
export const fetchQuote = async (): Promise<Quote> => {
  try {
    // Attempting multiple quote APIs as fallback
    // 1. Quotable (sometimes down)
    // 2. ZenQuotes (via proxy if needed, but often works)
    // 3. Forismatic
    const response = await axios.get('https://api.quotable.io/random', { timeout: 5000 });
    return {
      content: response.data.content,
      author: response.data.author
    };
  } catch (error) {
    console.warn('Primary quote API failed, trying backup...');
    try {
      // Backup: Inspiring Quotes
      const backupResponse = await axios.get('https://quoteslate.vercel.app/api/quotes/random');
      return {
        content: backupResponse.data.quote,
        author: backupResponse.data.author
      };
    } catch (e) {
      console.error('All quote APIs failed:', e);
      return API_CONFIG.QUOTE.fallbackQuote;
    }
  }
};