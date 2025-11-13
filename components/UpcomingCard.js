import { motion } from 'framer-motion'

export default function UpcomingCard({ anime, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-gradient-to-br from-slate-800/80 to-slate-700/60 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow border border-slate-700/50"
    >
      {/* Cover Image */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={anime.cover} 
          alt={anime.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        
        {/* Rating Badge */}
        <div className="absolute top-3 left-3 bg-gradient-to-r from-green-500 to-emerald-500 px-3 py-1 rounded-full text-sm font-bold shadow-lg">
          {anime.rating === 'TBA' ? '📅 Coming Soon' : `⭐ ${anime.rating}`}
        </div>

        {/* Status Badge */}
        {anime.status && (
          <div className="absolute top-3 right-3 bg-cyan-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
            {anime.status === 'Announced' ? '📢 ANNOUNCED' : '🎬 UPCOMING'}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <h3 className="text-lg font-bold text-white line-clamp-2">{anime.title}</h3>
        
        {/* Release Date */}
        {anime.releaseDate && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-emerald-400">📆</span>
            <span className="text-emerald-300 font-semibold">{anime.releaseDate}</span>
          </div>
        )}

        {/* Studios & Episodes */}
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span className="flex items-center gap-1">
            <span>🎨</span>
            <span>{anime.studios}</span>
          </span>
          <span>{anime.episodes} {anime.episodes === 1 ? 'Movie' : 'Episodes'}</span>
        </div>

        {/* Genres */}
        <div className="flex flex-wrap gap-1.5">
          {anime.genre.slice(0, 3).map(g => (
            <span 
              key={g} 
              className="px-2 py-0.5 bg-slate-700/50 rounded-full text-xs text-gray-300 border border-slate-600/30"
            >
              {g}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
          {anime.description}
        </p>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => alert(`${anime.title}\n\n${anime.description}\n\nRelease: ${anime.releaseDate}\nStudio: ${anime.studios}\n\n🔔 Set a reminder to watch when it releases!`)}
          className="w-full mt-2 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-lg text-sm font-semibold transition shadow-md"
        >
          🔔 Set Reminder
        </motion.button>
      </div>
    </motion.article>
  )
}
