import { ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import { useState } from 'react';

const flyers = [
  {
    id: 1,
    title: 'Summer Sale Extravaganza',
    discount: '50% OFF',
    image: 'https://images.pexels.com/photos/1667088/pexels-photo-1667088.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Fashion'
  },
  {
    id: 2,
    title: 'Tech Gadgets Deal',
    discount: '35% OFF',
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Electronics'
  },
  {
    id: 3,
    title: 'Beauty Essentials',
    discount: '40% OFF',
    image: 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Beauty'
  },
  {
    id: 4,
    title: 'Home Decor Collection',
    discount: '45% OFF',
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Home'
  }
];

export default function FlyerShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % flyers.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + flyers.length) % flyers.length);
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-black text-center mb-4">
          <span className="bg-gradient-to-r from-red-600 via-amber-400 to-red-600 bg-clip-text text-transparent">
            Featured Flyers
          </span>
        </h2>
        <p className="text-center text-gray-400 mb-16 text-lg">Promotional campaigns designed to convert</p>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {flyers.map((flyer, index) => (
              <div
                key={flyer.id}
                className="group relative backdrop-blur-lg bg-gradient-to-br from-red-950/40 to-amber-950/40 rounded-3xl overflow-hidden border border-amber-500/20 hover:border-amber-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/30"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 to-amber-600/0 group-hover:from-red-600/10 group-hover:to-amber-600/10 transition-all duration-500"></div>

                <div className="relative h-64 overflow-hidden">
                  <img
                    src={flyer.image}
                    alt={flyer.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                  <div className="absolute top-4 right-4">
                    <div className="bg-red-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                      {flyer.discount}
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Tag className="w-4 h-4 text-amber-400" />
                      <span className="text-xs text-amber-400 font-semibold">{flyer.category}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{flyer.title}</h3>
                  </div>
                </div>

                <div className="p-6">
                  <button className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl">
                    View Campaign
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 bg-red-600 hover:bg-amber-500 p-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 bg-red-600 hover:bg-amber-500 p-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
