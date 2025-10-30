import { Award, Ship, Anchor, Users } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'ISO certified facilities ensuring the highest standards in seafood processing and packaging.'
    },
    {
      icon: Ship,
      title: 'Norwegian Heritage',
      description: 'Three generations of expertise in harvesting and packing fish from Nordic waters.'
    },
    {
      icon: Anchor,
      title: 'Modern Fleet',
      description: 'State-of-the-art vessels equipped with advanced refrigeration and handling systems.'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Skilled professionals dedicated to delivering excellence in every shipment.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Nordic Catch
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Founded in the heart of Norway, we've been delivering premium seafood to the world
            for over five decades, combining traditional craftsmanship with modern technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-cyan-50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="bg-gradient-to-br from-cyan-600 to-blue-700 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-3xl p-12 md:p-16 text-white">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Our Commitment</h3>
            <p className="text-lg md:text-xl leading-relaxed mb-6 text-cyan-50">
              We believe in responsible fishing practices that protect our oceans for future generations.
              Every fish we process is carefully selected from sustainable sources, ensuring both quality
              and environmental stewardship.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-cyan-50">
              Our facilities in Norway utilize cutting-edge technology to maintain the cold chain from
              catch to customer, preserving the natural freshness and flavor that makes Norwegian seafood
              renowned worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
