import React from 'react';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import Projects from '../components/Projects/Projects';
import CoreStrength from '../components/CoreStrength/CoreStrength';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Testimonials from '../components/Testimonials/Testimonials';
import Contact from '../components/Contact/Contact';

function Home() {
  return (
    <>
      <div className="min-h-[calc(100vh-96px)] flex flex-col">
        <main className="flex-1 flex flex-col">
          <Hero />
        </main>
      </div>
      <About />
      <Services />
      <Projects />
      <CoreStrength />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
    </>
  );
}

export default Home;
