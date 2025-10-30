import { Fish, Sparkles } from 'lucide-react';

export default function Products() {
  const products = [
    {
      name: 'Atlantic Salmon',
      description: 'Premium farmed salmon from the fjords of Norway. Rich in Omega-3 and perfect for any preparation.',
      features: ['Fresh & Frozen', 'Whole & Fillets', 'MSC Certified'],
      gradient: 'from-orange-400 to-red-500'
    },
    {
      name: 'Arctic Cod',
      description: 'Wild-caught cod from the cold waters of the Arctic. Known for its firm texture and mild flavor.',
      features: ['Wild Caught', 'Multiple Cuts', 'Sustainable Source'],
      gradient: 'from-blue-400 to-cyan-500'
    },
    {
      name: 'Norwegian Herring',
      description: 'Traditional Norwegian herring, perfect for various culinary applications and rich in nutrients.',
      features: ['Seasonal Catch', 'Bulk Available', 'Premium Quality'],
      gradient: 'from-slate-400 to-blue-500'
    },
    {
      name: 'Mackerel',
      description: 'Fresh mackerel caught in Norwegian waters. Excellent source of vitamins and minerals.',
      features: ['Year-Round', 'Flash Frozen', 'Export Ready'],
      gradient: 'from-teal-400 to-cyan-600'
    },
    {
      name: 'Saithe (Pollock)',
      description: 'Versatile white fish with a delicate flavor. Ideal for both retail and food service.',
      features: ['Sustainable', 'Various Sizes', 'High Yield'],
      gradient: 'from-gray-400 to-slate-600'
    },
    {
      name: 'Haddock',
      description: 'Premium haddock with sweet, delicate meat. A favorite for traditional fish dishes.',
      features: ['Line Caught', 'Fresh Daily', 'Export Grade'],
      gradient: 'from-amber-400 to-orange-500'
    }
  ];

  return (
    <section id="products" className="py-24 bg-gradient-to-br from-slate-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Fish className="w-12 h-12 text-cyan-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Products
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A carefully curated selection of premium seafood from Norwegian waters,
            processed to perfection and ready for global distribution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`h-48 bg-gradient-to-br ${product.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Fish className="w-24 h-24 text-white/90" />
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Sparkles className="w-4 h-4 text-white inline mr-1" />
                    <span className="text-white text-sm font-semibold">Premium</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{product.name}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

                <div className="space-y-2">
                  {product.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-cyan-600 rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom Orders Available</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              We offer custom processing and packaging solutions tailored to your specific needs.
              Whether you need specific cuts, portions, or packaging formats, our team is ready to help.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
