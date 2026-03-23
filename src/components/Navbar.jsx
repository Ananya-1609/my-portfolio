import { useEffect, useState } from 'react'
import { FaMoon, FaSun } from 'react-icons/fa6'
import { navLinks, profile } from '../assets/portfolioData'

function Navbar() {
  const [theme, setTheme] = useState('dark')
  const [tapCount, setTapCount] = useState(0)
  const unlocked = tapCount >= 5

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <header className="sticky top-0 z-[100] border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 md:px-8">
        <a
          href="#home"
          onClick={() => setTapCount((prev) => prev + 1)}
          className="font-['Space_Grotesk'] text-lg font-semibold tracking-wide text-white"
        >
          {profile.name}
        </a>

        {unlocked ? (
          <span className="hidden rounded-full border border-emerald-300/40 bg-emerald-400/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-emerald-200 md:block">
            Secret Mode
          </span>
        ) : null}

        <nav className="hidden gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1 text-sm text-slate-300 transition hover:bg-white/5 hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          className="rounded-full border border-white/15 bg-slate-900/60 p-2 text-slate-200 transition hover:border-cyan-300 hover:text-cyan-200"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FaSun size={14} /> : <FaMoon size={14} />}
        </button>
      </div>
    </header>
  )
}

export default Navbar
