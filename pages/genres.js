import AnimeCard from '../components/AnimeCard'
import { sampleAnime } from '../data/anime'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Genres() {
  const genres = Array.from(new Set(sampleAnime.flatMap(a => a.genre)))
  const [selected, setSelected] = useState('All')
  
  const filtered = selected === 'All' 
    ? sampleAnime 
    : sampleAnime.filter(a => a.genre.includes(selected))
  
  const handleGenreChange = (genre) => {
    setSelected(genre)
    // Smooth scroll to results
    setTimeout(() => {
      const resultsSection = document.getElementById('results')
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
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
        className="text-3xl md:text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500"
      >
        🎭 Browse by Genre
      </motion.h1>
      
      <div className="mb-8 flex flex-wrap gap-3">
        <GenreTag genre="All" selected={selected} setSelected={handleGenreChange} />
        {genres.map((g, i) => (
          <GenreTag key={g} genre={g} selected={selected} setSelected={handleGenreChange} delay={i * 0.05} />
        ))}
      </div>

      <div id="results">
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          key={selected}
          className="text-xl md:text-2xl font-semibold mb-4 text-gray-200"
        >
          {selected} <span className="text-gray-500 text-sm md:text-base">({filtered.length} anime)</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-5">
          {filtered.map((a, i) => <AnimeCard key={a.id} anime={a} index={i} />)}
        </div>
      </div>
    </motion.div>
  )
}

function GenreTag({ genre, selected, setSelected, delay = 0 }) {
  const isSelected = selected === genre
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setSelected(genre)}
      className={`px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${
        isSelected 
          ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg' 
          : 'bg-slate-800 text-gray-300 hover:bg-slate-700 hover:text-white'
      }`}
    >
      {genre}
    </motion.button>
  )
}
