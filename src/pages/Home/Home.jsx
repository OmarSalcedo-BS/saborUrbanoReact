import Hero from '../../components/sections/Hero/Hero'
import InstagramSection from '../../components/sections/InstagramSection/InstagramSection'
import FeaturesSection from '../../components/sections/FeaturesSection/FeaturesSection'
import CTASection from '../../components/sections/CTASection/CTASection'

const Home = () => {
  return (
    <main>
      <Hero />
      <InstagramSection />
      <FeaturesSection />
      <CTASection />
    </main>
  )
}

export default Home