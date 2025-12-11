import { useState } from 'react'
import { Search, Loader, Youtube, Facebook, Instagram, Sparkles } from 'lucide-react'
import axios from 'axios'
import VideoPreview from '../components/VideoPreview'

const Home = () => {
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [videoData, setVideoData] = useState(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!url.trim()) {
      setError('Please enter a video URL')
      return
    }

    setLoading(true)
    setError('')
    setVideoData(null)

    try {
      const response = await axios.post('http://localhost:5000/api/video-info', {
        url: url.trim()
      })

      setVideoData(response.data)
      setError('')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch video information')
      setVideoData(null)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setUrl('')
    setVideoData(null)
    setError('')
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 backdrop-blur-lg p-4 rounded-2xl shadow-2xl">
              <Sparkles className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Download Videos
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300">
              From Anywhere
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-8">
            Download videos from YouTube, Facebook, and Instagram in multiple formats and qualities
          </p>

          {/* Supported Platforms */}
          <div className="flex justify-center items-center space-x-4 sm:space-x-6 mb-8">
            <div className="glass-white p-3 sm:p-4 rounded-xl shadow-lg transform hover:scale-110 transition-all duration-300">
              <Youtube className="w-6 h-6 sm:w-8 sm:h-8 text-red-600" />
            </div>
            <div className="glass-white p-3 sm:p-4 rounded-xl shadow-lg transform hover:scale-110 transition-all duration-300">
              <Facebook className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
            </div>
            <div className="glass-white p-3 sm:p-4 rounded-xl shadow-lg transform hover:scale-110 transition-all duration-300">
              <Instagram className="w-6 h-6 sm:w-8 sm:h-8 text-pink-600" />
            </div>
          </div>
        </div>

        {/* Search Form */}
        <div className="glass-white rounded-3xl p-6 sm:p-8 shadow-2xl mb-8 sm:mb-12 animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste video URL here (YouTube, Facebook, or Instagram)"
                className="w-full px-6 py-4 sm:py-5 pr-32 rounded-2xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-all duration-300 text-base sm:text-lg text-gray-800 placeholder-gray-400"
                disabled={loading}
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-2">
                {url && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="px-4 py-2 text-gray-500 hover:text-gray-700 font-medium transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !url.trim()}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 sm:py-5 rounded-2xl font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-3"
            >
              {loading ? (
                <>
                  <Loader className="w-6 h-6 animate-spin" />
                  <span>Fetching Video...</span>
                </>
              ) : (
                <>
                  <Search className="w-6 h-6" />
                  <span>Get Video</span>
                </>
              )}
            </button>
          </form>

          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl animate-fade-in">
              <p className="text-red-600 font-medium text-center">{error}</p>
            </div>
          )}
        </div>

        {/* Video Preview */}
        {videoData && (
          <div className="animate-fade-in">
            <VideoPreview videoData={videoData} />
          </div>
        )}

        {/* How it Works */}
        {!videoData && !loading && (
          <div className="glass-white rounded-3xl p-6 sm:p-8 shadow-xl animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  step: '1',
                  title: 'Paste URL',
                  description: 'Copy and paste the video link from YouTube, Facebook, or Instagram'
                },
                {
                  step: '2',
                  title: 'Choose Quality',
                  description: 'Select your preferred video quality and format'
                },
                {
                  step: '3',
                  title: 'Download',
                  description: 'Click download and save the video to your device'
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="text-center p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-blue-50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home