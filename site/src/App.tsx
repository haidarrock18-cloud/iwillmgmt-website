import { useEffect, useState } from 'react'
import { useRoute } from './lib/router'
import { type BrandId } from './lib/brands'
import AmbientGlow from './components/AmbientGlow'
import ThemeLayer from './components/ThemeLayer'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import BrandPage from './pages/BrandPage'
import Wares from './pages/Wares'
import About from './pages/About'
import Inquire from './pages/Inquire'
import BrandSwitcher from './components/BrandSwitcher'
import { motion, useReducedMotion } from 'motion/react'
import { ease } from './lib/motion'

const BRAND_IDS = ['graffitiart', 'gloweventslb', 'iwillhandpan'] as const

export default function App() {
  const route = useRoute()
  const reduced = useReducedMotion()
  const isBrand = (BRAND_IDS as readonly string[]).includes(route.path)

  // Track active brand independently of path for switching/glow
  const [activeBrand, setActiveBrand] = useState<BrandId>(
    isBrand ? (route.path as BrandId) : 'graffitiart'
  )

  // Brand theme toggled from the brand page button; tied to the page it was opened on.
  const [theme, setTheme] = useState<{ brand: BrandId; path: string } | null>(null)
  const [playSignal, setPlaySignal] = useState(0)
  const activeTheme = theme && theme.path === route.path ? theme.brand : null

  useEffect(() => {
    if (isBrand) {
      setActiveBrand(route.path as BrandId)
    }
  }, [route.path, isBrand])

  useEffect(() => {
    setTheme(null)
  }, [route.path])

  useEffect(() => {
    let brand: string = activeBrand
    if (route.path === '') brand = 'home'
    else if (route.path === 'wares') brand = 'wares'
    else if (isBrand) brand = route.path

    document.body.dataset.brand = brand
  }, [activeBrand, route.path, isBrand])

  useEffect(() => {
    if (activeTheme) document.body.dataset.theme = activeTheme
    else delete document.body.dataset.theme
    return () => {
      delete document.body.dataset.theme
    }
  }, [activeTheme])

  const handleBrandSwitch = (id: BrandId) => {
    setActiveBrand(id)
    window.location.hash = `#/${id}`
  }

  const toggleTheme = (id: BrandId) => {
    if (activeTheme === id) {
      setTheme(null)
      return
    }
    setTheme({ brand: id, path: route.path })
    if (id === 'iwillhandpan') setPlaySignal((n) => n + 1)
  }

  const pageKey = route.path || 'home'

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <AmbientGlow brand={activeBrand} />
      <ThemeLayer theme={activeTheme} />
      <Nav />
      <BrandSwitcher active={activeBrand} onSelect={handleBrandSwitch} />

      <main className="flex-1 relative z-10">
        <motion.div
          key={pageKey}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: ease.out }}
          className="w-full min-h-full"
        >
          {route.path === '' && <Home />}
          {route.path === 'graffitiart' && (
            <BrandPage
              brandId="graffitiart"
              themeActive={activeTheme === 'graffitiart'}
              playSignal={playSignal}
              onToggleTheme={toggleTheme}
            />
          )}
          {route.path === 'gloweventslb' && (
            <BrandPage
              brandId="gloweventslb"
              themeActive={activeTheme === 'gloweventslb'}
              playSignal={playSignal}
              onToggleTheme={toggleTheme}
            />
          )}
          {route.path === 'iwillhandpan' && (
            <BrandPage
              brandId="iwillhandpan"
              themeActive={activeTheme === 'iwillhandpan'}
              playSignal={playSignal}
              onToggleTheme={toggleTheme}
            />
          )}
          {route.path === 'wares' && <Wares />}
          {route.path === 'about' && <About />}
          {route.path === 'inquire' && <Inquire />}
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}
