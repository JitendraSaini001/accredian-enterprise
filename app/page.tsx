import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import Capabilities from '@/components/sections/Capabilities'
import Process from '@/components/sections/Process'
import Programs from '@/components/sections/Programs'
import Testimonials from '@/components/sections/Testimonials'
import Partners from '@/components/sections/Partners'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Capabilities />
      <Process />
      <Programs />
      <Testimonials />
      <Partners />
      <Contact />
      <Footer />
    </main>
  )
}
