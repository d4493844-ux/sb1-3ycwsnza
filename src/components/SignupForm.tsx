import { useState } from 'react';
import { User, Mail, Lock, CheckCircle } from 'lucide-react';

export default function SignupForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden" id="signup">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-red-600 via-amber-400 to-red-600 bg-clip-text text-transparent">
              Join Magnus
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Start your journey to unlimited earnings</p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-red-600 via-amber-500 to-red-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>

          <div className="relative backdrop-blur-xl bg-gradient-to-br from-red-950/40 to-amber-950/40 p-8 md:p-12 rounded-3xl border border-amber-500/20 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="group/input">
                <label className="block text-sm font-semibold mb-2 text-gray-300">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-amber-400 transition-colors">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-gray-700 focus:border-amber-500 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all duration-300"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

              <div className="group/input">
                <label className="block text-sm font-semibold mb-2 text-gray-300">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-amber-400 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-gray-700 focus:border-amber-500 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all duration-300"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>

              <div className="group/input">
                <label className="block text-sm font-semibold mb-2 text-gray-300">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within/input:text-amber-400 transition-colors">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-black/40 border border-gray-700 focus:border-amber-500 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all duration-300"
                    placeholder="Create a strong password"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="group/btn relative w-full bg-red-600 hover:bg-amber-500 text-white font-black text-xl py-5 rounded-xl overflow-hidden transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-amber-500/50 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-amber-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {submitted ? (
                    <>
                      <CheckCircle className="w-6 h-6" />
                      REGISTERED!
                    </>
                  ) : (
                    'REGISTER'
                  )}
                </span>
              </button>

              <p className="text-center text-sm text-gray-400 mt-4">
                By registering, you agree to our Terms & Conditions
              </p>
            </form>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400">
            Already have an account?{' '}
            <a href="#" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
