import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=2000&q=80';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#2C1A12]"
    >
      {/* Background Photo */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src={HERO_IMAGE}
          alt="Warm specialty coffee bar interior at Roast & Bloom"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C1A12]/65 via-[#2C1A12]/50 to-[#2C1A12]/75" />
      </motion.div>

      {/* Hero Copy */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-16 pt-28 text-center text-[#F9F6F0] sm:px-6 sm:pb-24 sm:pt-32 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F9F6F0]/25 bg-[#2C1A12]/35 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#EFE8DC] backdrop-blur-sm sm:mb-6 sm:px-4 sm:text-xs sm:tracking-[0.22em]"
        >
          Small-Batch Roastery &amp; Cafe
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#F9F6F0] sm:text-6xl lg:text-7xl"
        >
          Crafted Slowly.
          <br />
          <span className="italic text-[#EFE8DC]">Poured Daily.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
          className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#EFE8DC]/90 sm:mt-6 sm:text-lg"
        >
          Ethically sourced single-origin beans roasted in-house each week, paired with
          unhurried pour-overs and warm, flaky pastries baked before sunrise.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.48, ease: 'easeOut' }}
          className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
        >
          <a
            href="#menu"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#B86B43] px-7 py-3 text-sm font-medium tracking-wide text-[#F9F6F0] shadow-lg shadow-[#2C1A12]/30 transition-all duration-200 hover:bg-[#9D5733] sm:w-auto sm:px-8 sm:py-3.5"
          >
            View Menu
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <a
            href="#visit"
            className="inline-flex w-full items-center justify-center rounded-full border border-[#F9F6F0]/45 bg-[#F9F6F0]/10 px-7 py-3 text-sm font-medium tracking-wide text-[#F9F6F0] backdrop-blur-sm transition-all duration-200 hover:bg-[#F9F6F0] hover:text-[#2C1A12] sm:w-auto sm:px-8 sm:py-3.5"
          >
            Visit Us
          </a>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#story"
        aria-label="Scroll to Our Story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-[#EFE8DC]/75 transition-colors hover:text-[#F9F6F0] sm:bottom-8 sm:block"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5"
        >
          <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
