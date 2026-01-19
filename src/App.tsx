import Hero from './components/Hero';
import Benefits from './components/Benefits';
import PriceComparison from './components/PriceComparison';
import ScarcityAlert from './components/ScarcityAlert';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <Hero />
      <Benefits />
      <PriceComparison />
      <ScarcityAlert />
      <Pricing />
      <Testimonials />
      <HowItWorks />
      <Footer />
    </div>
  );
}

export default App;
