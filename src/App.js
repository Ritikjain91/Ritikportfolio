import React, { useState, useEffect } from 'react';
import NavBar from './Component/NavBar/NavBar';
import Hero from './Component/Hero/Hero';
import About from './Component/About/About';
import Services from './Component/Services/Services';
import MyWork from './Component/MyWork/MyWork';
import Contact from './Component/Contact/Contact';
import Footer from './Component/Footer/footer';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch (e) {
    // Ignore storage access errors in restricted environments
  }
  return 'dark';
};

function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch (e) {
      // Ignore storage access errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f6f4fb' : '#0a090d');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="App">
      <NavBar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <About />
      <Services />
      <MyWork />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
