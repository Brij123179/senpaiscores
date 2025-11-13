import UpcomingCard from '../components/UpcomingCard'
import { motion } from 'framer-motion'

const upcoming = [
  { 
    id: 'u1', 
    title: 'Chainsaw Man Season 2', 
    genre: ['Action', 'Horror', 'Dark Fantasy'], 
    rating: 'TBA', 
    year: 2025, 
    episodes: 12, 
    status: 'Upcoming', 
    description: 'The devilish action continues in this highly anticipated sequel. Denji returns with more chainsaw mayhem and heart-wrenching drama.', 
    cover: 'https://images.unsplash.com/photo-1620207418302-439b387441b0?w=400&h=600&fit=crop',
    studios: 'MAPPA',
    releaseDate: 'Spring 2025'
  },
  { 
    id: 'u2', 
    title: 'Blue Lock Season 3', 
    genre: ['Sports', 'Drama', 'Psychological'], 
    rating: 'TBA', 
    year: 2025, 
    episodes: 24, 
    status: 'Upcoming', 
    description: 'The battle to become the world\'s best striker intensifies. New challenges and rivalries push the players to their limits.', 
    cover: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=600&fit=crop',
    studios: '8bit',
    releaseDate: 'Summer 2025'
  },
  { 
    id: 'u3', 
    title: 'Haikyuu!! Movie: The Dumpster Battle', 
    genre: ['Sports', 'Drama', 'School'], 
    rating: 'TBA', 
    year: 2025, 
    episodes: 1, 
    status: 'Upcoming', 
    description: 'The final battle comes to the big screen. Karasuno vs Nekoma in the ultimate showdown. Don\'t miss the conclusion!', 
    cover: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400&h=600&fit=crop',
    studios: 'Production I.G',
    releaseDate: 'February 2025'
  },
  { 
    id: 'u4', 
    title: 'Jujutsu Kaisen Season 3', 
    genre: ['Action', 'Supernatural', 'Dark Fantasy'], 
    rating: 'TBA', 
    year: 2025, 
    episodes: 24, 
    status: 'Upcoming', 
    description: 'New curses and battles await the jujutsu sorcerers. The Culling Game arc brings unprecedented danger and revelations.', 
    cover: 'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400&h=600&fit=crop',
    studios: 'MAPPA',
    releaseDate: 'Fall 2025'
  },
  { 
    id: 'u5', 
    title: 'Vinland Saga Season 3', 
    genre: ['Action', 'Historical', 'Drama'], 
    rating: 'TBA', 
    year: 2026, 
    episodes: 24, 
    status: 'Upcoming', 
    description: 'Thorfinn\'s journey continues as he seeks to build a peaceful land. Epic historical storytelling returns.', 
    cover: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=400&h=600&fit=crop',
    studios: 'MAPPA',
    releaseDate: 'Winter 2026'
  },
  { 
    id: 'u6', 
    title: 'Mob Psycho 100 Season 4', 
    genre: ['Action', 'Comedy', 'Supernatural'], 
    rating: 'TBA', 
    year: 2026, 
    episodes: 12, 
    status: 'Announced', 
    description: 'Mob returns with more psychic powers and life lessons. The beloved series continues its unique blend of action and heart.', 
    cover: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=400&h=600&fit=crop',
    studios: 'Bones',
    releaseDate: 'TBA 2026'
  }
]

export default function Upcoming() {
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
        <span className="text-3xl md:text-4xl">�</span>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500">
          Upcoming Releases
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sm md:text-base text-gray-400 mb-8"
      >
        Get ready to score these upcoming releases! 🎬 • {upcoming.length} titles coming soon
      </motion.p>
      
      {/* Season Filter Info */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6 flex flex-wrap gap-3"
      >
        <div className="px-4 py-2 bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-lg text-sm">
          <span className="text-green-400 font-semibold">🌸 Spring 2025:</span> <span className="text-gray-300">1 title</span>
        </div>
        <div className="px-4 py-2 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/30 rounded-lg text-sm">
          <span className="text-cyan-400 font-semibold">☀️ Summer 2025:</span> <span className="text-gray-300">1 title</span>
        </div>
        <div className="px-4 py-2 bg-gradient-to-r from-orange-600/20 to-red-600/20 border border-orange-500/30 rounded-lg text-sm">
          <span className="text-orange-400 font-semibold">🍂 Fall 2025:</span> <span className="text-gray-300">1 title</span>
        </div>
        <div className="px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-lg text-sm">
          <span className="text-blue-400 font-semibold">❄️ Winter 2026:</span> <span className="text-gray-300">1 title</span>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {upcoming.map((a, i) => (
          <div key={a.id} className="relative">
            {a.releaseDate && a.releaseDate !== 'TBA 2026' && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: i * 0.1 + 0.3, type: 'spring' }}
                className="absolute -top-3 -right-3 z-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full px-3 py-1 text-xs font-bold text-white shadow-lg"
              >
                {a.releaseDate}
              </motion.div>
            )}
            <UpcomingCard anime={a} index={i} />
          </div>
        ))}
      </div>
    </motion.div>
  )
}
