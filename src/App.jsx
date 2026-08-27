import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [todayFact, setTodayFact] = useState(null)
  const [facts, setFacts] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchFacts = async () => {
    try {
      setLoading(true)

      const response = await axios.get(
        'https://uselessfacts.jsph.pl/api/v2/facts/random'
      )

      setFacts(response.data)
    } catch (error) {
      console.error('Error fetching fact:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const getTodayFact = async () => {
      try {
        const response = await axios.get(
          'https://uselessfacts.jsph.pl/api/v2/facts/today'
        )

        setTodayFact(response.data)
      } catch (error) {
        console.error('Error fetching today fact:', error)
      }
    }

    getTodayFact()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-indigo-200 px-6 py-12">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-4 text-6xl">💡</div>

          <h1 className="text-4xl font-extrabold text-gray-800 md:text-5xl">
            Fun Facts
          </h1>

          <p className="mt-3 text-lg text-gray-600">
            Discover something interesting every day ✨
          </p>
        </div>

        {/* Today's Fact */}
        {todayFact && (
          <div className="mb-8 rounded-3xl bg-white/70 p-8 shadow-xl backdrop-blur-md">
            <div className="mb-5 flex items-center gap-3">
              <span className="rounded-full bg-yellow-100 p-3 text-2xl">
                🌟
              </span>

              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Today's Fact
                </h2>

                <p className="text-sm text-gray-500">
                  Your daily dose of knowledge
                </p>
              </div>
            </div>

            <p className="text-xl leading-relaxed text-gray-700">
              {todayFact.text}
            </p>

            {todayFact.source && (
              <p className="mt-5 text-sm text-gray-500">
                Source: {todayFact.source}
              </p>
            )}
          </div>
        )}

        {/* Random Fact */}
        <div className="rounded-3xl bg-white p-8 shadow-2xl">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold text-gray-800">
              🎲 Random Fact
            </h2>

            <p className="mt-2 text-gray-500">
              Click the button and discover something new!
            </p>
          </div>

          <div className="mb-8 min-h-[140px] rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 p-6">
            {loading ? (
              <div className="flex h-full min-h-[90px] items-center justify-center">
                <div className="text-lg font-medium text-purple-500">
                  ✨ Finding a fun fact...
                </div>
              </div>
            ) : facts ? (
              <p className="text-center text-lg leading-relaxed text-gray-700">
                {facts.text}
              </p>
            ) : (
              <div className="flex min-h-[90px] items-center justify-center">
                <p className="text-center text-gray-400">
                  Your random fact will appear here 👀
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-center">
            <button
              onClick={fetchFacts}
              disabled={loading}
              className="rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition duration-300 hover:scale-105 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Loading...' : '🎯 Get Random Fact'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-sm text-gray-500">
          Made with ❤️ and React
        </p>
      </div>
    </div>
  )
}

export default App