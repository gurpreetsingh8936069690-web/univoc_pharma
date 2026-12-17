import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { CATEGORIES } from "../data/products";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#172B4D] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-12 md:gap-6 lg:gap-8">
          {/* Brand */}
          <div className="col-span-2 space-y-2.5 md:col-span-3">
            <BrandLogo variant="light" />
            <p className="max-w-xs text-[13px] leading-relaxed text-slate-300">
              Everyday healthcare, skin care, hair care, personal care, and
              wellness essentials.
            </p>
            <a
              href="https://www.instagram.com/univocpharma/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Univoc Pharma on Instagram"
              title="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#93D5FF] transition-colors hover:border-[#93D5FF]/60 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#93D5FF]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>

          {/* Categories */}
          <div className="min-w-0 md:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              Categories
            </h3>
            <ul className="mt-3 space-y-1.5 text-[13px] text-slate-300">
              <li>
                <Link to="/shop" className="transition-colors hover:text-white">
                  All Products
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.routeSlug}`}
                    className="transition-colors hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shopping */}
          <div className="min-w-0 md:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              Shopping
            </h3>
            <ul className="mt-3 space-y-1.5 text-[13px] text-slate-300">
              <li>
                <Link to="/cart" className="transition-colors hover:text-white">
                  Cart
                </Link>
              </li>
              <li>
                <Link
                  to="/track-order"
                  className="transition-colors hover:text-white"
                >
                  Track Order
                </Link>
              </li>
              <li>
                <Link
                  to="/checkout"
                  className="transition-colors hover:text-white"
                >
                  Checkout
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?wishlist=true"
                  className="transition-colors hover:text-white"
                >
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 min-w-0 md:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              Contact
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] text-slate-300">
              <li className="flex min-w-0 items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#93D5FF]" />
                <a
                  href="mailto:info@univocpharma.com"
                  className="min-w-0 break-words transition-colors hover:text-white"
                >
                  info@univocpharma.com
                </a>
              </li>
              <li className="flex min-w-0 items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#93D5FF]" />
                <span className="min-w-0 break-words">+91 80000 00000</span>
              </li>
              <li className="flex min-w-0 items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#93D5FF]" />
                <span className="min-w-0 break-words">
                  Univoc Pharma Corporate Office, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-1.5 border-t border-white/10 pt-4 text-[11px] text-slate-400 sm:flex-row">
          <p>© 2026 Univoc Pharma. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Developed and managed by{" "}
            <a
              href="https://www.thinkbuild.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-sm px-0.5 py-1 -my-1 font-semibold text-[#93D5FF] underline decoration-[#93D5FF]/50 underline-offset-2 transition-colors hover:text-white hover:decoration-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#93D5FF]"
            >
              Think Build
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
