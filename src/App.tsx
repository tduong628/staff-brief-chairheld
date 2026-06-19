import Nav from './components/Nav'
import Hero from './components/Hero'
import TheGap from './components/TheGap'
import TheOffer from './components/TheOffer'
import ServicesGate from './components/ServicesGate'
import Commission from './components/Commission'
import HowToDeliver from './components/HowToDeliver'
import TheVoice from './components/TheVoice'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-ivory min-h-screen">
      <Nav />
      <Hero />
      <TheGap />
      <TheOffer />
      <ServicesGate />
      <Commission />
      <HowToDeliver />
      <TheVoice />
      <Footer />
    </div>
  )
}
