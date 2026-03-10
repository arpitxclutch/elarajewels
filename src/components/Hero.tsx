import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1599643478524-fb66f70a00ea?q=80&w=2000&auto=format&fit=crop" 
          alt="Elegant woman wearing jewelry" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-midnight/40"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="block text-champagne text-sm tracking-[0.2em] uppercase mb-6"
        >
          Unmined · Ethical · Redeemable
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-5xl md:text-7xl text-ivory mb-8 leading-tight"
        >
          Choose Beauty. <br/><span className="italic text-champagne">Not Investment.</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-ivory/90 text-lg mb-10 max-w-2xl mx-auto font-light"
        >
          Ethical unmined sparkle in gold — redeemable luxury for everyday elegance, workwear chic, and gifting with love.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a href="#collections" className="inline-block bg-elara-gold text-midnight px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-champagne transition-colors duration-300">
            Explore Collections
          </a>
        </motion.div>
      </div>
    </section>
  );
}
