import { useState } from 'react';

export default function Footer() {
  const [imgError, setImgError] = useState(false);

  return (
    <footer className="bg-midnight text-ivory pt-20 pb-10 border-t border-slate">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="inline-block mb-6">
              {!imgError ? (
                <img 
                  src="/logo.png" 
                  alt="Elara Gems" 
                  className="h-16 object-contain brightness-0 invert"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div>
                  <h2 className="font-serif font-bold text-2xl tracking-wider text-ivory leading-none">ELARA</h2>
                  <span className="font-serif tracking-[0.3em] text-[10px] text-aged-gold mt-1 block">GEMS</span>
                </div>
              )}
            </a>
            <p className="text-ivory/70 font-light max-w-sm mb-8">
              Empowering every aspirational consumer to express their unique style with ethically sourced, exquisitely designed pieces that redefine modern luxury.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-elara-gold hover:text-midnight transition-colors cursor-pointer">
                <span className="text-xs">IG</span>
              </div>
              <div className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-elara-gold hover:text-midnight transition-colors cursor-pointer">
                <span className="text-xs">PT</span>
              </div>
              <div className="w-10 h-10 rounded-full border border-ivory/20 flex items-center justify-center hover:bg-elara-gold hover:text-midnight transition-colors cursor-pointer">
                <span className="text-xs">YT</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6 text-elara-gold">Shop</h4>
            <ul className="space-y-4 text-sm font-light text-ivory/70">
              <li><a href="#collections" className="hover:text-champagne transition-colors">Elara Daily</a></li>
              <li><a href="#collections" className="hover:text-champagne transition-colors">Elara Atelier</a></li>
              <li><a href="#collections" className="hover:text-champagne transition-colors">Elara Reserve</a></li>
              <li><a href="#collections" className="hover:text-champagne transition-colors">Elara Bundles</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-6 text-elara-gold">About</h4>
            <ul className="space-y-4 text-sm font-light text-ivory/70">
              <li><a href="#ethos" className="hover:text-champagne transition-colors">Our Story</a></li>
              <li><a href="#ethos" className="hover:text-champagne transition-colors">Ethical Sourcing</a></li>
              <li><a href="#promise" className="hover:text-champagne transition-colors">The Buyback Promise</a></li>
              <li><a href="#" className="hover:text-champagne transition-colors">Contact Concierge</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-light text-ivory/50">
          <p>&copy; {new Date().getFullYear()} Elara Gems. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-ivory">Privacy Policy</a>
            <a href="#" className="hover:text-ivory">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
