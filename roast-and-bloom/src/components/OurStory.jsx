import { motion } from 'framer-motion';
import { Sprout, Flame, HeartHandshake } from 'lucide-react';

const STORY_IMAGE =
  'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1400&q=80';

const PILLARS = [
  {
    icon: HeartHandshake,
    title: 'Direct Trade',
    text: 'Partnering directly with smallholder farms in Ethiopia, Colombia, and Guatemala.',
  },
  {
    icon: Flame,
    title: 'Roasted Locally',
    text: 'Small 12 kg batches roasted every Tuesday to highlight delicate origin notes.',
  },
  {
    icon: Sprout,
    title: 'Zero Rush',
    text: 'Dialed in each morning for sweetness, clarity, and a welcoming table to linger.',
  },
];

export default function OurStory() {
  return (
    <section id="story" className="scroll-mt-20 bg-[#F9F6F0] py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Text Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B86B43]">
            Our Story
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight tracking-tight text-[#2C1A12] sm:text-4xl lg:text-[2.75rem]">
            Rooted in origin,
            <br />
            roasted for the neighborhood.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-[#5C473D]">
            Roast &amp; Bloom began with a simple belief: great coffee should feel like a
            quiet exhale in the middle of a busy morning. Every harvest season, we cup
            dozens of traceable micro-lots directly from family-run farms and roast them
            lightly on our cast-iron drum roaster right here in town.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#5C473D]">
            Whether you stop in for a bright hand-poured filter coffee or a velvety honey
            cardamom latte alongside a still-warm croissant, every cup is weighed, timed,
            and poured with care.
          </p>

          <div className="mt-10 grid gap-6 border-t border-[#2C1A12]/10 pt-8 sm:grid-cols-3">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: 'easeOut' }}
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE8DC] text-[#B86B43]">
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-[#2C1A12]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C473D]">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Image Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative rounded-3xl bg-[#EFE8DC] p-3 shadow-[0_24px_60px_rgba(44,26,18,0.08)] sm:p-4">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={STORY_IMAGE}
                alt="Freshly roasted specialty coffee beans at Roast & Bloom"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Subtle Craft Badge */}
            <div className="absolute -bottom-5 left-6 right-6 rounded-2xl border border-[#2C1A12]/10 bg-[#F9F6F0]/95 px-5 py-4 shadow-lg backdrop-blur-sm sm:left-8 sm:right-auto sm:max-w-xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B86B43]">
                This Week&apos;s Roast
              </p>
              <p className="mt-1 font-serif text-base font-medium text-[#2C1A12]">
                Ethiopia Yirgacheffe &mdash; Washed
              </p>
              <p className="mt-0.5 text-xs text-[#5C473D]">
                Tasting notes: White jasmine, bergamot, wildflower honey
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
