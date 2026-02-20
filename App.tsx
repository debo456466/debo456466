
import React from 'react';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Hero from './components/Hero';
import SocialBar from './components/SocialBar';
import About from './components/About';
import Mission from './components/Mission';
import Media from './components/Media';
import Timings from './components/Timings';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-brand-light font-sans text-brand-dark">
      <TopBar />
      <Header />
      <main>
        <Hero />
        <SocialBar />
        <About />
        <Mission />
        <Media />
        <Timings />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}

export default App;
