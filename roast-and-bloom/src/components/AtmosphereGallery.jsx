import { motion } from 'framer-motion';
import { GALLERY_PHOTOS } from '../data/cafeData';

export default function AtmosphereGallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-[#F9F6F0] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B86B43]">
              Atmosphere
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#2C1A12] sm:text-4xl lg:text-[2.75rem]">
              Warm light, quiet corners, and the hum of the espresso bar.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#5C473D]">
            A glimpse inside our sunlit space—from morning pours and golden croissants to
            slow afternoon conversations.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <motion.figure
              key={photo.caption}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl bg-[#EFE8DC] ${photo.span}`}
            >
              <div className="h-72 w-full overflow-hidden sm:h-80">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-[#2C1A12]/70 via-[#2C1A12]/20 to-transparent p-5 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                <span className="font-serif text-base font-medium text-[#F9F6F0]">
                  {photo.caption}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
