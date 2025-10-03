import { Package, Users, Star } from 'lucide-react';

interface ProfileCardProps {
  name: string;
  role: string;
  avatar: string;
  productsListed: number;
  audienceReached: string;
}

export default function ProfileCard({ name, role, avatar, productsListed, audienceReached }: ProfileCardProps) {
  return (
    <div className="group relative">
      <div className="absolute -inset-2 bg-gradient-to-r from-red-600 via-amber-500 to-red-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>

      <div className="relative backdrop-blur-xl bg-gradient-to-br from-red-950/40 to-amber-950/40 p-6 rounded-3xl border border-amber-500/20 hover:border-amber-500/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-amber-500/20">
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 to-amber-600/0 group-hover:from-red-600/5 group-hover:to-amber-600/5 rounded-3xl transition-all duration-500"></div>

        <div className="relative">
          <div className="relative mb-4 mx-auto w-24 h-24">
            <div className="absolute -inset-2 bg-gradient-to-r from-red-600 to-amber-500 rounded-full blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <img
              src={avatar}
              alt={name}
              className="relative w-full h-full rounded-full object-cover border-2 border-amber-500/30 group-hover:border-amber-500/60 transition-all duration-300"
            />
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-amber-400 to-amber-600 p-1.5 rounded-full border-2 border-black">
              <Star className="w-4 h-4 text-black fill-black" />
            </div>
          </div>

          <div className="text-center mb-4">
            <h3 className="text-xl font-bold mb-1">{name}</h3>
            <p className="text-sm text-amber-400 font-semibold">{role}</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between bg-black/30 px-4 py-3 rounded-xl border border-gray-700/50">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-red-400" />
                <span className="text-sm text-gray-400">Products</span>
              </div>
              <span className="font-bold text-white">{productsListed}</span>
            </div>

            <div className="flex items-center justify-between bg-black/30 px-4 py-3 rounded-xl border border-gray-700/50">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400" />
                <span className="text-sm text-gray-400">Reach</span>
              </div>
              <span className="font-bold text-white">{audienceReached}</span>
            </div>
          </div>

          <button className="mt-4 w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl">
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
}
