import { Download, Music, Image, Clock, Eye, User, Loader } from 'lucide-react'
import { useState } from 'react'
import axios from 'axios'
import PlatformBadge from './PlatformBadge'

const VideoPreview = ({ videoData }) => {
  const [downloading, setDownloading] = useState(false)
  const [selectedQuality, setSelectedQuality] = useState('')
  const [downloadProgress, setDownloadProgress] = useState('')

  const handleDownload = async (format) => {
    try {
      setDownloading(true)
      setDownloadProgress('Preparing download...')

      const selectedItag = selectedQuality || videoData.formats[0]?.itag

      if (videoData.platform === 'youtube') {
        if (format === 'mp3') {
          alert('MP3 conversion feature coming soon!')
          setDownloading(false)
          return
        }

        setDownloadProgress('Getting download link...')

        // Get download URL from backend
        const response = await axios.post('http://localhost:5000/api/download', {
          url: videoData.url,
          format: format,
          quality: selectedItag,
        })

        if (response.data.success && response.data.downloadUrl) {
          setDownloadProgress('Starting download...')

          // Open download URL in new tab
          const link = document.createElement('a')
          link.href = response.data.downloadUrl
          link.target = '_blank'
          link.download = response.data.filename || 'video.mp4'
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)

          setDownloadProgress('Download started!')

          setTimeout(() => {
            setDownloadProgress('')
            setDownloading(false)
          }, 2000)
        } else {
          throw new Error(response.data.message || 'Failed to get download link')
        }
      } else {
        alert('Download feature for this platform is coming soon!')
        setDownloading(false)
      }
    } catch (error) {
      console.error('Download error:', error)
      alert('Failed to download video. Please try again.')
      setDownloadProgress('')
      setDownloading(false)
    }
  }

  const formatDuration = (seconds) => {
    if (seconds === 'N/A') return 'N/A'
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="glass-white rounded-3xl p-6 sm:p-8 shadow-2xl animate-slide-up max-w-4xl mx-auto">
      {/* Platform Badge */}
      <div className="flex justify-center mb-6">
        <PlatformBadge platform={videoData.platform} />
      </div>

      {/* Thumbnail */}
      <div className="relative rounded-2xl overflow-hidden shadow-xl mb-6 group">
        <img
          src={videoData.thumbnail}
          alt={videoData.title}
          className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Video Info */}
      <div className="space-y-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 leading-tight">
          {videoData.title}
        </h2>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
          {videoData.channel && (
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>{videoData.channel}</span>
            </div>
          )}
          {videoData.duration && (
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(videoData.duration)}</span>
            </div>
          )}
          {videoData.views && (
            <div className="flex items-center space-x-2">
              <Eye className="w-4 h-4" />
              <span>{parseInt(videoData.views).toLocaleString()} views</span>
            </div>
          )}
        </div>
      </div>

      {/* Quality Selector */}
      {videoData.formats && videoData.formats.length > 0 && (
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Select Quality ({videoData.formats.length} options available)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {videoData.formats.map((format, index) => (
              <button
                key={index}
                onClick={() => setSelectedQuality(format.itag)}
                disabled={downloading}
                className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedQuality === format.itag || (!selectedQuality && index === 0)
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {format.quality}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Download Progress */}
      {downloadProgress && (
        <div className="mb-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl flex items-center justify-center space-x-3">
          <Loader className="w-5 h-5 text-blue-600 animate-spin" />
          <span className="text-blue-700 font-medium">{downloadProgress}</span>
        </div>
      )}

      {/* Download Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* MP4 Download */}
        <button
          onClick={() => handleDownload('mp4')}
          disabled={downloading}
          className="flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {downloading ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              <span>Download MP4</span>
            </>
          )}
        </button>

        {/* MP3 Download (YouTube only) */}
        {videoData.platform === 'youtube' && (
          <button
            onClick={() => handleDownload('mp3')}
            disabled={downloading}
            className="flex items-center justify-center space-x-2 bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <Music className="w-5 h-5" />
            <span>Download MP3</span>
          </button>
        )}

        {/* Thumbnail Download */}
        <a
          href={videoData.thumbnail}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center space-x-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          <Image className="w-5 h-5" />
          <span>Thumbnail</span>
        </a>
      </div>
    </div>
  )
}

export default VideoPreview
