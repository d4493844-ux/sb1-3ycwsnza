import Hero from './components/Hero';
import AlexaSection from './components/AlexaSection';
import FlyerShowcase from './components/FlyerShowcase';
import EarningStructure from './components/EarningStructure';
import SignupForm from './components/SignupForm';
import ProfileCard from './components/ProfileCard';
import WhatsAppCTA from './components/WhatsAppCTA';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Hero />
      <AlexaSection />
      <FlyerShowcase />
      <EarningStructure />
      <SignupForm />
      <div className="py-20 px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-red-600 via-gold to-red-600 bg-clip-text text-transparent">
          Meet Our Community
        </h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProfileCard
            name="Sarah Johnson"
            role="Magnus Seller"
            avatar="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400"
            productsListed={47}
            audienceReached="12.5K"
          />
          <ProfileCard
            name="Marcus Chen"
            role="Magnus Marketer"
            avatar="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400"
            productsListed={89}
            audienceReached="35.2K"
          />
          <ProfileCard
            name="Aisha Patel"
            role="Magnus Seller"
            avatar="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400"
            productsListed={63}
            audienceReached="21.8K"
          />
        </div>
      </div>
      <WhatsAppCTA />
    </div>
  );
}

export default App;
