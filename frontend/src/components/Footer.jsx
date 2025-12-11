import { Heart, Github, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="glass border-t border-white/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center space-y-4">
          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110"
            >
              <Github className="w-5 h-5 text-white" />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110"
            >
              <Linkedin className="w-5 h-5 text-white" />
            </a>

            <a
              href="mailto:asry@example.com"
              className="bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all duration-300 hover:scale-110"
            >
              <Mail className="w-5 h-5 text-white" />
            </a>
          </div>

          {/* Copyright */}
          <div className="flex items-center space-x-2 text-white/80 text-sm">
            <span>© {currentYear} Built with</span>
            <Heart className="w-4 h-4 text-red-400 fill-red-400 animate-pulse" />
            <span>by</span>
            <span className="font-bold text-white">Asry Ahamed</span>
          </div>

          {/* Description */}
          <p className="text-white/60 text-xs text-center max-w-md">
            Free video downloader for YouTube, Facebook, and Instagram.
            Download videos in multiple formats and qualities.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
