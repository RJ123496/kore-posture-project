import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Mission from './components/Mission'
import TheGap from './components/TheGap'
import Statistics from './components/Statistics'
import Pillars from './components/Pillars'
import Testimonials from './components/Testimonials'
import WhyThisWorks from './components/WhyThisWorks'
import GetInvolved from './components/GetInvolved'
import Footer from './components/Footer'
import PageLoader from './components/PageLoader'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ui/ScrollProgress'

function App() {
  return (
    <>
      <PageLoader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <Mission />
        <TheGap />
        <Statistics />
        <Pillars />
        <Testimonials />
        <WhyThisWorks />
        <GetInvolved />
      </main>
      <Footer />
    </>
  )
}

export default App
