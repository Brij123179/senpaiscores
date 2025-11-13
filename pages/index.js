import AnimeCard from '../components/AnimeCard'
import { sampleAnime } from '../data/anime'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/router'

export default function Home() {
  const router = useRouter()
  const topRated = [...sampleAnime].sort((a,b) => b.rating - a.rating).slice(0, 3)
  
  return (
    <>
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="rounded-xl p-10 mb-10 bg-gradient-to-r from-indigo-700 via-purple-700 to-slate-700 shadow-2xl relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(67, 56, 202, 0.95), rgba(126, 34, 206, 0.95), rgba(51, 65, 85, 0.95)), url(${topRated[0]?.banner || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&h=400&fit=crop'})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
          <div className="relative z-10">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg"
            >
              Welcome to <span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">SenpaiScores</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-3 text-base md:text-lg text-gray-100 max-w-2xl drop-shadow"
            >
              Your ultimate anime scoring platform! Rate, review, and discover the best anime series. Join thousands of senpai and otaku fans worldwide!
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 flex flex-wrap items-center gap-4 md:gap-6 text-xs md:text-sm text-gray-200"
            >
              <div className="flex items-center gap-2">
                <span className="text-xl md:text-2xl">📺</span>
                <span>{sampleAnime.length}+ Anime</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl md:text-2xl">🎯</span>
                <span>Score System</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl md:text-2xl">⭐</span>
                <span>Expert Reviews</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl md:text-2xl">👥</span>
                <span>50K+ Members</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-6 flex flex-wrap gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/genres')}
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-pink-600 transition shadow-lg cursor-pointer"
              >
                🎯 Browse Scores
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/top-rated')}
                className="px-6 py-3 bg-purple-600/30 text-white rounded-lg font-semibold hover:bg-purple-600/50 transition border border-purple-400/30 backdrop-blur-sm cursor-pointer"
              >
                ⭐ Top Scored
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        <section className="mb-10">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2"
          >
            <span className="text-yellow-400 text-3xl">🏆</span> 
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Top Scored Anime
            </span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {topRated.map((a, i) => (
              <AnimeCard key={a.id} anime={a} index={i} />
            ))}
          </div>
        </section>

        <section>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl md:text-3xl font-bold mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2"
          >
            <span className="bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
              Featured Anime
            </span>
            <span className="text-xs md:text-sm font-normal text-gray-400">Showing {sampleAnime.length} titles</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {sampleAnime.map((a, i) => (
              <AnimeCard key={a.id} anime={a} index={i} />
            ))}
          </div>
        </section>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-12 p-6 md:p-8 rounded-xl bg-gradient-to-r from-orange-600/20 via-pink-600/20 to-purple-600/20 border border-pink-500/30 backdrop-blur-sm"
        >
          <div className="text-center">
            <motion.h2 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.9, type: 'spring' }}
              className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent"
            >
              🎯 Join the Senpai Community
            </motion.h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto text-sm md:text-base">
              Rate anime, share your scores, compete on leaderboards, and connect with fellow otaku worldwide!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/login')}
                className="px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 rounded-lg font-semibold transition shadow-lg cursor-pointer"
              >
                🚀 Sign Up Free
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/community')}
                className="px-8 py-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg font-semibold transition border border-slate-600 cursor-pointer"
              >
                📖 Learn More
              </motion.button>
            </div>
          </div>
        </motion.section>
      </motion.section>
    </>
  )
}
