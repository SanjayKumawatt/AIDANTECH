import React from 'react'
import Hero from '../Components/Hero'
import UnleashSection from '../Components/UnleashSection'
import ServicesGrid from '../Components/ServicesGrid'
import ValuesSection from '../Components/ValueSection'
import CtaSection from '../Components/CTASection'

const Home = () => {
  return (
    <div>
      <Hero/>
      <UnleashSection/>
      <ServicesGrid/>
      <ValuesSection/>
      {/* <CtaSection/> */}
    </div>
  )
}

export default Home