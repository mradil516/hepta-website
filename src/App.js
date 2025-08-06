// App.js
import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import ServicesSection from './components/ServicesSection';
import BlogPost from './components/BlogPost';
import Testimonial from './components/Testimonial';
import TopDestination from './components/TopDestination';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
     { <Hero />}
      {<About />}
      {<ServicesSection /> }
      {<BlogPost />}
      { <Testimonial /> }
      { <TopDestination /> }
      {<Footer /> }
    </div>
  );
}


export default App;
