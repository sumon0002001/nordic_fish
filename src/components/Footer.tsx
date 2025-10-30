import { Fish, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-cyan-600 to-blue-700 p-2 rounded-lg">
                <Fish className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Nordic Fish</h3>
                <p className="text-sm text-gray-400">Premium Norwegian Seafood</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Leading provider of premium Norwegian seafood with over 50 years of experience.
              We are committed to quality, sustainability, and customer satisfaction.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm">
                <MapPin className="w-4 h-4 text-cyan-500" />
                <span>Havnegata 45, Tromsø, Norway</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4 text-cyan-500" />
                <span>+47 77 12 34 56</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Mail className="w-4 h-4 text-cyan-500" />
                <span>hr@nordicfish.sbs</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-cyan-500 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-cyan-500 transition-colors"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('sustainability')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-cyan-500 transition-colors"
                >
                  Sustainability
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-cyan-500 transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4">Certifications</h4>
            <ul className="space-y-2 text-sm">
              <li>MSC Certified</li>
              <li>ASC Certified</li>
              <li>ISO 9001:2015</li>
              <li>ISO 14001:2015</li>
              <li>HACCP Compliant</li>
              <li>EU Approved</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} Nordic Fish. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <button className="hover:text-cyan-500 transition-colors">Privacy Policy</button>
              <button className="hover:text-cyan-500 transition-colors">Terms of Service</button>
              <button className="hover:text-cyan-500 transition-colors">Cookie Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
