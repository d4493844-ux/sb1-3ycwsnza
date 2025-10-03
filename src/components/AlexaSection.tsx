import { Bot, TrendingUp, Users, Zap } from 'lucide-react';

export default function AlexaSection() {
  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/10 to-black"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-red-600/20 to-amber-500/20 rounded-full border border-amber-500/30">
              <span className="text-amber-400 font-semibold">Powered by AI</span>
            </div>

            <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
              Meet <span className="bg-gradient-to-r from-amber-400 to-red-600 bg-clip-text text-transparent">Alexa</span>
            </h2>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Alexa pushes products to a larger audience — TikTok, Instagram, and offline marketers gain full access immediately after signup.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4 backdrop-blur-lg bg-white/5 p-4 rounded-xl border border-amber-500/10 hover:border-amber-500/30 transition-all duration-300">
                <div className="bg-red-600 p-2 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Instant Reach</h4>
                  <p className="text-gray-400 text-sm">Your products go live across platforms in seconds</p>
                </div>
              </div>

              <div className="flex items-start gap-4 backdrop-blur-lg bg-white/5 p-4 rounded-xl border border-amber-500/10 hover:border-amber-500/30 transition-all duration-300">
                <div className="bg-red-600 p-2 rounded-lg">
                  <Users className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Multi-Platform</h4>
                  <p className="text-gray-400 text-sm">TikTok, Instagram, and offline networks</p>
                </div>
              </div>

              <div className="flex items-start gap-4 backdrop-blur-lg bg-white/5 p-4 rounded-xl border border-amber-500/10 hover:border-amber-500/30 transition-all duration-300">
                <div className="bg-red-600 p-2 rounded-lg">
                  <Zap className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Zero Delay</h4>
                  <p className="text-gray-400 text-sm">Immediate access after signup</p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-8 bg-gradient-to-r from-red-600 via-amber-500 to-red-600 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

              <div className="relative backdrop-blur-xl bg-gradient-to-br from-red-950/40 to-amber-950/40 p-12 rounded-3xl border border-amber-500/20 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-amber-600/10 rounded-3xl"></div>

                <div className="relative">
                  <div className="bg-gradient-to-br from-red-600 to-red-800 p-8 rounded-2xl mb-6 shadow-xl">
                    <Bot className="w-32 h-32 text-amber-400 mx-auto" strokeWidth={1.5} />
                  </div>

                  <div className="text-center">
                    <h3 className="text-3xl font-black mb-2 bg-gradient-to-r from-amber-400 to-red-600 bg-clip-text text-transparent">
                      Alexa AI
                    </h3>
                    <p className="text-gray-400">Your Marketing Assistant</p>
                  </div>

                  <div className="mt-6 flex justify-center gap-2">
                    <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse"></div>
                    <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse delay-150"></div>
                    <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse delay-300"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
