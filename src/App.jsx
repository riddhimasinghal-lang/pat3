import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Academics from './components/Academics';
import Campus from './components/Campus';
import News from './components/News';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Academics />
      <Campus />
      <News />
      <Footer />
    </div>
  );
}

export default App;