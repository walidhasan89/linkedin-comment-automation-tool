import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyMatters from './components/WhyMatters';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import WhoUses from './components/WhoUses';
import Compare from './components/Compare';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#030712] text-white relative">
      <Navbar />
      <main>
        <Hero />
        <WhyMatters />
        <HowItWorks />
        <Features />
        <WhoUses />
        <Compare />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
