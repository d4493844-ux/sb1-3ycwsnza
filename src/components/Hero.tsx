import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-red-950/20 to-black"></div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-600 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="mb-8 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-red-600 via-amber-500 to-red-600 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
            <div className="relative bg-gradient-to-br from-red-600 to-red-800 p-8 rounded-3xl shadow-2xl">
              <Sparkles className="w-24 h-24 text-amber-400" strokeWidth={2} />
            </div>
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
          <span className="bg-gradient-to-r from-red-600 via-amber-400 to-red-600 bg-clip-text text-transparent animate-gradient">
            MAGNUS
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
          Offering a wide marketplace, Magnus gives you full access to E-venture, connecting users & non-users to large audiences, making product selling easy!!
        </p>

        <button className="group relative px-12 py-5 bg-red-600 rounded-2xl font-bold text-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-600/50">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <span className="relative z-10">Get Started Now</span>
        </button>

        <div className="mt-16 flex justify-center gap-12 text-center">
          <div className="backdrop-blur-lg bg-white/5 px-6 py-4 rounded-2xl border border-amber-500/20">
            <p className="text-3xl font-bold text-amber-400">10K+</p>
            <p className="text-sm text-gray-400 mt-1">Active Users</p>
          </div>
          <div className="backdrop-blur-lg bg-white/5 px-6 py-4 rounded-2xl border border-red-500/20">
            <p className="text-3xl font-bold text-red-400">50K+</p>
            <p className="text-sm text-gray-400 mt-1">Products Listed</p>
          </div>
          <div className="backdrop-blur-lg bg-white/5 px-6 py-4 rounded-2xl border border-amber-500/20">
            <p className="text-3xl font-bold text-amber-400">1M+</p>
            <p className="text-sm text-gray-400 mt-1">Audience Reach</p>
          </div>
        </div>
      </div>
    </section>
  );
}
