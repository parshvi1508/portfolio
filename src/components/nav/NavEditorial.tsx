'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Projects' },
  { href: '/publications', label: 'Insights' },
  { href: '#contact', label: 'Contact' },
]

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

export function NavEditorial() {
  const [scrolled, setScrolled] = useState(false)
  const [atHero, setAtHero] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  const [onDark, setOnDark] = useState(true)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 80)
      setAtHero(y < window.innerHeight * 0.8)

      const aboutEl = document.getElementById('about')
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect()
        const inAbout = rect.top < 64 && rect.bottom > 64
        setOnDark(y < window.innerHeight * 0.8 || inAbout)
      } else {
        setOnDark(y < window.innerHeight * 0.8)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const textColor = onDark ? 'text-white/80' : 'text-[var(--text-primary)]'
  const hoverColor = onDark ? 'hover:text-white' : 'hover:text-[var(--accent)]'

  return (
    <header
      className={[
        'nav-editorial',
        scrolled && !onDark ? 'scrolled' : '',
        scrolled && onDark ? 'scrolled-dark' : '',
        atHero ? 'at-hero' : '',
      ].join(' ')}
    >
      <nav
        className="mx-auto max-w-[1400px] px-6 sm:px-10 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className={`text-sm font-medium tracking-[0.1em] uppercase transition-colors ${textColor} ${hoverColor}`}
          aria-label="Parshvi Jain home"
        >
          Parshvi Jain
        </Link>

        <div className="hidden sm:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`nav-link-editorial ${textColor} ${hoverColor}`}
            >
              {l.label}
            </a>
          ))}
          <span
            className={`w-2 h-2 rounded-full ${onDark ? 'bg-white/40' : 'bg-[var(--accent)]'} transition-colors`}
            aria-hidden
          />
        </div>

        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className={`sm:hidden p-2 transition-colors ${textColor}`}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {menuOpen && (
        <div
          className="sm:hidden fixed inset-0 top-16 z-40 flex flex-col items-center justify-center gap-8"
          style={{ background: 'var(--bg)' }}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-light tracking-[0.15em] uppercase text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
