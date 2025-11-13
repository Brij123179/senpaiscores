import { useRouter } from 'next/router'
import { sampleAnime } from '../../data/anime'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function ReviewPage() {
  const router = useRouter()
  const { id } = router.query
  const anime = sampleAnime.find(a => a.id === id)
  const [addedToList, setAddedToList] = useState(false)

  if (!anime) return <p>Loading...</p>

  const handleAddToList = () => {
    setAddedToList(true)
    setTimeout(() => setAddedToList(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-6"
      >
        {anime.title}
      </motion.h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-2"
        >
          <div className="bg-slate-800 p-8 rounded-xl border border-slate-700">
            <div className="flex items-center gap-4 mb-6">
              <div className="px-4 py-2 bg-yellow-500/20 text-yellow-400 rounded-lg font-bold text-lg">
                ★ {anime.rating}
              </div>
              <div className="text-gray-400">
                {anime.year} • {anime.episodes} episodes • {anime.status}
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">Review</h2>
            <div className="text-gray-200 space-y-4 leading-relaxed">
              <p>
                {anime.title} is a masterfully crafted anime that delivers on every front. From its compelling narrative 
                to stunning visuals, this series has earned its place among the greats.
              </p>
              <p>
                The story follows an engaging premise that keeps viewers hooked from start to finish. Character development 
                is exceptional, with each protagonist growing in meaningful ways throughout the series. The animation quality 
                is consistently high, with action sequences that are both thrilling and beautifully choreographed.
              </p>
              <p>
                What sets this anime apart is its ability to balance intense action with quieter, emotional moments. The soundtrack 
                perfectly complements each scene, enhancing the overall viewing experience. Studio {anime.studios} has truly outdone 
                themselves with this production.
              </p>
              <p className="font-semibold text-white">
                Verdict: A must-watch for any anime fan. Highly recommended!
              </p>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-700">
              <h3 className="text-xl font-bold mb-4">Ratings Breakdown</h3>
              <div className="space-y-3">
                <RatingBar label="Story" value={9.2} />
                <RatingBar label="Animation" value={9.5} />
                <RatingBar label="Characters" value={9.0} />
                <RatingBar label="Music" value={8.8} />
                <RatingBar label="Overall" value={anime.rating} />
              </div>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 sticky top-24">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="w-full h-80 bg-slate-700 rounded-lg mb-6 overflow-hidden"
            >
              <img src={anime.cover} alt={anime.title} className="w-full h-full object-cover" />
            </motion.div>
            
            <div className="space-y-3 text-sm">
              <div>
                <span className="text-gray-400">Genres:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {anime.genre.map(g => (
                    <span key={g} className="px-2 py-1 bg-indigo-600/30 text-indigo-200 rounded border border-indigo-500/30">
                      {g}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-gray-400">Studio:</span>
                <span className="ml-2 text-white">{anime.studios}</span>
              </div>
              <div>
                <span className="text-gray-400">Year:</span>
                <span className="ml-2 text-white">{anime.year}</span>
              </div>
              <div>
                <span className="text-gray-400">Episodes:</span>
                <span className="ml-2 text-white">{anime.episodes}</span>
              </div>
              <div>
                <span className="text-gray-400">Status:</span>
                <span className="ml-2 text-white">{anime.status}</span>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToList}
              className={`w-full mt-6 py-3 rounded-lg font-semibold transition ${
                addedToList 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {addedToList ? '✓ Added to List!' : '+ Add to List'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/reviews')}
              className="w-full mt-3 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition"
            >
              ← Back to Reviews
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function RatingBar({ label, value }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-400">{label}</span>
        <span className="text-white font-semibold">{value}/10</span>
      </div>
      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value * 10}%` }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
        />
      </div>
    </div>
  )
}
