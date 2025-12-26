import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import NavBar from './components/NavBar';

import AboutUs from './components/AboutUs';
import TopSlider from './components/TopSlider';
import TopSliderLanding from './components/TopSliderLanding';
import IntroSlider from './components/IntroSlider';
import AboutSlide from './components/AboutSlide';
import Hero from './components/Hero';
import Services from './components/Services';
import LandingPage from './components/LandingPage';
import PerformanceOptimization from './components/PerformanceOptimization';
import InsideEbaTech from './components/InsideEbaTech';
import EmailForm from './components/EmailForm';
import AppDemo1 from './components/AppDemo1';
import Home from './components/Home';

function App() {
  return (
    <Router>
      <div className="App">
        <NavBar />
      
    
        <Routes>
          <Route path="/" element={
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
          } />

<Route path="/" element={<Home />} /> {/* Route for About Us */}

<Route path="/about" element={<AboutUs />} /> {/* Route for About Us */}
          {/* Add more routes here for other pages */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;