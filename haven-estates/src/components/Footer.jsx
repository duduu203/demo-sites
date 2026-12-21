import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer
      id="contact"
      className="bg-[#1A1918] text-[#F7F5F0] border-t border-[#2D2A27] scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-[#F7F5F0]/15">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect
                  x="1"
                  y="1"
                  width="26"
                  height="26"
                  stroke="#F7F5F0"
                  strokeWidth="1.25"
                />
                <path
                  d="M9 7V21M19 7V21"
                  stroke="#F7F5F0"
                  strokeWidth="1.25"
                />
                <path d="M9 14H19" stroke="#9E7E53" strokeWidth="1.5" />
              </svg>
              <span className="text-xs font-medium tracking-[0.26em] uppercase text-[#F7F5F0]">
                Haven Estates
              </span>
            </div>

            <p className="text-sm text-[#F7F5F0]/68 leading-relaxed max-w-xs font-light">
              Curated representation for architecturally significant residences
              across California, New York, and the Mountain West.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E7E53]">
              Index
            </p>
            <ul className="space-y-2.5 text-sm text-[#F7F5F0]/75 font-light">
              <li>
                <a
                  href="#collection"
                  className="hover:text-[#F7F5F0] transition-colors"
                >
                  Collection
                </a>
              </li>
              <li>
                <a
                  href="#neighborhoods"
                  className="hover:text-[#F7F5F0] transition-colors"
                >
                  Neighborhoods
                </a>
              </li>
              <li>
                <a
                  href="#journal"
                  className="hover:text-[#F7F5F0] transition-colors"
                >
                  The Atelier
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-[#F7F5F0] transition-colors"
                >
                  Private Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E7E53]">
              Private Offices
            </p>
            <div className="space-y-3 text-sm text-[#F7F5F0]/75 font-light">
              <p>
                458 Mercer Street, Penthouse
                <br />
                New York, NY 10013
              </p>
              <p>
                1240 Coast Village Road
                <br />
                Montecito, CA 93108
              </p>
              <p className="pt-1 text-[#F7F5F0]">
                atelier@havenestates.com
                <br />
                <span className="tabular-nums text-[#F7F5F0]/75">
                  +1 (212) 555-0190
                </span>
              </p>
            </div>
          </div>

          {/* Single-Line Newsletter Signup */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E7E53]">
              The Private Dispatch
            </p>
            <p className="text-sm text-[#F7F5F0]/68 font-light leading-relaxed">
              Receive seasonal architectural dossiers and discreet off-market
              releases.
            </p>

            {subscribed ? (
              <div className="pt-2 flex items-center gap-2 text-xs text-[#EFECE4] animate-fade-in">
                <Check className="w-4 h-4 text-[#9E7E53]" strokeWidth={1.8} />
                <span>You are on the private dispatch list.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="pt-2 flex items-center border-b border-[#F7F5F0]/35 focus-within:border-[#9E7E53] transition-colors"
              >
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full py-2.5 bg-transparent text-sm text-[#F7F5F0] placeholder:text-[#F7F5F0]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="pl-3 py-2.5 text-[#F7F5F0]/80 hover:text-[#9E7E53] transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-[#F7F5F0]/45">
          <p>© {CURRENT_YEAR} Haven Estates LLC. All Rights Reserved.</p>
          <p>Architectural Brokerage · Equal Housing Opportunity</p>
        </div>
      </div>
    </footer>
  );
}
