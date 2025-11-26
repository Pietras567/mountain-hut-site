import './App.css'
import Hero from "./components/Hero.tsx";
import Services from "./components/Services.tsx";
import Gallery from "./components/Gallery.tsx";
import Contact from "./components/Contact.tsx";
import Trails from "./components/Trails.tsx";
import Weather from "./components/Weather.tsx";
import HistorySection from "./components/HistorySection.tsx";
import Footer from "./components/Footer.tsx";
import Testimonials from "./components/Testimonials.tsx";
import Booking from "./components/Booking.tsx";
import tatryBg from "./assets/tatry.png";

function App() {

  return (
      <main className="antialiased scroll-smooth overflow-x-hidden bg-gray-50">
          <Hero />

          <div className="relative z-10">
              <HistorySection />
              <Services />
              <Testimonials />
              <Trails />

              <div className="h-64 w-full bg-fixed bg-cover bg-center flex items-center justify-center"
                   style={{ backgroundImage: `url(${tatryBg})` }}>
                  <h2 className="text-4xl md:text-6xl text-white font-bold drop-shadow-lg text-center px-4">
                      Góry wzywają!
                  </h2>
              </div>

              <Weather />
              <Gallery />
              <Booking />
              <Contact />
          </div>

          <Footer />
      </main>
  )
}

export default App
