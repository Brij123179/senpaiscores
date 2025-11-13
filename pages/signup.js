import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/router'
import Link from 'next/link'

export default function SignUp() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})
  
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }
  
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required'
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setIsLoading(true)
    // Simulate sign up
    setTimeout(() => {
      alert(`Welcome to SenpaiScores, ${formData.username}! 🎯\n\nYour account has been created successfully!\n\nEmail: ${formData.email}\n\n(Demo: Real authentication coming soon)`)
      setIsLoading(false)
      router.push('/')
    }, 1500)
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500">
              Join SenpaiScores! 🎯
            </span>
          </h1>
          <p className="text-gray-400">
            Create your account and start scoring anime like a true senpai!
          </p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-slate-800 to-slate-700 p-8 rounded-xl shadow-2xl space-y-5 border border-slate-700"
          onSubmit={handleSubmit}
        >
          {/* Username */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-200">
              Username <span className="text-orange-400">*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 bg-slate-900/50 border ${errors.username ? 'border-red-500' : 'border-slate-600'} rounded-lg focus:outline-none focus:border-orange-500 transition text-white`}
              placeholder="Enter your username"
            />
            {errors.username && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-xs mt-1"
              >
                ⚠️ {errors.username}
              </motion.p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-200">
              Email <span className="text-orange-400">*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 bg-slate-900/50 border ${errors.email ? 'border-red-500' : 'border-slate-600'} rounded-lg focus:outline-none focus:border-orange-500 transition text-white`}
              placeholder="your.email@example.com"
            />
            {errors.email && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-xs mt-1"
              >
                ⚠️ {errors.email}
              </motion.p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-200">
              Password <span className="text-orange-400">*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 bg-slate-900/50 border ${errors.password ? 'border-red-500' : 'border-slate-600'} rounded-lg focus:outline-none focus:border-orange-500 transition text-white`}
              placeholder="Create a strong password"
            />
            {errors.password && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-xs mt-1"
              >
                ⚠️ {errors.password}
              </motion.p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-200">
              Confirm Password <span className="text-orange-400">*</span>
            </label>
            <motion.input
              whileFocus={{ scale: 1.01 }}
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 bg-slate-900/50 border ${errors.confirmPassword ? 'border-red-500' : 'border-slate-600'} rounded-lg focus:outline-none focus:border-orange-500 transition text-white`}
              placeholder="Confirm your password"
            />
            {errors.confirmPassword && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-400 text-xs mt-1"
              >
                ⚠️ {errors.confirmPassword}
              </motion.p>
            )}
          </div>

          {/* Terms */}
          <div className="flex items-start gap-2 text-sm text-gray-400">
            <input type="checkbox" className="mt-1" required />
            <label>
              I agree to the <span className="text-orange-400 hover:underline cursor-pointer">Terms of Service</span> and <span className="text-pink-400 hover:underline cursor-pointer">Privacy Policy</span>
            </label>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg font-semibold text-white shadow-lg hover:shadow-xl transition-shadow hover:from-orange-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '⏳ Creating Account...' : '🚀 Create Account'}
          </motion.button>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-slate-700 text-gray-400">OR</span>
            </div>
          </div>

          {/* Social Sign Up */}
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => alert('Demo: Google Sign Up coming soon!')}
              className="w-full py-2.5 bg-white text-gray-800 rounded-lg font-semibold transition hover:bg-gray-100 flex items-center justify-center gap-2"
            >
              <span className="text-xl">🔍</span>
              Continue with Google
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => alert('Demo: Discord Sign Up coming soon!')}
              className="w-full py-2.5 bg-indigo-600 text-white rounded-lg font-semibold transition hover:bg-indigo-700 flex items-center justify-center gap-2"
            >
              <span className="text-xl">💬</span>
              Continue with Discord
            </motion.button>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-orange-400 hover:text-pink-400 hover:underline transition font-semibold">
              Sign In
            </Link>
          </p>
          
          <button 
            type="button"
            onClick={() => router.push('/')}
            className="w-full mt-2 text-sm text-gray-500 hover:text-gray-300 transition"
          >
            ← Back to Home
          </button>
        </motion.form>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 grid grid-cols-3 gap-4 text-center"
        >
          <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
            <div className="text-2xl mb-1">📊</div>
            <div className="text-xs text-gray-400">Track & Score</div>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
            <div className="text-2xl mb-1">👥</div>
            <div className="text-xs text-gray-400">Join Community</div>
          </div>
          <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
            <div className="text-2xl mb-1">🏆</div>
            <div className="text-xs text-gray-400">Earn Badges</div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
