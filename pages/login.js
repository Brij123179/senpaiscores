import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/router'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  
  const handleSubmit = (e) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate login
    setTimeout(() => {
      alert('Demo: Login successful! 🎯\nWelcome back, Senpai!')
      setIsLoading(false)
      router.push('/')
    }, 1500)
  }
  
  return (
    <div className="max-w-md mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-4xl font-bold mb-2 text-center bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500"
        >
          🎯 Welcome Back, Senpai!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm md:text-base text-gray-400 text-center mb-8"
        >
          Sign in to score anime and join your senpai community 🌟
        </motion.p>
        <motion.form 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-slate-800 to-slate-700 p-8 rounded-xl shadow-2xl space-y-5 border border-slate-700"
          onSubmit={handleSubmit}
        >
          <label className="block">
            <span className="text-sm font-medium text-gray-300 mb-2 block">Email</span>
            <motion.input
              whileFocus={{ scale: 1.02 }}
              value={email}
              onChange={e=>setEmail(e.target.value)}
              type="email"
              placeholder="you@example.com"
              className="block w-full rounded-lg bg-slate-900/50 border border-slate-600 p-3 text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-gray-300 mb-2 block">Password</span>
            <motion.input
              whileFocus={{ scale: 1.02 }}
              type="password"
              value={password}
              onChange={e=>setPassword(e.target.value)}
              placeholder="••••••••"
              className="block w-full rounded-lg bg-slate-900/50 border border-slate-600 p-3 text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 transition"
            />
          </label>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-shadow hover:from-orange-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '⏳ Signing in...' : '🎯 Sign In'}
          </motion.button>
          <p className="text-center text-sm text-gray-400 mt-4">
            Don't have an account?{' '}
            <button type="button" onClick={() => router.push('/signup')} className="text-orange-400 hover:text-pink-400 hover:underline transition cursor-pointer font-semibold">Sign Up</button>
          </p>
          <button 
            type="button"
            onClick={() => router.push('/')}
            className="w-full mt-2 text-sm text-gray-500 hover:text-gray-300 transition"
          >
            ← Back to Home
          </button>
        </motion.form>
      </motion.div>
    </div>
  )
}
