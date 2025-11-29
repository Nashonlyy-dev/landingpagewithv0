import FeaturesSection from '@/components/v0/FeaturesSection'
import Footer from '@/components/v0/Footer'
import Header from '@/components/v0/Header'
import Heroplaceholder from '@/components/v0/HeroSection'
import PricingSection from '@/components/v0/PricingSection'
import TestimonialsSection from '@/components/v0/TestimonialsSection'
import React from 'react'

const page = () => {
  return (
    <div className='w-screen h-screen bg-neutral-800 overflow-x-hidden'>
        <Header />
        <Heroplaceholder />
        <FeaturesSection />
        <TestimonialsSection />
        <PricingSection />
        <Footer />
    </div>
  )
}

export default page