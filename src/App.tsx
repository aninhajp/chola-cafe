import ConceptBar from './components/ConceptBar'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import MenuHighlights from './components/MenuHighlights'
import MobileOrderBar from './components/MobileOrderBar'
import Reviews from './components/Reviews'
import SignatureBiryani from './components/SignatureBiryani'
import Visit from './components/Visit'
import WhyUs from './components/WhyUs'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-leaf focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <ConceptBar />
      <Header />
      <main id="main">
        <Hero />
        <SignatureBiryani />
        <MenuHighlights />
        <WhyUs />
        <Gallery />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <MobileOrderBar />
    </>
  )
}
