import AnimeCard from '../../components/AnimeCard'
import { sampleAnime } from '../../data/anime'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Reviews() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3"
      >
        <span className="text-3xl md:text-4xl">🎯</span>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500">
          Senpai Reviews & Scores
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sm md:text-base text-gray-400 mb-8"
      >
        Read expert reviews and community scores from fellow senpai 📊
      </motion.p>
      
      <div className="space-y-5">
        {sampleAnime.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.01 }}
            className="p-6 rounded-xl bg-gradient-to-r from-slate-800 to-slate-700 border border-slate-700/50 hover:border-indigo-500/50 transition-all"
          >
            <div className="flex items-start gap-5">
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="w-20 h-28 bg-slate-600 rounded-lg flex-shrink-0 overflow-hidden relative"
              >
                <img src={a.cover} alt={a.title} className="w-full h-full object-cover" />
              </motion.div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <Link href={`/reviews/${a.id}`} className="text-xl font-bold hover:text-indigo-400 transition">
                      {a.title}
                    </Link>
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-400">
                      <span>★ {a.rating}</span>
                      <span>•</span>
                      <span>{a.year}</span>
                      <span>•</span>
                      <span>{a.episodes} episodes</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm mb-3">{a.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {a.genre.slice(0, 3).map(g => (
                      <span key={g} className="text-xs px-2 py-1 rounded-full bg-indigo-600/30 text-indigo-200 border border-indigo-500/30">
                        {g}
                      </span>
                    ))}
                  </div>
                  <Link href={`/reviews/${a.id}`} className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">
                    Read full review →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
