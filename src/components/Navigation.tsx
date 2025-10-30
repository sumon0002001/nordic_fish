import { useState, useEffect } from 'react';
import { Fish, Menu, X } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="bg-gradient-to-br from-cyan-600 to-blue-700 p-2 rounded-lg">
              <Fish className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Nordic Fish</h1>
              <p className="text-xs text-gray-600">Premium Norwegian Seafood</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('products')} className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
              Products
            </button>
            <button onClick={() => scrollToSection('sustainability')} className="text-gray-700 hover:text-cyan-600 font-medium transition-colors">
              Sustainability
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white px-6 py-2.5 rounded-lg font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              Contact Us
            </button>
          </div>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-gray-700 hover:text-cyan-600 font-medium">
              About
            </button>
            <button onClick={() => scrollToSection('products')} className="block w-full text-left py-2 text-gray-700 hover:text-cyan-600 font-medium">
              Products
            </button>
            <button onClick={() => scrollToSection('sustainability')} className="block w-full text-left py-2 text-gray-700 hover:text-cyan-600 font-medium">
              Sustainability
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-700 text-white px-6 py-2.5 rounded-lg font-medium"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
