import React from 'react'
import TopSlider from './TopSlider';
import TopSliderLanding from './TopSliderLanding';
import IntroSlider from './IntroSlider';
import AboutSlide from './AboutSlide';
import Hero from './Hero';
import Services from './Services';
import LandingPage from './LandingPage';
import PerformanceOptimization from './PerformanceOptimization';
import InsideEbaTech from './InsideEbaTech';
import EmailForm from './EmailForm';
import AppDemo1 from './AppDemo1';
const Home = () => {
  return (
    <>
    <TopSlider />
    <IntroSlider />
    <LandingPage />
     {/* <Hero /> */}
     <Services />
     <AboutSlide />
     <InsideEbaTech />
     <PerformanceOptimization />
     <AppDemo1 />
    <EmailForm />
     {/* Add more components here as you create them */}
   </>
  )
}

export default Home