/**
 * Navbar Component — Garcia-Mundo Insurance
 * Design: Warm Authority editorial style
 * - Slate blue nav on scroll, transparent at top
 * - Playfair Display for brand, Source Sans 3 for links
 * - Warm amber accent for CTA
 * - Click-to-call always visible
 */
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";

const PHONE_NUMBER = "(773) 800-5670";
const PHONE_HREF = "tel:+17738005670";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const isHome = location === "/";

  const navBg = scrolled || !isHome
    ? "bg-slate-blue/95 backdrop-blur-md shadow-lg"
    : "bg-transparent";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="container">
        <div className="flex items-center justify-between h-[72px] lg:h-20">
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div className="flex flex-col">
              <span className="font-display text-xl lg:text-2xl font-bold text-white leading-tight tracking-tight">
                Garcia-Mundo
              </span>
              <span className="text-[0.65rem] lg:text-xs font-body text-white/70 uppercase tracking-[0.2em] -mt-0.5">
                Insurance
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className="text-sm font-body font-medium text-white/85 hover:text-white transition-colors no-underline">
              Home
            </Link>
            <Link href="/quote/auto" className="text-sm font-body font-medium text-white/85 hover:text-white transition-colors no-underline">
              Auto
            </Link>
            <Link href="/quote/home" className="text-sm font-body font-medium text-white/85 hover:text-white transition-colors no-underline">
              Home Insurance
            </Link>
            <Link href="/quote/life" className="text-sm font-body font-medium text-white/85 hover:text-white transition-colors no-underline">
              Life
            </Link>
            <Link href="/quote/commercial" className="text-sm font-body font-medium text-white/85 hover:text-white transition-colors no-underline">
              Commercial
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 text-white/90 hover:text-white transition-colors no-underline"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-body font-semibold">{PHONE_NUMBER}</span>
            </a>
            <Link href="/quote">
              <Button className="bg-warm-amber hover:bg-warm-amber-dark text-navy font-body font-semibold text-sm px-5 py-2 rounded-md shadow-md hover:shadow-lg transition-all">
                Get a Quote
              </Button>
            </Link>
          </div>

          {/* Mobile: phone + hamburger */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-warm-amber text-navy"
              aria-label="Call us"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex items-center justify-center w-10 h-10 text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-slate-blue/98 backdrop-blur-md border-t border-white/10">
          <div className="container py-6 space-y-1">
            <Link href="/" className="block py-3 text-base font-body font-medium text-white/90 hover:text-white no-underline">
              Home
            </Link>
            <Link href="/quote/auto" className="block py-3 text-base font-body font-medium text-white/90 hover:text-white no-underline">
              Auto Insurance
            </Link>
            <Link href="/quote/home" className="block py-3 text-base font-body font-medium text-white/90 hover:text-white no-underline">
              Home Insurance
            </Link>
            <Link href="/quote/life" className="block py-3 text-base font-body font-medium text-white/90 hover:text-white no-underline">
              Life Insurance
            </Link>
            <Link href="/quote/commercial" className="block py-3 text-base font-body font-medium text-white/90 hover:text-white no-underline">
              Commercial Insurance
            </Link>
            <div className="pt-4 border-t border-white/10">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2 py-3 text-warm-amber font-body font-semibold no-underline"
              >
                <Phone className="w-4 h-4" />
                {PHONE_NUMBER}
              </a>
              <Link href="/quote">
                <Button className="w-full mt-2 bg-warm-amber hover:bg-warm-amber-dark text-navy font-body font-semibold">
                  Get a Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
