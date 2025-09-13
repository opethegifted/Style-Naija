import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './pages/Hero';
import Body from './pages/Body'
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <HeroSection />
      <Body/>
    </div>
  );
}

export default App;