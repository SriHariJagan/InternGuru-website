import React from 'react'
import Hero from './Hero'
import TrendingSection from './TrendingSection'
import OpportunitiesSection from './OpportunitiesSection'
import ProgramsSection from './ProgramsSection'
import TestimonialsSection from './TestimonialsSection'

const Home = () => {
  return (
    <div>
      <Hero />
      <TrendingSection />
      <OpportunitiesSection type="job" />
      <OpportunitiesSection type="internship" />
      <ProgramsSection />
      <TestimonialsSection />
    </div>
  )
}

export default Home