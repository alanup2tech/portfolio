import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiCommand, FiMenu, FiX } from 'react-icons/fi'
import { navItems } from '../constants/data'
import { useScrollSpy } from '../hooks/useScrollSpy'

const sectionIds = ['hero', ...navItems.map((item) => item.href.slice(1))]

export function Navbar({ onCommand }: { onCommand: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useScrollSpy(sectionIds)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav-shell" aria-label="Primary navigation">
        <a href="#hero" className="logo" aria-label="Alan — home"><span>A</span>lan<em>.</em></a>
        <div className="nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={active === item.href.slice(1) ? 'active' : ''}>
              {item.label}<span />
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button type="button" className="command-trigger" onClick={onCommand} aria-label="Open command palette">
            <FiCommand /><span>K</span>
          </button>
          <a href="#contact" className="nav-cta">Let’s talk <FiArrowUpRight /></a>
          <button type="button" className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <div className="mobile-menu__links">
              {navItems.map((item, index) => (
                <motion.a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + index * 0.06 }}>
                  <span>0{index + 1}</span>{item.label}<FiArrowUpRight />
                </motion.a>
              ))}
            </div>
            <p>Available for selected freelance projects · 2026</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
