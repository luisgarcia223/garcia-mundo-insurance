/**
 * Footer Component — Garcia-Mundo Insurance
 * Design: Deep navy background, warm amber accents
 * Contact info, quick links, service areas
 */
import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "wouter";

const PHONE_NUMBER = "(773) 800-5670";
const PHONE_HREF = "tel:+17738005670";

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80 font-body">
      <div className="container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <span className="font-display text-2xl font-bold text-white">
                Garcia-Mundo
              </span>
              <br />
              <span className="text-xs uppercase tracking-[0.2em] text-white/50">
                Insurance
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60 mb-6">
              Your trusted independent insurance agency serving the Chicagoland area,
              surrounding suburbs, and Northwest Indiana.
            </p>
            <div className="space-y-3">
              <a href={PHONE_HREF} className="flex items-center gap-3 text-white/80 hover:text-warm-amber transition-colors no-underline">
                <Phone className="w-4 h-4 text-warm-amber" />
                <span className="text-sm font-medium">{PHONE_NUMBER}</span>
              </a>
              <a href="mailto:info@garciamundoinsurance.com" className="flex items-center gap-3 text-white/80 hover:text-warm-amber transition-colors no-underline">
                <Mail className="w-4 h-4 text-warm-amber" />
                <span className="text-sm">info@garciamundoinsurance.com</span>
              </a>
              <div className="flex items-start gap-3 text-white/60">
                <MapPin className="w-4 h-4 text-warm-amber mt-0.5 shrink-0" />
                <span className="text-sm">Chicagoland Area &amp; Northwest Indiana</span>
              </div>
            </div>
          </div>

          {/* Coverage Links */}
          <div>
            <h4 className="font-display text-base font-semibold text-white mb-5">Coverage</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/quote/auto" className="text-sm text-white/60 hover:text-warm-amber transition-colors no-underline">
                  Auto Insurance
                </Link>
              </li>
              <li>
                <Link href="/quote/home" className="text-sm text-white/60 hover:text-warm-amber transition-colors no-underline">
                  Home Insurance
                </Link>
              </li>
              <li>
                <Link href="/quote/life" className="text-sm text-white/60 hover:text-warm-amber transition-colors no-underline">
                  Life Insurance
                </Link>
              </li>
              <li>
                <Link href="/quote/commercial" className="text-sm text-white/60 hover:text-warm-amber transition-colors no-underline">
                  Commercial Insurance
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-base font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/quote" className="text-sm text-white/60 hover:text-warm-amber transition-colors no-underline">
                  Get a Quote
                </Link>
              </li>
              <li>
                <a href="#about" className="text-sm text-white/60 hover:text-warm-amber transition-colors no-underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-sm text-white/60 hover:text-warm-amber transition-colors no-underline">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href={PHONE_HREF} className="text-sm text-white/60 hover:text-warm-amber transition-colors no-underline">
                  Call Us
                </a>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="font-display text-base font-semibold text-white mb-5">Service Areas</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>Chicago</li>
              <li>Chicagoland Suburbs</li>
              <li>Northwest Indiana</li>
              <li>Surrounding Communities</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40">
              &copy; {new Date().getFullYear()} Garcia-Mundo Insurance. All rights reserved.
            </p>
            <p className="text-xs text-white/40">
              Licensed Insurance Agency &mdash; Illinois &amp; Indiana
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
