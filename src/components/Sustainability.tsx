import { Leaf, Recycle, Shield, Heart } from 'lucide-react';

export default function Sustainability() {
  const initiatives = [
    {
      icon: Leaf,
      title: 'Sustainable Sourcing',
      description: 'All our fish comes from MSC-certified fisheries and responsible aquaculture operations.',
      stats: '100% Certified'
    },
    {
      icon: Recycle,
      title: 'Zero Waste Goal',
      description: 'We process every part of the fish, with byproducts used for fishmeal, oil, and other products.',
      stats: '95% Utilization'
    },
    {
      icon: Shield,
      title: 'Ocean Protection',
      description: 'Active participation in marine conservation programs and habitat restoration projects.',
      stats: '10+ Programs'
    },
    {
      icon: Heart,
      title: 'Community Impact',
      description: 'Supporting local fishing communities and maintaining traditional Norwegian fishing heritage.',
      stats: '500+ Jobs'
    }
  ];

  return (
    <section id="sustainability" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Leaf className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Sustainability First
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our commitment to the environment goes beyond words. We implement rigorous
            standards to ensure our operations protect and preserve marine ecosystems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {initiatives.map((initiative, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-slate-50 to-green-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <initiative.icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{initiative.title}</h3>
                    <span className="text-2xl font-bold text-green-600">{initiative.stats}</span>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{initiative.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-3xl p-12 md:p-16 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Our Environmental Promise</h3>
            <div className="space-y-4 text-lg md:text-xl text-green-50 leading-relaxed">
              <p>
                We believe that sustainable fishing is not just good for the environment—it's essential
                for the future of our industry. That's why we've made it our mission to lead by example.
              </p>
              <p>
                From reducing our carbon footprint through energy-efficient facilities to partnering
                with organizations dedicated to ocean health, every decision we make considers its
                impact on future generations.
              </p>
              <p>
                Our certifications include MSC (Marine Stewardship Council), ASC (Aquaculture
                Stewardship Council), and ISO 14001 for environmental management systems.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12">
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold mb-1">2030</div>
                <div className="text-sm text-green-100">Carbon Neutral Goal</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="text-3xl font-bold mb-1">50%</div>
                <div className="text-sm text-green-100">Energy Reduction</div>
              </div>
              <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 md:col-span-1 col-span-2">
                <div className="text-3xl font-bold mb-1">100%</div>
                <div className="text-sm text-green-100">Renewable Energy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
