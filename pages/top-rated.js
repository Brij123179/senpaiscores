import AnimeCard from '../components/AnimeCard'
import { sampleAnime } from '../data/anime'
import { motion } from 'framer-motion'

export default function TopRated() {
  const sorted = [...sampleAnime].sort((a,b) => b.rating - a.rating)
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-3"
      >
        <span className="text-4xl md:text-5xl">🏆</span>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500">
          Top Scored Anime
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sm md:text-base text-gray-400 mb-8"
      >
        The highest scored anime by our SenpaiScores community 🎯
      </motion.p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
        {sorted.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="relative">
              {i < 3 && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: i * 0.1 + 0.3, type: 'spring' }}
                  className="absolute -top-3 -left-3 z-10 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg"
                >
                  #{i + 1}
                </motion.div>
              )}
              <AnimeCard anime={a} index={i} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
