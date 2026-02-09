import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Section1 from '../components/Section1'
import Section2 from '../components/Section2'
import Footer from '../components/Footer'

const Home = () => {
  return (
      <div className="lg:pl-[22%] lg:w-full w-full">
    <Navbar />
    <Hero />
    <Section1 />
    <Section2 />
    <Footer />
   </div>
  )
}

export default Home
