import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-slate-800 to-slate-700 shadow-md sticky top-0 z-50"
    >
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight hover:opacity-80 transition">
          <span className="text-3xl">🎯</span>
          <span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            SenpaiScores
          </span>
        </Link>
        <nav className="space-x-4 hidden md:flex">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/genres">Genres</NavLink>
          <NavLink href="/top-rated">Top Rated</NavLink>
          <NavLink href="/reviews">Reviews</NavLink>
          <NavLink href="/community">Community</NavLink>
          <NavLink href="/upcoming">Upcoming</NavLink>
          <NavLink href="/login">Login</NavLink>
          <Link href="/signup" className="text-sm px-4 py-2 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg hover:from-orange-600 hover:to-pink-600 transition font-semibold">
            Sign Up
          </Link>
        </nav>
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </motion.header>
  )
}

function NavLink({ href, children }) {
  return (
    <Link href={href} className="text-sm px-3 py-2 rounded hover:bg-slate-600 transition">{children}</Link>
  )
}

function MobileMenu() {
  return (
    <details className="relative">
      <summary className="cursor-pointer px-2 py-1">Menu</summary>
      <div className="absolute right-0 mt-2 w-40 bg-slate-800 rounded shadow-lg">
        <MobileLink href="/">Home</MobileLink>
        <MobileLink href="/genres">Genres</MobileLink>
        <MobileLink href="/top-rated">Top Rated</MobileLink>
        <MobileLink href="/reviews">Reviews</MobileLink>
        <MobileLink href="/community">Community</MobileLink>
        <MobileLink href="/upcoming">Upcoming</MobileLink>
        <MobileLink href="/login">Login</MobileLink>
        <Link href="/signup" className="block mx-4 my-2 px-4 py-2 text-sm text-center bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 rounded-lg font-semibold transition">
          Sign Up
        </Link>
      </div>
    </details>
  )
}

function MobileLink({ href, children }) {
  return (
    <Link href={href} className="block px-4 py-2 text-sm hover:bg-slate-700">{children}</Link>
  )
}
