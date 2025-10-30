import { Fish, Anchor, Award, Leaf, Ship, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Sustainability from './components/Sustainability';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Products />
      <Sustainability />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
