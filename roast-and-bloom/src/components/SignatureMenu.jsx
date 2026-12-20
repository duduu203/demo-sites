import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_CATEGORIES } from '../data/cafeData';

export default function SignatureMenu() {
  const [activeTab, setActiveTab] = useState(MENU_CATEGORIES[0].id);

  const currentCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeTab) || MENU_CATEGORIES[0];

  return (
    <section
      id="menu"
      className="scroll-mt-20 border-y border-[#2C1A12]/8 bg-[#EFE8DC]/55 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B86B43]">
            Signature Menu
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#2C1A12] sm:text-4xl lg:text-[2.75rem]">
            Poured to order, baked fresh daily.
          </h2>
          <p className="mt-4 text-base text-[#5C473D]">
            Seasonal single-origin espresso, slow-steeped cold drinks, and warm laminated
            pastries crafted with organic local dairy and house-made syrups.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#F9F6F0]'
                    : 'bg-[#F9F6F0]/80 text-[#2C1A12]/80 hover:bg-[#F9F6F0] hover:text-[#2C1A12]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#2C1A12]"
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="mt-12 grid gap-5 md:grid-cols-2"
          >
            {currentCategory.items.map((item, idx) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#2C1A12]/8 bg-[#F9F6F0] p-6 shadow-[0_2px_12px_rgba(44,26,18,0.03)] transition-colors duration-200 hover:border-[#B86B43]/35 hover:shadow-[0_12px_30px_rgba(44,26,18,0.07)]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif text-xl font-medium text-[#2C1A12] transition-colors group-hover:text-[#B86B43]">
                        {item.name}
                      </h3>
                      {item.tag && (
                        <span className="rounded-full bg-[#EFE8DC] px-2.5 py-0.5 text-[11px] font-medium text-[#B86B43]">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <span className="shrink-0 font-serif text-lg font-semibold text-[#2C1A12]">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C473D]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-10 text-center text-xs text-[#5C473D]">
          Oat, almond, and organic whole milk available on request &bull; Decaf Swiss Water
          espresso available all day.
        </p>
      </div>
    </section>
  );
}
