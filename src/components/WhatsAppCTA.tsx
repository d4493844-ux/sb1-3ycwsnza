import { MessageCircle, Check } from 'lucide-react';

export default function WhatsAppCTA() {
  return (
    <>
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-green-950/20 to-black"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-green-600 via-green-500 to-green-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>

            <div className="relative backdrop-blur-xl bg-gradient-to-br from-green-950/40 to-black/40 p-12 rounded-3xl border border-green-500/30 shadow-2xl text-center">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute -inset-3 bg-green-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
                  <div className="relative bg-green-500 p-4 rounded-full">
                    <MessageCircle className="w-12 h-12 text-white" strokeWidth={2} />
                  </div>
                </div>
              </div>

              <h2 className="text-4xl md:text-5xl font-black mb-4">
                <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                  Ready to Start?
                </span>
              </h2>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Message our <span className="text-green-400 font-bold">Verified Agent</span> on WhatsApp for your Magnus Registration
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
                <div className="flex items-center gap-2 bg-green-500/10 px-4 py-2 rounded-full border border-green-500/30">
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-green-400 font-semibold">Instant Response</span>
                </div>
                <div className="flex items-center gap-2 bg-green-500/10 px-4 py-2 rounded-full border border-green-500/30">
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-green-400 font-semibold">24/7 Support</span>
                </div>
                <div className="flex items-center gap-2 bg-green-500/10 px-4 py-2 rounded-full border border-green-500/30">
                  <Check className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-green-400 font-semibold">Verified Agent</span>
                </div>
              </div>

              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-black text-xl px-12 py-5 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-green-500/50 hover:scale-105"
              >
                <MessageCircle className="w-6 h-6" />
                Message on WhatsApp
              </a>

              <p className="text-sm text-gray-500 mt-6">
                Click to open WhatsApp and start your registration process
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/1234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-4 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-110"
        >
          <MessageCircle className="w-6 h-6 animate-pulse" />
          <span className="hidden sm:inline">Chat with Agent</span>
        </a>
      </div>

      <footer className="bg-black/40 backdrop-blur-lg border-t border-gray-800 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-6">
            <h3 className="text-3xl font-black bg-gradient-to-r from-red-600 via-amber-400 to-red-600 bg-clip-text text-transparent">
              MAGNUS
            </h3>
          </div>
          <p className="text-gray-400 mb-4">The Future of E-Commerce Marketing</p>
          <p className="text-sm text-gray-600">&copy; 2025 Magnus. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
