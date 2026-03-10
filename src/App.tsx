import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ethos from './components/Ethos';
import Collections from './components/Collections';
import PromiseSection from './components/PromiseSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory text-slate font-sans selection:bg-elara-gold selection:text-midnight">
      <Navbar />
      <main>
        <Hero />
        <Ethos />
        <Collections />
        <PromiseSection />
      </main>
      <Footer />
    </div>
  );
}
