import { DollarSign, TrendingUp, Award, Crown } from 'lucide-react';

const tiers = [
  {
    icon: DollarSign,
    title: 'Starter',
    earnings: '$100-500',
    description: '0-50 products listed',
    color: 'from-gray-600 to-gray-800',
    borderColor: 'border-gray-500/30',
    iconBg: 'bg-gray-600'
  },
  {
    icon: TrendingUp,
    title: 'Growth',
    earnings: '$500-2K',
    description: '51-200 products listed',
    color: 'from-red-600 to-red-800',
    borderColor: 'border-red-500/30',
    iconBg: 'bg-red-600'
  },
  {
    icon: Award,
    title: 'Elite',
    earnings: '$2K-10K',
    description: '201-1000 products listed',
    color: 'from-amber-600 to-amber-800',
    borderColor: 'border-amber-500/30',
    iconBg: 'bg-amber-600'
  },
  {
    icon: Crown,
    title: 'Magnus Master',
    earnings: '$10K+',
    description: '1000+ products listed',
    color: 'from-amber-400 to-red-600',
    borderColor: 'border-amber-400/50',
    iconBg: 'bg-gradient-to-r from-amber-500 to-red-600'
  }
];

export default function EarningStructure() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/20 to-black"></div>

      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl bg-gradient-to-r from-red-600/10 via-amber-500/10 to-red-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-center mb-4">
          I PRESENT TO YOU
        </h2>
        <h3 className="text-5xl md:text-7xl font-black text-center mb-6">
          <span className="bg-gradient-to-r from-red-600 via-amber-400 to-red-600 bg-clip-text text-transparent">
            MAGNUS EARNING STRUCTURE
          </span>
        </h3>
        <div className="flex justify-center gap-3 mb-16">
          <span className="text-4xl">🖤</span>
          <span className="text-4xl">❤️</span>
          <span className="text-4xl">🩶</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, index) => (
            <div
              key={tier.title}
              className="group relative"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.15}s both`
              }}
            >
              <div className={`absolute -inset-1 bg-gradient-to-r ${tier.color} rounded-3xl blur-lg opacity-25 group-hover:opacity-50 transition-opacity duration-500`}></div>

              <div className={`relative backdrop-blur-xl bg-gradient-to-br from-black/80 to-black/40 p-8 rounded-3xl border ${tier.borderColor} hover:border-opacity-70 transition-all duration-500 h-full`}>
                <div className={`${tier.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <tier.icon className="w-8 h-8 text-white" strokeWidth={2} />
                </div>

                <h4 className="text-2xl font-black mb-2">{tier.title}</h4>

                <div className={`text-4xl font-black mb-4 bg-gradient-to-r ${tier.color} bg-clip-text text-transparent`}>
                  {tier.earnings}
                </div>

                <p className="text-gray-400 text-sm leading-relaxed">{tier.description}</p>

                <div className="mt-6 pt-6 border-t border-gray-700">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Monthly Potential</span>
                    <span className="text-amber-400 font-semibold">Unlimited</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 backdrop-blur-xl bg-gradient-to-r from-red-950/40 to-amber-950/40 p-8 rounded-3xl border border-amber-500/20 text-center">
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
            <span className="text-amber-400 font-bold">Commission Structure:</span> Earn 10-25% on every sale. The more you sell, the higher your tier, the better your earnings!
          </p>
        </div>
      </div>
    </section>
  );
}
