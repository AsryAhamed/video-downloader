import { Youtube, Facebook, Instagram } from 'lucide-react'

const PlatformBadge = ({ platform }) => {
  const platforms = {
    youtube: {
      icon: Youtube,
      color: 'bg-red-500',
      label: 'YouTube'
    },
    facebook: {
      icon: Facebook,
      color: 'bg-blue-600',
      label: 'Facebook'
    },
    instagram: {
      icon: Instagram,
      color: 'bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500',
      label: 'Instagram'
    }
  }

  const config = platforms[platform]
  
  if (!config) return null

  const Icon = config.icon

  return (
    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-white shadow-md animate-fade-in">
      <div className={`${config.color} p-1.5 rounded-full`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
      <span className="font-semibold text-gray-800">{config.label}</span>
    </div>
  )
}

export default PlatformBadge