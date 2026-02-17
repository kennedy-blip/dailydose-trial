import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  WiDaySunny, WiCloudy, WiRain, WiSnow, WiThunderstorm,
  WiBarometer, WiHumidity, WiStrongWind 
} from 'react-icons/wi';
import { FaExchangeAlt, FaLaugh, FaBook, FaNewspaper, FaQuoteRight, FaSearch, FaCog, FaGlobeAfrica } from 'react-icons/fa';
import { GiMoneyStack } from 'react-icons/gi';
import { MdWbSunny } from 'react-icons/md';
import { RiRefreshLine } from 'react-icons/ri';

// Import services and config
import { fetchWeather, fetchCurrency, fetchJoke, fetchDictionary, fetchNews, fetchQuote } from '@/services/apiService';
import { AFRICAN_CURRENCIES, COMMON_CURRENCIES } from '@/config/apis';
import type { WeatherData, CurrencyData, Joke, DictionaryEntry, NewsArticle, Quote } from '@/services/apiService';
import AnimatedCard from '@/components/AnimatedCard';

// Types
type AppMode = 'morning' | 'fun' | 'learn' | 'custom';

function App() {
  // State for different data
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [currency, setCurrency] = useState<CurrencyData | null>(null);
  const [joke, setJoke] = useState<Joke | null>(null);
  const [dictionary, setDictionary] = useState<DictionaryEntry | null>(null);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState<Record<string, boolean>>({
    weather: true,
    currency: true,
    joke: true,
    dictionary: true,
    news: true,
    quote: true,
  });
  const [mode, setMode] = useState<AppMode>('morning');
  const [searchWord, setSearchWord] = useState('hello');
  const [citySearch, setCitySearch] = useState('New York');
  const [amount, setAmount] = useState(100);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('NGN');
  const [converted, setConverted] = useState<number | null>(null);
  const [showAfricanCurrencies, setShowAfricanCurrencies] = useState(false);
  const [greeting, setGreeting] = useState('Good morning!');

  // Fetch all data on mount
  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        fetchWeather('New York').then(data => setWeather(data)).finally(() => setLoading(prev => ({ ...prev, weather: false }))),
        fetchCurrency().then(data => setCurrency(data)).finally(() => setLoading(prev => ({ ...prev, currency: false }))),
        fetchJoke().then(data => setJoke(data)).finally(() => setLoading(prev => ({ ...prev, joke: false }))),
        fetchDictionary(searchWord).then(data => setDictionary(data)).finally(() => setLoading(prev => ({ ...prev, dictionary: false }))),
        fetchNews().then(data => setNews(data)).finally(() => setLoading(prev => ({ ...prev, news: false }))),
        fetchQuote().then(data => setQuote(data)).finally(() => setLoading(prev => ({ ...prev, quote: false }))),
      ]);
    };
    loadData();
  }, []);

  // Set greeting based on time of day
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning!');
    else if (hour < 18) setGreeting('Good afternoon!');
    else setGreeting('Good evening!');
  }, []);

  // Refresh individual data
  const refreshWeather = async (city?: string) => {
    setLoading(prev => ({ ...prev, weather: true }));
    const data = await fetchWeather(city || citySearch);
    setWeather(data);
    setLoading(prev => ({ ...prev, weather: false }));
  };

  const handleWeatherSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (citySearch.trim()) {
      refreshWeather(citySearch);
    }
  };

  const refreshCurrency = async () => {
    setLoading(prev => ({ ...prev, currency: true }));
    const data = await fetchCurrency();
    setCurrency(data);
    setLoading(prev => ({ ...prev, currency: false }));
  };

  const refreshJoke = async () => {
    setLoading(prev => ({ ...prev, joke: true }));
    const data = await fetchJoke();
    setJoke(data);
    setLoading(prev => ({ ...prev, joke: false }));
  };

  const refreshNews = async () => {
    setLoading(prev => ({ ...prev, news: true }));
    const data = await fetchNews();
    setNews(data);
    setLoading(prev => ({ ...prev, news: false }));
  };

  const refreshQuote = async () => {
    setLoading(prev => ({ ...prev, quote: true }));
    const data = await fetchQuote();
    setQuote(data);
    setLoading(prev => ({ ...prev, quote: false }));
  };

  const handleSearchDictionary = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchWord.trim()) {
      setLoading(prev => ({ ...prev, dictionary: true }));
      const data = await fetchDictionary(searchWord.trim());
      setDictionary(data);
      setLoading(prev => ({ ...prev, dictionary: false }));
    }
  };

  const handleConvert = () => {
    if (!currency) return;
    // rates are relative to base currency (USD)
    const rateFrom = fromCurrency === 'USD' ? 1 : currency.rates[fromCurrency];
    const rateTo = toCurrency === 'USD' ? 1 : currency.rates[toCurrency];
    if (rateFrom && rateTo) {
      // Convert amount to USD first, then to target
      const amountInUSD = amount / rateFrom;
      const convertedAmount = amountInUSD * rateTo;
      setConverted(convertedAmount);
    }
  };

  // Determine which sections to show based on mode
  const showWeather = mode === 'morning' || mode === 'custom';
  const showCurrency = mode === 'morning' || mode === 'custom';
  const showNews = mode === 'morning' || mode === 'learn' || mode === 'custom';
  const showJoke = mode === 'fun' || mode === 'custom';
  const showDictionary = mode === 'learn' || mode === 'custom';
  const showQuote = mode === 'morning' || mode === 'fun' || mode === 'learn' || mode === 'custom';

  // Get currency options
  const currencyOptions = showAfricanCurrencies 
    ? [...COMMON_CURRENCIES, ...AFRICAN_CURRENCIES.map(c => c.code)]
    : COMMON_CURRENCIES;

  // Render weather icon
  const renderWeatherIcon = (icon: string) => {
    const size = 48;
    switch (icon) {
      case 'sunny': return <WiDaySunny size={size} className="text-yellow-500" />;
      case 'partly-cloudy': return <WiCloudy size={size} className="text-gray-400" />;
      case 'cloudy': return <WiCloudy size={size} className="text-gray-500" />;
      case 'rain': return <WiRain size={size} className="text-blue-500" />;
      case 'snow': return <WiSnow size={size} className="text-blue-200" />;
      case 'thunderstorm': return <WiThunderstorm size={size} className="text-purple-500" />;
      case 'fog': return <WiCloudy size={size} className="text-gray-400" />;
      default: return <WiDaySunny size={size} className="text-yellow-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-8">
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Daily Dose Hub</h1>
            <p className="text-gray-600 font-medium text-blue-600">{greeting} Here is your update.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMode('morning')}
              className={`px-4 py-2 rounded-full font-medium flex items-center ${mode === 'morning' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border'}`}
            >
              <MdWbSunny className="mr-2" /> Morning Briefing
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMode('fun')}
              className={`px-4 py-2 rounded-full font-medium flex items-center ${mode === 'fun' ? 'bg-purple-600 text-white' : 'bg-white text-gray-700 border'}`}
            >
              <FaLaugh className="mr-2" /> Fun Break
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMode('learn')}
              className={`px-4 py-2 rounded-full font-medium flex items-center ${mode === 'learn' ? 'bg-green-600 text-white' : 'bg-white text-gray-700 border'}`}
            >
              <FaBook className="mr-2" /> Search & Learn
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMode('custom')}
              className={`px-4 py-2 rounded-full font-medium flex items-center ${mode === 'custom' ? 'bg-gray-800 text-white' : 'bg-white text-gray-700 border'}`}
            >
              <FaCog className="mr-2" /> Customize
            </motion.button>
          </div>
        </div>
      </motion.header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Weather & Currency Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Weather Card */}
            <AnimatePresence>
              {showWeather && (
                <AnimatedCard delay={0.1} className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                      <WiDaySunny className="mr-2 text-yellow-500" /> Weather
                    </h2>
                    <div className="flex items-center gap-2">
                      <motion.button 
                        whileHover={{ rotate: 180 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => refreshWeather(citySearch)}
                        className="p-2 text-gray-500 hover:text-blue-600"
                        disabled={loading.weather}
                      >
                        <RiRefreshLine className={loading.weather ? 'animate-spin' : ''} />
                      </motion.button>
                    </div>
                  </div>
                  
                  <form onSubmit={handleWeatherSearch} className="mb-6 flex gap-2">
                    <input 
                      type="text" 
                      value={citySearch}
                      onChange={(e) => setCitySearch(e.target.value)}
                      placeholder="Search city..."
                      className="flex-1 p-2 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                    <button type="submit" className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                      <FaSearch size={14} />
                    </button>
                  </form>

                  {loading.weather ? (
                    <div className="h-40 flex items-center justify-center">
                      <div className="animate-pulse text-gray-400 flex flex-col items-center">
                        <WiDaySunny size={48} className="animate-bounce" />
                        <span>Fetching conditions...</span>
                      </div>
                    </div>
                  ) : weather && (
                    <>
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <div className="text-5xl font-bold text-gray-900">{weather.temperature}°F</div>
                          <div className="text-gray-600 text-sm font-medium">{weather.location}</div>
                        </div>
                        <div className="text-right">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                          >
                            {renderWeatherIcon(weather.icon)}
                          </motion.div>
                          <div className="text-xl font-semibold mt-2 text-blue-800">{weather.condition}</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <WiHumidity className="inline text-blue-500 text-2xl mb-1" />
                          <div className="text-sm text-gray-600">Humidity</div>
                          <div className="font-bold">{weather.humidity}%</div>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg">
                          <WiStrongWind className="inline text-green-500 text-2xl mb-1" />
                          <div className="text-sm text-gray-600">Wind</div>
                          <div className="font-bold">{weather.windSpeed} mph</div>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-lg">
                          <WiBarometer className="inline text-purple-500 text-2xl mb-1" />
                          <div className="text-sm text-gray-600">Pressure</div>
                          <div className="font-bold">1013 hPa</div>
                        </div>
                      </div>
                    </>
                  )}
                </AnimatedCard>
              )}
            </AnimatePresence>

            {/* Currency Converter */}
            <AnimatePresence>
              {showCurrency && (
                <AnimatedCard delay={0.2} className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                      <GiMoneyStack className="mr-2 text-green-500" /> Currency Converter
                    </h2>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={refreshCurrency}
                      className="p-2 text-gray-500 hover:text-green-600"
                      disabled={loading.currency}
                    >
                      <RiRefreshLine className={loading.currency ? 'animate-spin' : ''} />
                    </motion.button>
                  </div>
                  {loading.currency ? (
                    <div className="h-40 flex items-center justify-center">
                      <div className="animate-pulse text-gray-400">Loading exchange rates...</div>
                    </div>
                  ) : currency && (
                    <>
                      <div className="mb-6">
                        <div className="text-sm text-gray-500 mb-2">Exchange Rates (Base: {currency.base})</div>
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(currency.rates).slice(0, 5).map(([curr, rate]) => (
                            <span key={curr} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                              {curr}: {rate.toFixed(3)}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4">
                          <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                            className="w-full p-3 border rounded-xl text-lg"
                          />
                          <select 
                            value={fromCurrency}
                            onChange={(e) => setFromCurrency(e.target.value)}
                            className="p-3 border rounded-xl"
                          >
                            {currencyOptions.map(curr => (
                              <option key={curr} value={curr}>{curr}</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex justify-center">
                          <FaExchangeAlt className="text-gray-400 text-2xl" />
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="w-full p-3 border rounded-xl text-lg bg-gray-50">
                            {converted ? converted.toFixed(2) : '...'}
                          </div>
                          <select 
                            value={toCurrency}
                            onChange={(e) => setToCurrency(e.target.value)}
                            className="p-3 border rounded-xl"
                          >
                            {currencyOptions.map(curr => (
                              <option key={curr} value={curr}>{curr}</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            onClick={handleConvert}
                            className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl hover:opacity-90 transition"
                          >
                            Convert
                          </button>
                          <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowAfricanCurrencies(!showAfricanCurrencies)}
                            className={`px-4 py-3 rounded-xl flex items-center gap-2 ${showAfricanCurrencies ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                          >
                            <FaGlobeAfrica /> {showAfricanCurrencies ? 'Hide' : 'Show'} African
                          </motion.button>
                        </div>
                      </div>
                    </>
                  )}
                </AnimatedCard>
              )}
            </AnimatePresence>
          </div>

          {/* News Headlines */}
          <AnimatePresence>
            {showNews && (
              <AnimatedCard delay={0.3} className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                    <FaNewspaper className="mr-2 text-red-500" /> Top News Headlines
                  </h2>
                  <motion.button 
                    whileHover={{ rotate: 180 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={refreshNews}
                    className="p-2 text-gray-500 hover:text-red-600"
                    disabled={loading.news}
                  >
                    <RiRefreshLine className={loading.news ? 'animate-spin' : ''} />
                  </motion.button>
                </div>
                {loading.news ? (
                  <div className="h-40 flex items-center justify-center">
                    <div className="animate-pulse text-gray-400">Loading news...</div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {news.map((article, idx) => (
                      <motion.a 
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        href={article.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block p-4 border rounded-xl hover:bg-gray-50 transition group"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-gray-900 group-hover:text-blue-600">{article.title}</h3>
                            <p className="text-gray-600 text-sm mt-1">{article.description}</p>
                          </div>
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{article.source}</span>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                )}
              </AnimatedCard>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Joke Card */}
          <AnimatePresence>
            {showJoke && (
              <AnimatedCard delay={0.1} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                    <FaLaugh className="mr-2 text-yellow-500" /> Daily Joke
                  </h2>
                  <motion.button 
                    whileHover={{ rotate: 180 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={refreshJoke}
                    className="p-2 text-gray-500 hover:text-yellow-600"
                    disabled={loading.joke}
                  >
                    <RiRefreshLine className={loading.joke ? 'animate-spin' : ''} />
                  </motion.button>
                </div>
                {loading.joke ? (
                  <div className="h-40 flex items-center justify-center">
                    <div className="animate-pulse text-gray-400">Loading joke...</div>
                  </div>
                ) : joke && (
                  <div className="text-center p-4">
                    <div className="text-lg font-medium mb-4">{joke.setup}</div>
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-xl font-bold text-purple-600 mb-6"
                    >
                      {joke.punchline}
                    </motion.div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={refreshJoke}
                      className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full font-medium hover:opacity-90"
                    >
                      Get Another Joke
                    </motion.button>
                  </div>
                )}
              </AnimatedCard>
            )}
          </AnimatePresence>

          {/* Dictionary Lookup */}
          <AnimatePresence>
            {showDictionary && (
              <AnimatedCard delay={0.2} className="p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                  <FaBook className="mr-2 text-blue-500" /> Dictionary
                </h2>
                <form onSubmit={handleSearchDictionary} className="mb-6">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={searchWord}
                      onChange={(e) => setSearchWord(e.target.value)}
                      placeholder="Enter a word..."
                      className="flex-1 p-3 border rounded-xl"
                    />
                    <button type="submit" className="px-4 py-3 bg-blue-600 text-white rounded-xl">
                      <FaSearch />
                    </button>
                  </div>
                </form>
                {loading.dictionary ? (
                  <div className="h-40 flex items-center justify-center">
                    <div className="animate-pulse text-gray-400">Loading definition...</div>
                  </div>
                ) : dictionary && (
                  <div>
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-gray-900">{dictionary.word}</h3>
                      <p className="text-gray-600">{dictionary.phonetic}</p>
                    </div>
                    <div className="space-y-4">
                      {dictionary.meanings.map((meaning, idx) => (
                        <motion.div 
                          key={idx}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="p-3 bg-gray-50 rounded-lg"
                        >
                          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-2">
                            {meaning.partOfSpeech}
                          </span>
                          {meaning.definitions.slice(0, 2).map((def, defIdx) => (
                            <div key={defIdx} className="mt-2">
                              <p className="text-gray-800">{def.definition}</p>
                              {def.example && (
                                <p className="text-gray-600 text-sm mt-1">Example: "{def.example}"</p>
                              )}
                            </div>
                          ))}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}
              </AnimatedCard>
            )}
          </AnimatePresence>

          {/* Quote Card */}
          <AnimatePresence>
            {showQuote && (
              <AnimatedCard delay={0.3} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                    <FaQuoteRight className="mr-2 text-purple-500" /> Motivational Quote
                  </h2>
                  <motion.button 
                    whileHover={{ rotate: 180 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={refreshQuote}
                    className="p-2 text-gray-500 hover:text-purple-600"
                    disabled={loading.quote}
                  >
                    <RiRefreshLine className={loading.quote ? 'animate-spin' : ''} />
                  </motion.button>
                </div>
                {loading.quote ? (
                  <div className="h-40 flex items-center justify-center">
                    <div className="animate-pulse text-gray-400">Loading quote...</div>
                  </div>
                ) : quote && (
                  <div className="text-center p-4">
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-xl italic text-gray-800 mb-6"
                    >
                      "{quote.content}"
                    </motion.div>
                    <div className="font-bold text-gray-700">— {quote.author}</div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={refreshQuote}
                      className="mt-6 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:opacity-90"
                    >
                      New Quote
                    </motion.button>
                  </div>
                )}
              </AnimatedCard>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-center text-gray-500 text-sm"
      >
        <p>Daily Dose Hub • Connecting you to weather, currency, jokes, dictionary, news, and quotes APIs</p>
        <p className="mt-2">Data provided by various free APIs. This is a demonstration project.</p>
        <p className="mt-1">Now with African currencies and smooth animations!</p>
      </motion.footer>
    </div>
  );
}

export default App;