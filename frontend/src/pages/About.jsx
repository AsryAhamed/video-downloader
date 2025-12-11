import { Download, Zap, Shield, Heart, Target, Users } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Download videos in seconds with our optimized servers'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Your privacy is our priority. No data storage or tracking'
    },
    {
      icon: Download,
      title: 'Multiple Formats',
      description: 'Download in MP4, MP3, and various quality options'
    },
    {
      icon: Heart,
      title: 'Free Forever',
      description: 'No hidden costs, no subscriptions. Completely free to use'
    }
  ]

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 backdrop-blur-lg p-4 rounded-2xl shadow-2xl">
              <Target className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 sm:mb-6">
            About
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300">
              {' '}VidDownloader
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            The simplest and most powerful way to download videos from your favorite platforms
          </p>
        </div>

        {/* Mission Statement */}
        <div className="glass-white rounded-3xl p-6 sm:p-10 shadow-2xl mb-8 sm:mb-12 animate-slide-up">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center justify-center space-x-3">
            <Users className="w-8 h-8 text-purple-600" />
            <span>Our Mission</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
            We believe everyone should have easy access to download and save their favorite videos. 
            VidDownloader was created to provide a simple, fast, and reliable solution for downloading 
            videos from YouTube, Facebook, and Instagram without any hassle.
          </p>
        </div>

        {/* Features Grid */}
        <div className="glass-white rounded-3xl p-6 sm:p-10 shadow-2xl mb-8 sm:mb-12 animate-slide-up">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 sm:mb-12 text-center">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-blue-50 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Supported Platforms */}
        <div className="glass-white rounded-3xl p-6 sm:p-10 shadow-2xl animate-slide-up">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">
            Supported Platforms
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                name: 'YouTube',
                description: 'Download videos in multiple qualities including HD and 4K',
                color: 'from-red-500 to-red-600'
              },
              {
                name: 'Facebook',
                description: 'Save videos from your feed, pages, and groups',
                color: 'from-blue-600 to-blue-700'
              },
              {
                name: 'Instagram',
                description: 'Download posts, reels, and IGTV videos easily',
                color: 'from-pink-600 to-purple-600'
              }
            ].map((platform, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${platform.color} h-2 rounded-full mb-4`} />
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {platform.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {platform.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Developer Info */}
        <div className="mt-8 sm:mt-12 text-center glass-white rounded-3xl p-6 sm:p-8 shadow-xl animate-fade-in">
          <p className="text-gray-700 text-base sm:text-lg mb-2">
            Built with <Heart className="w-5 h-5 text-red-500 fill-red-500 inline-block animate-pulse" /> by
          </p>
          <p className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600">
            Asry Ahamed
          </p>
        </div>
      </div>
    </div>
  )
}

export default About