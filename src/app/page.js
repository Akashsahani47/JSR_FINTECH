import AboutUs from '@/components/aboutUs/AboutUs'
import Advantage from '@/components/advantage/Advantage'
import Contact from '@/components/contactUs/Contact'
import Header from '@/components/header/Header'
import Hero from '@/components/herosection/Hero'
import Learn from '@/components/learn/Learn'
import Openaccount from '@/components/openAccount/Openaccount'
import Services from '@/components/services/Services'


import React from 'react'

const page = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <AboutUs/>
      <Services/>
      <Advantage/>
      <Learn/>
      <Openaccount/>
      <Contact/>
      
    </div>
  )
}

export default page
