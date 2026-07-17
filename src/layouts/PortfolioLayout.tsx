import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { CommandPalette } from '../components/CommandPalette'
import { Cursor } from '../components/Cursor'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { PageLoader } from '../components/PageLoader'
import { ScrollProgress } from '../components/ScrollProgress'
import { useLenis } from '../hooks/useLenis'

export function PortfolioLayout({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [commandOpen, setCommandOpen] = useState(false)
  useLenis()

  const closeCommand = useCallback(() => setCommandOpen(false), [])

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900)
    const hotkey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', hotkey)
    return () => { window.clearTimeout(timer); window.removeEventListener('keydown', hotkey) }
  }, [])

  return (
    <>
      <PageLoader visible={loading} />
      <Cursor />
      <ScrollProgress />
      <Navbar onCommand={() => setCommandOpen(true)} />
      {children}
      <Footer />
      <CommandPalette open={commandOpen} onClose={closeCommand} />
    </>
  )
}
