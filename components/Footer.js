import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-12 py-12 bg-slate-800/50 border-t border-slate-700">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span className="text-2xl">🎯</span>
              <span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                SenpaiScores
              </span>
            </h3>
            <p className="text-sm text-gray-400">Your ultimate anime scoring platform. Rate, review, and discover the best anime with fellow senpai!</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Browse</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/genres" className="hover:text-indigo-400 transition">Genres</Link></li>
              <li><Link href="/top-rated" className="hover:text-indigo-400 transition">Top Rated</Link></li>
              <li><Link href="/upcoming" className="hover:text-indigo-400 transition">Upcoming</Link></li>
              <li><Link href="/login" className="hover:text-indigo-400 transition">Login</Link></li>
              <li><Link href="/signup" className="hover:text-indigo-400 transition">Sign Up</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Community</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link href="/community" className="hover:text-indigo-400 transition">Forums</Link></li>
              <li><Link href="/login" className="hover:text-indigo-400 transition">Login</Link></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Guidelines coming soon!') }} className="hover:text-indigo-400 transition cursor-pointer">Guidelines</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert('Support: support@senpaiscores.com') }} className="hover:text-indigo-400 transition cursor-pointer">Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-gray-200">Follow Us</h4>
            <div className="flex gap-3">
              <motion.a whileHover={{ scale: 1.2 }} href="#" onClick={(e) => { e.preventDefault(); alert('Follow us on X (Twitter)!') }} className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center hover:bg-indigo-600 transition">
                <span className="text-sm">𝕏</span>
              </motion.a>
              <motion.a whileHover={{ scale: 1.2 }} href="#" onClick={(e) => { e.preventDefault(); alert('Like us on Facebook!') }} className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center hover:bg-indigo-600 transition">
                <span className="text-sm">📘</span>
              </motion.a>
              <motion.a whileHover={{ scale: 1.2 }} href="#" onClick={(e) => { e.preventDefault(); alert('Join our Discord!') }} className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center hover:bg-indigo-600 transition">
                <span className="text-sm">💬</span>
              </motion.a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-700 text-center text-xs md:text-sm text-gray-500">
          <p>© {new Date().getFullYear()} SenpaiScores. Built with Next.js, React & Framer Motion. All rights reserved.</p>
          <p className="mt-2 text-xs text-gray-600">Made with ❤️ by anime fans, for anime fans 🎌</p>
        </div>
      </div>
    </footer>
  )
}
