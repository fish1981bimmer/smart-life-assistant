'use client'

import { useState, useEffect } from 'react'

// 类型定义
interface LocationData {
  city: string
  country: string
  latitude: number
  longitude: number
}

interface WeatherData {
  temperature: number
  description: string
  high: number
  low: number
}

interface QuoteData {
  content: string
  author: string
}

interface JokeData {
  setup?: string
  delivery?: string
  joke?: string
}

interface ExchangeRateData {
  base: string
  rates: Record<string, number>
}

export default function Home() {
  // 状态管理
  const [loading, setLoading] = useState(true)
  const [location, setLocation] = useState<LocationData | null>(null)
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [quote, setQuote] = useState<QuoteData | null>(null)
  const [joke, setJoke] = useState<JokeData | null>(null)
  const [catImage, setCatImage] = useState<string | null>(null)
  const [exchangeRates, setExchangeRates] = useState<ExchangeRateData | null>(null)
  const [time, setTime] = useState(new Date())

  // 实时时间更新
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // 智能问候
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return '早上好'
    if (hour < 18) return '下午好'
    return '晚上好'
  }

  // 天气代码转中文描述
  const getWeatherDescription = (code: number): string => {
    const weatherCodes: Record<number, string> = {
      0: '晴朗',
      1: '大部晴朗',
      2: '多云',
      3: '阴天',
      45: '雾',
      48: '雾凇',
      51: '毛毛雨',
      53: '中度毛毛雨',
      55: '强毛毛雨',
      61: '小雨',
      63: '中雨',
      65: '大雨',
      71: '小雪',
      73: '中雪',
      75: '大雪',
      80: '阵雨',
      81: '强阵雨',
      82: '暴雨',
      95: '雷雨',
      96: '雷暴伴冰雹',
      99: '强雷暴伴冰雹'
    }
    return weatherCodes[code] || '未知'
  }

  // 获取IP定位
  const fetchLocation = async () => {
    try {
      const response = await fetch('https://get.geojs.io/v1/ip/geo.json')
      const data = await response.json()
      setLocation({
        city: data.city || '未知',
        country: data.country || '未知',
        latitude: parseFloat(data.latitude) || 0,
        longitude: parseFloat(data.longitude) || 0
      })
    } catch (error) {
      console.error('获取定位失败:', error)
      setLocation({
        city: '北京',
        country: '中国',
        latitude: 39.9042,
        longitude: 116.4074
      })
    }
  }

  // 获取天气信息
  const fetchWeather = async (lat: number, lon: number) => {
    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`
      )
      const data = await response.json()
      setWeather({
        temperature: data.current_weather?.temperature || 0,
        description: getWeatherDescription(data.current_weather?.weathercode || 0),
        high: data.daily?.temperature_2m_max?.[0] || 0,
        low: data.daily?.temperature_2m_min?.[0] || 0
      })
    } catch (error) {
      console.error('获取天气失败:', error)
      setWeather({
        temperature: 25,
        description: '晴朗',
        high: 28,
        low: 18
      })
    }
  }

  // 获取每日名言
  const fetchQuote = async () => {
    try {
      const response = await fetch('https://api.quotable.io/random?maxLength=150')
      const data = await response.json()
      if (data && data.content) {
        setQuote(data)
      } else {
        throw new Error('Invalid response')
      }
    } catch (error) {
      console.error('获取名言失败:', error)
      const backupQuotes = [
        { content: '生活不是等待风暴过去，而是学会在雨中跳舞。', author: '维维安·格林' },
        { content: '成功不是终点，失败也不是末日，继续前进的勇气才最可贵。', author: '温斯顿·丘吉尔' },
        { content: '每一个不曾起舞的日子，都是对生命的辜负。', author: '尼采' }
      ]
      setQuote(backupQuotes[Math.floor(Math.random() * backupQuotes.length)])
    }
  }

  // 获取笑话
  const fetchJoke = async () => {
    try {
      const response = await fetch('https://v2.jokeapi.dev/joke/Any?safe-mode')
      const data = await response.json()
      setJoke(data)
    } catch (error) {
      console.error('获取笑话失败:', error)
      setJoke({
        joke: '为什么程序员总是分不清万圣节和圣诞节？因为 Oct 31 == Dec 25！'
      })
    }
  }

  // 获取猫咪图片
  const fetchCatImage = async () => {
    try {
      const response = await fetch('https://api.thecatapi.com/v1/images/search')
      const data = await response.json()
      if (data && data.length > 0) {
        setCatImage(data[0].url)
      }
    } catch (error) {
      console.error('获取猫咪图片失败:', error)
      setCatImage('https://placekitten.com/400/300')
    }
  }

  // 获取汇率
  const fetchExchangeRates = async () => {
    try {
      const response = await fetch('https://api.frankfurter.app/latest')
      const data = await response.json()
      setExchangeRates(data)
    } catch (error) {
      console.error('获取汇率失败:', error)
      setExchangeRates({
        base: 'EUR',
        rates: {
          CNY: 7.24,
          EUR: 0.92,
          JPY: 149.50
        }
      })
    }
  }

  // 初始化数据
  useEffect(() => {
    const init = async () => {
      setLoading(true)
      try {
        await Promise.all([
          fetchLocation(),
          fetchQuote(),
          fetchJoke(),
          fetchCatImage(),
          fetchExchangeRates()
        ])
      } catch (err) {
        console.error('初始化数据失败:', err)
      } finally {
        setLoading(false)
      }
    }
    init()
  }, [])

  // 获取定位后获取天气
  useEffect(() => {
    if (location?.latitude && location?.longitude) {
      fetchWeather(location.latitude, location.longitude)
    }
  }, [location])

  // 刷新内容
  const handleRefresh = () => {
    setLoading(true)
    Promise.all([
      fetchQuote(),
      fetchJoke(),
      fetchCatImage(),
      fetchExchangeRates()
    ]).finally(() => {
      setLoading(false)
    })
  }

  // 格式化时间
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  // 格式化日期
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 头部 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {getGreeting()}，昌叔！
          </h1>
          <p className="text-gray-600 text-lg">
            {formatDate(time)}
          </p>
          <p className="text-5xl font-bold text-indigo-600 mt-2">
            {formatTime(time)}
          </p>
        </div>

        {/* 刷新按钮 */}
        <div className="text-center mb-8">
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-lg"
          >
            {loading ? '加载中...' : '刷新内容'}
          </button>
        </div>

        {/* 主要内容网格 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 天气卡片 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">🌤️</span>
              天气预报
            </h3>
            {weather ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-5xl">
                    {weather.description.includes('晴') ? '☀️' : 
                     weather.description.includes('雨') ? '🌧️' : 
                     weather.description.includes('云') ? '⛅' : '🌤️'}
                  </span>
                  <span className="text-4xl font-bold text-blue-600">
                    {Math.round(weather.temperature)}°C
                  </span>
                </div>
                <p className="text-gray-600">{weather.description}</p>
                <p className="text-gray-500 text-sm">
                  最高：{Math.round(weather.high)}°C | 最低：{Math.round(weather.low)}°C
                </p>
                {location && (
                  <p className="text-gray-500 text-sm">
                    📍 {location.city}, {location.country}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-gray-500">加载中...</p>
            )}
          </div>

          {/* 汇率卡片 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">💱</span>
              汇率查询
            </h3>
            {exchangeRates ? (
              <div className="space-y-2">
                <p className="text-gray-600 mb-3">基准货币：{exchangeRates.base}</p>
                <div className="space-y-2">
                  {exchangeRates.rates.CNY && (
                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="font-medium">🇨🇳 CNY</span>
                      <span className="text-blue-600 font-bold">{exchangeRates.rates.CNY.toFixed(4)}</span>
                    </div>
                  )}
                  {exchangeRates.rates.EUR && (
                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="font-medium">🇪🇺 EUR</span>
                      <span className="text-blue-600 font-bold">{exchangeRates.rates.EUR.toFixed(4)}</span>
                    </div>
                  )}
                  {exchangeRates.rates.JPY && (
                    <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="font-medium">🇯🇵 JPY</span>
                      <span className="text-blue-600 font-bold">{exchangeRates.rates.JPY.toFixed(2)}</span>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-gray-500">加载中...</p>
            )}
          </div>

          {/* 名言卡片 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">💭</span>
              每日一句
            </h3>
            {quote ? (
              <div className="space-y-3">
                <p className="text-gray-700 italic text-lg leading-relaxed">
                  "{quote.content}"
                </p>
                <p className="text-gray-500 text-right">— {quote.author}</p>
              </div>
            ) : (
              <p className="text-gray-500">加载中...</p>
            )}
          </div>

          {/* 笑话卡片 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">😄</span>
              今日一笑
            </h3>
            {joke ? (
              <div className="space-y-2">
                {joke.setup && (
                  <p className="text-gray-700">{joke.setup}</p>
                )}
                {joke.delivery && (
                  <p className="text-gray-800 font-bold">{joke.delivery}</p>
                )}
                {joke.joke && (
                  <p className="text-gray-700">{joke.joke}</p>
                )}
              </div>
            ) : (
              <p className="text-gray-500">加载中...</p>
            )}
          </div>

          {/* 萌宠图片卡片 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">🐱</span>
              今日萌宠
            </h3>
            {catImage ? (
              <div className="relative">
                <img
                  src={catImage}
                  alt="萌宠图片"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            ) : (
              <p className="text-gray-500">加载中...</p>
            )}
          </div>

          {/* 定位信息卡片 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">📍</span>
              位置信息
            </h3>
            {location ? (
              <div className="space-y-2">
                <p className="text-gray-700">
                  <span className="font-medium">城市：</span>{location.city}
                </p>
                <p className="text-gray-700">
                  <span className="font-medium">国家：</span>{location.country}
                </p>
                <p className="text-gray-500 text-sm">
                  <span className="font-medium">坐标：</span>
                  {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                </p>
              </div>
            ) : (
              <p className="text-gray-500">加载中...</p>
            )}
          </div>
        </div>

        {/* 页脚 */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>智能生活助手 v1.0.0 | 由 Hermes Agent 构建</p>
          <p className="mt-1">使用 Next.js + React + TypeScript + TailwindCSS</p>
        </div>
      </div>
    </main>
  )
}
