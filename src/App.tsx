import { useRef } from 'react';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { WaitlistSection } from './components/WaitlistSection';

export function App() {
  const waitlistNameRef = useRef<HTMLInputElement | null>(null);

  const scrollToWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        waitlistNameRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar onEarlyAccessClick={scrollToWaitlist} />
      <main>
        <HeroSection onEarlyAccessClick={scrollToWaitlist} />
        <ProblemSolutionSection />
        <FeaturesSection />
        <HowItWorksSection />
        <WaitlistSection nameInputRef={waitlistNameRef} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
