import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import LatestArticles from './sections/LatestArticles'
import Episode from './sections/Episode'
import WeAreValorant from './sections/WeAreValorant'
import YourAgents from './sections/YourAgents'
import Map from './sections/Map'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <LatestArticles />
        <Episode />
        <WeAreValorant />
        <YourAgents />
        <Map />
      </main>
      <Footer />
    </div>
  )
}
