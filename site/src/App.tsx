import { useEffect, useState } from 'react'
import { useRoute } from './lib/router'
import { type BrandId } from './lib/brands'
import AmbientGlow from './components/AmbientGlow'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import BrandPage from './pages/BrandPage'
import Wares from './pages/Wares'
import About from './pages/About'
import Inquire from './pages/Inquire'
import BrandSwitcher from './components/BrandSwitcher'
import { AnimatePresence, motion } from 'motion/react'
import { ease } from './lib/motion'

const BRAND_IDS = ['graffitiart', 'gloweventslb', 'iwillhandpan'] as const

export default function App() {
  const route = useRoute()
  const isBrand = (BRAND_IDS as readonly string[]).includes(route.path)

  // Track active brand independently of path for switching/glow
  const [activeBrand, setActiveBrand] = useState<BrandId>(
    isBrand ? (route.path as BrandId) : 'graffitiart'
  )

  useEffect(() => {
    if (isBrand) {
      setActiveBrand(route.path as BrandId)
    }
  }, [route.path, isBrand])

  useEffect(() => {
    let brand: string = activeBrand
    if (route.path === '') brand = 'home'
    else if (route.path === 'wares') brand = 'wares'
    else if (isBrand) brand = route.path

    document.body.dataset.brand = brand
  }, [activeBrand, route.path, isBrand])

  const handleBrandSwitch = (id: BrandId) => {
    setActiveBrand(id)
    window.location.hash = `#/${id}`
  }

  const pageKey = route.path || 'home'

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <AmbientGlow brand={activeBrand} />
      <Nav />
      <BrandSwitcher active={activeBrand} onSelect={handleBrandSwitch} />

      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pageKey === 'graffitiart' || pageKey === 'gloweventslb' || pageKey === 'iwillhandpan' ? `brand-${route.path}` : pageKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: ease.out }}
            className="w-full min-h-full"
          >
            {route.path === '' && <Home />}
            {route.path === 'graffitiart' && <BrandPage brandId="graffitiart" />}
            {route.path === 'gloweventslb' && <BrandPage brandId="gloweventslb" />}
            {route.path === 'iwillhandpan' && <BrandPage brandId="iwillhandpan" />}
            {route.path === 'wares' && <Wares />}
            {route.path === 'about' && <About />}
            {route.path === 'inquire' && <Inquire />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}