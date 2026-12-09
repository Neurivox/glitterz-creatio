import { GlobalSparkles } from './components/fx/GlobalSparkles'
import { SmoothScroll } from './components/motion/SmoothScroll'
import { Cursor } from './components/ui/Cursor'
import { FloatingWhatsApp } from './components/ui/FloatingWhatsApp'
import { Grain } from './components/ui/Grain'
import { Preloader } from './components/ui/Preloader'
import { Book } from './sections/Book'
import { Footer } from './sections/Footer'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { InstagramStrip } from './sections/InstagramStrip'
import { MarqueeBand } from './sections/MarqueeBand'
import { Occasions } from './sections/Occasions'
import { Pieces } from './sections/Pieces'
import { Process } from './sections/Process'
import { Proof } from './sections/Proof'
import { Reviews } from './sections/Reviews'

export default function App() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Grain />
      <GlobalSparkles />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <MarqueeBand />
        <Proof />
        <Occasions />
        <Pieces />
        <Process />
        <Reviews />
        <InstagramStrip />
        <Book />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
