import { motion } from 'framer-motion'
import { useRouter } from 'next/router'

const posts = [
  { id: 1, title: 'What are your top 10 anime of all time?', author: 'AnimeUser123', replies: 45, likes: 128 },
  { id: 2, title: 'Best openings this season', author: 'MusicLover', replies: 23, likes: 89 },
  { id: 3, title: 'Recommendations for slice-of-life series', author: 'ChillVibes', replies: 67, likes: 201 },
  { id: 4, title: 'Attack on Titan finale discussion', author: 'TitanFan', replies: 152, likes: 456 },
  { id: 5, title: 'Hidden gems you should watch', author: 'AnimeExplorer', replies: 34, likes: 167 }
]

const users = [
  { name: 'AnimeUser123', status: 'online', watching: 'Demon Slayer' },
  { name: 'MusicLover', status: 'online', watching: 'Your Lie in April' },
  { name: 'ChillVibes', status: 'away', watching: 'Non Non Biyori' },
  { name: 'TitanFan', status: 'online', watching: 'Attack on Titan' }
]

export default function Community() {
  const router = useRouter()
  
  const handlePostClick = (postId) => {
    alert(`Opening discussion: ${posts.find(p => p.id === postId)?.title}\n\n(Demo: Forum integration coming soon!)`)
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
        className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3"
      >
        <span className="text-3xl md:text-4xl">�</span>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500">
          Senpai Community
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-sm md:text-base text-gray-400 mb-8"
      >
        Connect with 50K+ otaku, share scores, and discuss your favorite anime! 🎌
      </motion.p>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl font-semibold mb-4"
          >
            🔥 Trending Discussions
          </motion.h3>
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              whileHover={{ scale: 1.02, x: 5 }}
              onClick={() => handlePostClick(post.id)}
              className="bg-gradient-to-r from-slate-800 to-slate-700 p-5 rounded-xl cursor-pointer border border-slate-700/50 hover:border-indigo-500/50 transition-all"
            >
              <h4 className="font-semibold text-white mb-2">{post.title}</h4>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <span>by <span className="text-indigo-400">{post.author}</span></span>
                <span>💬 {post.replies} replies</span>
                <span>❤️ {post.likes} likes</span>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-slate-800 p-6 rounded-xl border border-slate-700"
          >
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Active Users
            </h3>
            <div className="space-y-3">
              {users.map((user, i) => (
                <motion.div
                  key={user.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-700/50 transition"
                >
                  <div className="relative">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                      {user.name[0]}
                    </div>
                    <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-slate-800 ${user.status === 'online' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{user.name}</div>
                    <div className="text-xs text-gray-400 truncate">Watching: {user.watching}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
