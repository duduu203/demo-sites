import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Navigation,
} from 'lucide-react';
import { VISIT_INFO } from '../data/cafeData';

function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function VisitHours() {
  return (
    <section
      id="visit"
      className="scroll-mt-20 border-t border-[#2C1A12]/8 bg-[#EFE8DC]/55 py-24 sm:py-32"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-stretch gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Details */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full max-w-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-[#2C1A12]/8 bg-[#F9F6F0] p-5 shadow-[0_12px_40px_rgba(44,26,18,0.04)] sm:p-10 lg:col-span-6"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B86B43]">
              Visit &amp; Hours
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#2C1A12] sm:text-4xl">
              Pull up a chair.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C473D]">
              Find us on the corner of Alder &amp; Oak—steps from the park, with patio
              seating, fast Wi-Fi, and whole-bean bags roasted fresh every week.
            </p>

            <div className="mt-8 space-y-6">
              {/* Address */}
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[#B86B43]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#2C1A12]">
                    Address
                  </h3>
                  <p className="mt-1 text-sm text-[#5C473D]">
                    {VISIT_INFO.addressLine1}
                    <br />
                    {VISIT_INFO.addressLine2}
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFE8DC] text-[#B86B43]">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-base font-semibold text-[#2C1A12]">
                    Opening Hours
                  </h3>
                  <dl className="mt-1.5 space-y-2 text-sm text-[#5C473D] sm:space-y-1.5">
                    {VISIT_INFO.hours.map((row) => (
                      <div
                        key={row.days}
                        className="flex flex-col gap-0.5 border-b border-[#2C1A12]/6 pb-2 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:pb-1.5"
                      >
                        <dt>{row.days}</dt>
                        <dd className="font-medium text-[#2C1A12]">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Contact */}
              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 sm:gap-4">
                <a
                  href={`tel:${VISIT_INFO.phone.replace(/[^\d+]/g, '')}`}
                  className="flex min-w-0 items-center gap-3 rounded-2xl bg-[#EFE8DC]/70 px-4 py-3 text-sm text-[#2C1A12] transition-colors hover:bg-[#EFE8DC]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#B86B43]" />
                  <span className="truncate">{VISIT_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${VISIT_INFO.email}`}
                  className="flex min-w-0 items-center gap-3 rounded-2xl bg-[#EFE8DC]/70 px-4 py-3 text-sm text-[#2C1A12] transition-colors hover:bg-[#EFE8DC]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B86B43]" />
                  <span className="truncate">{VISIT_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex items-center justify-between border-t border-[#2C1A12]/10 pt-6">
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#5C473D]">
              Follow Along
            </span>
            <div className="flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Roast & Bloom on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2C1A12]/12 bg-[#F9F6F0] text-[#2C1A12] transition-colors hover:border-[#B86B43] hover:bg-[#B86B43] hover:text-[#F9F6F0]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Roast & Bloom on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2C1A12]/12 bg-[#F9F6F0] text-[#2C1A12] transition-colors hover:border-[#B86B43] hover:bg-[#B86B43] hover:text-[#F9F6F0]"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Stylized Visual Map Placeholder Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex min-h-[420px] w-full max-w-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-[#2C1A12]/10 bg-[#EFE8DC] shadow-[0_12px_40px_rgba(44,26,18,0.06)] lg:col-span-6"
        >
          {/* Decorative Warm-Toned Neighborhood Map SVG */}
          <svg
            viewBox="0 0 600 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="600" height="500" fill="#EAE0CF" />

            {/* Soft Park Blocks */}
            <rect x="34" y="42" width="138" height="106" rx="18" fill="#DDE2D1" />
            <rect x="430" y="328" width="144" height="128" rx="22" fill="#DDE2D1" />

            {/* City Blocks */}
            <rect x="200" y="48" width="140" height="96" rx="10" fill="#E3D7C4" />
            <rect x="368" y="48" width="186" height="96" rx="10" fill="#E3D7C4" />
            <rect x="34" y="182" width="138" height="114" rx="10" fill="#E3D7C4" />
            <rect x="200" y="182" width="140" height="114" rx="10" fill="#E5D9C6" />
            <rect x="368" y="182" width="186" height="114" rx="10" fill="#E3D7C4" />
            <rect x="34" y="328" width="138" height="128" rx="10" fill="#E3D7C4" />
            <rect x="200" y="328" width="202" height="128" rx="10" fill="#E3D7C4" />

            {/* Streets */}
            <path d="M0 164 H600" stroke="#F9F6F0" strokeWidth="18" />
            <path d="M0 312 H600" stroke="#F9F6F0" strokeWidth="14" />
            <path d="M186 0 V500" stroke="#F9F6F0" strokeWidth="18" />
            <path d="M354 0 V500" stroke="#F9F6F0" strokeWidth="14" />
            <path
              d="M186 164 L354 312"
              stroke="#B86B43"
              strokeOpacity="0.28"
              strokeWidth="4"
              strokeDasharray="6 6"
            />

            {/* Subtle Street Labels */}
            <text
              x="212"
              y="168"
              fill="#5C473D"
              fontSize="11"
              fontFamily="DM Sans, sans-serif"
              letterSpacing="2"
            >
              ALDER LANE
            </text>
            <text
              x="194"
              y="262"
              fill="#5C473D"
              fontSize="11"
              fontFamily="DM Sans, sans-serif"
              letterSpacing="2"
              transform="rotate(-90 194 262)"
            >
              OAK STREET
            </text>
            <text
              x="64"
              y="102"
              fill="#5C6B52"
              fontSize="11"
              fontFamily="DM Sans, sans-serif"
              letterSpacing="1.5"
            >
              LAUREL PARK
            </text>
          </svg>

          {/* Top Map Pill */}
          <div className="relative z-10 flex items-center justify-between p-4 sm:p-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2C1A12]/10 bg-[#F9F6F0]/90 px-3.5 py-1.5 text-xs font-medium text-[#2C1A12] shadow-sm backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#B86B43]" />
              Pearl District &bull; Portland
            </span>
          </div>

          {/* Center Pin */}
          <div className="relative z-10 flex flex-col items-center justify-center px-4 pb-32 pt-4 sm:pb-24 sm:pt-6">
            <div className="relative flex items-center justify-center">
              <span className="absolute h-16 w-16 animate-ping rounded-full bg-[#B86B43]/25" />
              <span className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F9F6F0] bg-[#2C1A12] text-[#F9F6F0] shadow-xl">
                <MapPin className="h-5 w-5 text-[#EFE8DC]" />
              </span>
            </div>
            <div className="mt-3 rounded-xl border border-[#2C1A12]/10 bg-[#F9F6F0]/95 px-4 py-2 text-center shadow-md backdrop-blur-sm">
              <p className="font-serif text-sm font-semibold text-[#2C1A12]">
                Roast &amp; Bloom
              </p>
              <p className="text-[11px] text-[#5C473D]">248 Alder &amp; Oak Lane</p>
            </div>
          </div>

          {/* Bottom Directions Bar */}
          <div className="absolute bottom-3 left-3 right-3 z-10 sm:bottom-4 sm:left-4 sm:right-4">
            <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#2C1A12]/10 bg-[#F9F6F0]/95 px-4 py-3.5 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:px-5">
              <div className="min-w-0 text-xs text-[#5C473D]">
                <p className="font-medium text-[#2C1A12]">Street &amp; bike parking</p>
                <p>2 min walk from Oak St. Streetcar</p>
              </div>
              <a
                href="https://maps.google.com/?q=Portland+OR+97209"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#2C1A12] px-4 py-2 text-xs font-medium text-[#F9F6F0] transition-colors hover:bg-[#B86B43] sm:w-auto sm:shrink-0"
              >
                <Navigation className="h-3.5 w-3.5" />
                Get Directions
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
