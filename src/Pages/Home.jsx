import React from 'react'
import Hero from '../Components/Hero'
import UnleashSection from '../Components/UnleashSection'
import ServicesGrid from '../Components/ServicesGrid'
import ValuesSection from '../Components/ValueSection'
import CtaSection from '../Components/CTASection'
import ProductIntro from '../Components/ProductIntro'
import ProblemStatement from '../Components/ProblemStatement'
import TractionValidation from '../Components/TrackstionLeadin'

const Home = () => {
  return (
    <div>
      <Hero/>
      <ProductIntro/>
      <ProblemStatement/>
      {/* <UnleashSection/> */}
      <ServicesGrid/>
      <TractionValidation/>
      <ValuesSection/>
      {/* <CtaSection/> */}
    </div>
  )
}

export default Home