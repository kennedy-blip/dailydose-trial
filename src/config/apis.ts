// API Configuration for Daily Dose Hub
// Using free APIs with fallback mechanisms

export const API_CONFIG = {
  // Weather API - Open-Meteo (free, no API key needed)
  WEATHER: {
    url: 'https://api.open-meteo.com/v1/forecast',
    defaultParams: {
      latitude: 40.71, // New York
      longitude: -74.01,
      current_weather: true,
      temperature_unit: 'fahrenheit'
    }
  },

  // Currency API - ExchangeRate-API (free tier, limited requests)
  // Fallback to static rates if API fails
  CURRENCY: {
    url: 'https://api.exchangerate-api.com/v4/latest/USD',
    fallbackRates: {
      USD: 1,
      EUR: 0.92,
      GBP: 0.79,
      JPY: 151.5,
      CAD: 1.36,
      AUD: 1.52,
      // African currencies
      NGN: 1480.5,  // Nigerian Naira
      KES: 150.3,   // Kenyan Shilling
      GHS: 14.5,    // Ghanaian Cedi
      ZAR: 18.7,    // South African Rand
      EGP: 47.8,    // Egyptian Pound
      XOF: 610.2,   // CFA Franc BCEAO
      MAD: 10.1,    // Moroccan Dirham
      TZS: 2500.0,  // Tanzanian Shilling
      UGX: 3700.0,  // Ugandan Shilling
      RWF: 1300.0,  // Rwandan Franc
      ETB: 55.2,    // Ethiopian Birr
      SDG: 600.0,   // Sudanese Pound
      DZD: 134.5,   // Algerian Dinar
      TND: 3.1,     // Tunisian Dinar
    }
  },

  // Joke API - Official Joke API (free, no key)
  JOKE: {
    url: 'https://official-joke-api.appspot.com/random_joke',
    fallbackJoke: {
      setup: 'Why did the chicken cross the road?',
      punchline: 'To get to the other side!'
    }
  },

  // Dictionary API - Free Dictionary API
  DICTIONARY: {
    url: (word: string) => `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`,
    fallbackEntry: {
      word: 'hello',
      phonetic: 'həˈləʊ',
      meanings: [{
        partOfSpeech: 'noun',
        definitions: [{
          definition: 'A greeting or expression of goodwill.',
          example: 'She gave me a warm hello.'
        }]
      }]
    }
  },

  // News API - Using Guardian API (free, requires key) or fallback to mock data
  NEWS: {
    // Using NewsData.io free tier (requires key) - we'll use mock data for demo
    // url: 'https://newsdata.io/api/1/news?apikey=YOUR_KEY&country=us&language=en'
    // Instead we'll use a reliable public API: News API with demo key (limited)
    url: 'https://newsapi.org/v2/top-headlines?country=us&pageSize=5&apiKey=demo',
    fallbackArticles: [
      { title: 'AI Revolution Continues', description: 'Advances in AI are transforming industries.', url: '#', source: 'Tech News' },
      { title: 'Climate Summit Updates', description: 'Global leaders discuss climate action.', url: '#', source: 'World News' },
      { title: 'Stock Markets Reach New Highs', description: 'Markets show strong performance.', url: '#', source: 'Financial Times' },
      { title: 'New Breakthrough in Renewable Energy', description: 'Scientists develop more efficient solar cells.', url: '#', source: 'Science Daily' },
      { title: 'Global Health Initiative Launched', description: 'New program aims to improve healthcare access.', url: '#', source: 'Health News' }
    ]
  },

  // Quote API - Quotable (free, no key)
  QUOTE: {
    url: 'https://api.quotable.io/random',
    fallbackQuote: {
      content: 'The only way to do great work is to love what you do.',
      author: 'Steve Jobs'
    }
  }
};

// African currencies list for dropdown
export const AFRICAN_CURRENCIES = [
  { code: 'NGN', name: 'Nigerian Naira' },
  { code: 'KES', name: 'Kenyan Shilling' },
  { code: 'GHS', name: 'Ghanaian Cedi' },
  { code: 'ZAR', name: 'South African Rand' },
  { code: 'EGP', name: 'Egyptian Pound' },
  { code: 'XOF', name: 'CFA Franc BCEAO' },
  { code: 'MAD', name: 'Moroccan Dirham' },
  { code: 'TZS', name: 'Tanzanian Shilling' },
  { code: 'UGX', name: 'Ugandan Shilling' },
  { code: 'RWF', name: 'Rwandan Franc' },
  { code: 'ETB', name: 'Ethiopian Birr' },
  { code: 'SDG', name: 'Sudanese Pound' },
  { code: 'DZD', name: 'Algerian Dinar' },
  { code: 'TND', name: 'Tunisian Dinar' }
];

// Common global currencies for quick access
export const COMMON_CURRENCIES = [
  'USD', 'EUR', 'GBP', 'JPY', 'CAD', 'AUD', 'CNY', 'INR'
];

// Weather condition mapping
export const WEATHER_CONDITIONS: Record<number, string> = {
  0: 'Clear sky ☀️',
  1: 'Mainly clear 🌤️',
  2: 'Partly cloudy ⛅',
  3: 'Overcast ☁️',
  45: 'Foggy 🌫️',
  48: 'Foggy 🌫️',
  51: 'Drizzle 🌦️',
  53: 'Drizzle 🌦️',
  55: 'Drizzle 🌦️',
  56: 'Freezing Drizzle ❄️',
  57: 'Freezing Drizzle ❄️',
  61: 'Rain 🌧️',
  63: 'Rain 🌧️',
  65: 'Heavy Rain 🌧️',
  66: 'Freezing Rain 🌨️',
  67: 'Heavy Freezing Rain 🌨️',
  71: 'Snow ❄️',
  73: 'Snow ❄️',
  75: 'Heavy Snow ❄️',
  77: 'Snow grains ❄️',
  80: 'Rain showers 🌦️',
  81: 'Rain showers 🌦️',
  82: 'Violent showers 🌧️',
  85: 'Snow showers 🌨️',
  86: 'Heavy snow showers 🌨️',
  95: 'Thunderstorm ⛈️',
  96: 'Storm with hail ⛈️',
  99: 'Heavy storm with hail ⛈️'
};

// Weather icon mapping
export const WEATHER_ICONS: Record<number, string> = {
  0: 'sunny',
  1: 'sunny',
  2: 'partly-cloudy',
  3: 'cloudy',
  45: 'fog',
  48: 'fog',
  51: 'rain',
  53: 'rain',
  55: 'rain',
  56: 'rain',
  57: 'rain',
  61: 'rain',
  63: 'rain',
  65: 'rain',
  66: 'rain',
  67: 'rain',
  71: 'snow',
  73: 'snow',
  75: 'snow',
  77: 'snow',
  80: 'rain',
  81: 'rain',
  82: 'rain',
  85: 'snow',
  86: 'snow',
  95: 'thunderstorm',
  96: 'thunderstorm',
  99: 'thunderstorm'
};