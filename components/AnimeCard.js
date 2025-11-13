import { motion } from 'framer-motion'
import { useRouter } from 'next/router'

export default function AnimeCard({ anime, index = 0 }) {
  const router = useRouter()
  
  const handleClick = () => {
    router.push(`/reviews/${anime.id}`)
  }
  
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={handleClick}
      className="bg-gradient-to-br from-slate-800/80 to-slate-700/60 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow border border-slate-700/50 cursor-pointer"
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="w-24 h-32 bg-gradient-to-br from-slate-700 to-slate-600 rounded-lg flex-shrink-0 relative overflow-hidden shadow-lg"
          >
            <img 
              src={anime.cover || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop'} 
              alt={anime.title} 
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute top-1 right-1 bg-black/80 px-2 py-0.5 rounded text-xs font-bold text-yellow-400 backdrop-blur-sm">
              ★ {anime.rating}
            </div>
            {anime.status === 'Ongoing' && (
              <div className="absolute bottom-1 left-1 bg-green-500/80 px-2 py-0.5 rounded text-xs font-bold text-white backdrop-blur-sm">
                ONGOING
              </div>
            )}
          </motion.div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-white mb-1 truncate hover:text-indigo-400 transition cursor-pointer">
              {anime.title}
            </h3>
            {anime.year && (
              <div className="text-xs text-gray-400 mb-2 flex items-center gap-2">
                <span>{anime.year}</span>
                <span>•</span>
                <span>{anime.episodes} eps</span>
                <span>•</span>
                <span className={anime.status === 'Ongoing' ? 'text-green-400' : 'text-gray-400'}>
                  {anime.status}
                </span>
              </div>
            )}
            <p className="text-sm text-gray-300 line-clamp-2 mb-3">{anime.description}</p>
            {anime.studios && (
              <div className="text-xs text-gray-400 mb-2">
                Studio: <span className="text-indigo-300">{anime.studios}</span>
              </div>
            )}
            <div className="flex flex-wrap gap-1.5 mb-2">
              {anime.genre.slice(0, 3).map((g, i) => (
                <motion.span
                  key={g}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + i * 0.05 }}
                  className="text-xs px-2 py-1 rounded-full bg-indigo-600/30 text-indigo-200 border border-indigo-500/30"
                >
                  {g}
                </motion.span>
              ))}
            </div>
            {anime.popularity && (
              <div className="text-xs text-gray-500 flex items-center gap-1">
                <span>👥</span>
                <span>{(anime.popularity / 1000).toFixed(1)}k members</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
