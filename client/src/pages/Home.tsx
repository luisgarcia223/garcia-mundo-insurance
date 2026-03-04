/**
 * Home Page — Garcia-Mundo Insurance
 * Design: "Warm Authority" editorial style
 * - Playfair Display headings, Source Sans 3 body
 * - Slate blue (#1E3A5F) primary, warm amber (#D4A843) accents
 * - Cream (#FAF8F5) backgrounds, charcoal (#2D3436) text
 * - Photography-forward, editorial layout
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  Phone,
  Car,
  Home as HomeIcon,
  Heart,
  Building2,
  Shield,
  Users,
  Zap,
  MapPin,
  ClipboardList,
  Search,
  CheckCircle2,
  Star,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { Link } from "wouter";

const PHONE_HREF = "tel:+17738005670";
const PHONE_NUMBER = "(773) 800-5670";

const HERO_BG = "https://private-us-east-1.manuscdn.com/sessionFile/xuSJWtpvUhSDGyRdsXB599/sandbox/uIUUjpDMgk4Ohokxeof5tI-img-1_1772131946000_na1fn_aGVyby1iZw.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveHVTSld0cHZVaFNER3lSZHNYQjU5OS9zYW5kYm94L3VJVVVqcERNZ2s0T2hva3hlb2Y1dEktaW1nLTFfMTc3MjEzMTk0NjAwMF9uYTFmbl9hR1Z5YnkxaVp3LmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=DbRq-3SPSTNaWx19dMsD1f29FPLhfV9ZaftaepvNutAUPWCcwF5PZU246FVI2O0Zaw503ydZSAE6OW~QQTrnd~cyeREUPndIxeIJ9gXLFv9dyrwGkXXF8aT0iHJK~gmWS77p~p3grB9tkxFYyYs9QnE6MhcrS-rPahcQL0grtPI6mjGXcSaY885JZnrHRiN84lJ9iyTDja7DRwgrXEiYhKwM2Rnio47EGshzImyQaFrOZfEinWtqyaVbq042K1kYQE7Cje0j0EetdCvRNwwSqDlhpcpQ90Av5GFqIWMosHYcjjxUQJWB0B8k-dF-B2owuUVkDaP81o30-7GZLod5iQ__";

const AGENT_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/xuSJWtpvUhSDGyRdsXB599/sandbox/uIUUjpDMgk4Ohokxeof5tI-img-2_1772131928000_na1fn_YWdlbnQtcG9ydHJhaXQ.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveHVTSld0cHZVaFNER3lSZHNYQjU5OS9zYW5kYm94L3VJVVVqcERNZ2s0T2hva3hlb2Y1dEktaW1nLTJfMTc3MjEzMTkyODAwMF9uYTFmbl9ZV2RsYm5RdGNHOXlkSEpoYVhRLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=D6P~ZLcFcijfm8V28A5iuXRdhPBOodaHajyWzXjNm6qL~BGRhmbeByrSEVXowmNbR6C~sKEOsdbS7BlHIE2fvjuP9GrPSe~VI4nqqkDgnNSO4Yk-m9ODEJT3y5wfu5VTSsvz-zRVa0O8YGMDFUJtvyIP-lmjaGEM2nBdLeiOxQR5fU0CJdQ7HZ71NwFhuMoq7XzUgMJiJgksFSRSlTjrC8hFkADMvYAeyvB0wGHq51PMt3dqk0Devc-ldfj5nerXResj81F6ypqwYzqTfnVFC7CCvx6uWmBqUY2-YSY89i~jBo2roR~lIp1lq6FXD50mqr38~l~NlyzD39JuMDwiNA__";

const OFFICE_IMG = "https://private-us-east-1.manuscdn.com/sessionFile/xuSJWtpvUhSDGyRdsXB599/sandbox/uIUUjpDMgk4Ohokxeof5tI-img-4_1772131904000_na1fn_b2ZmaWNlLW1lZXRpbmc.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveHVTSld0cHZVaFNER3lSZHNYQjU5OS9zYW5kYm94L3VJVVVqcERNZ2s0T2hva3hlb2Y1dEktaW1nLTRfMTc3MjEzMTkwNDAwMF9uYTFmbl9iMlptYVdObExXMWxaWFJwYm1jLmpwZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=BQj06i30NrjguWlrXs8y~owUhbc4cNRglf0PALqvAA-FVjdIWw-aRgtRpfmZrgIgHuhnD-OdvvCrYZ8UdPUKiaZv-l~FcDDZPSqjVTD0DgnR90fb-FMe7yahjmJcOSz7Kj37hoyfThQlE-rwc~HUxiv1UCQC-BZXwdGDAaaQvGZORRJhmZRy7qTiDoJvht6X14ZPKh-bUQFjtTg0jJbITisbuQycbWVi7inr~yKmRPdwUw6d8wQMWQGaRRVQB6DDDWk~wXp733Unqq-7d7Myr~U7WcnKJTgQlke-W8QlX~9bveuLLrRftxPDFeNt~v2fjxIFfbHRL1bHRH39g6VslA__";

const CTA_BG = "https://private-us-east-1.manuscdn.com/sessionFile/xuSJWtpvUhSDGyRdsXB599/sandbox/uIUUjpDMgk4Ohokxeof5tI-img-5_1772131919000_na1fn_Y3RhLWJn.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveHVTSld0cHZVaFNER3lSZHNYQjU5OS9zYW5kYm94L3VJVVVqcERNZ2s0T2hva3hlb2Y1dEktaW1nLTVfMTc3MjEzMTkxOTAwMF9uYTFmbl9ZM1JoTFdKbi5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=CkVFMlE6v8uT1VJmFLb49HIj-B0DQdRoX~iBvbIih3knfnfGUoXLyp2cPGqsZjcxYV1iEzvKwBzYH4WAcr6v8g7OvHLdM5Zcx-5nWnD6CO19jTAt5JsdETbu09tCdOQsFQ8D8JdA6zEBUu18RJC7rC~iIE93fFAJuxELBuhA~XAPQrm95iouk7KyBfEZJhm7OwP3vodGq9lPcXqsjAno-xJEaq1X7IWh-7R8oEUhiluncbZ7RzFzfgZTlyxX3GHpwgX2tn3WHrpumUJ7W5pC5-M8HHyo4U58q-FMn3U9E6EHWnVaA2PhQCYK3i~~Mzrb~JQE3MOlMO4MVFN~M6bObQ__";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 } as const,
  }),
};

const coverageItems = [
  {
    icon: Car,
    title: "Auto Insurance",
    desc: "Protect your vehicle and your family on the road with comprehensive auto coverage tailored to your needs.",
    link: "/quote/auto",
  },
  {
    icon: HomeIcon,
    title: "Home Insurance",
    desc: "Safeguard your most valuable asset with homeowners coverage that gives you peace of mind.",
    link: "/quote/home",
  },
  {
    icon: Heart,
    title: "Life Insurance",
    desc: "Secure your family's financial future with life insurance plans designed around your goals.",
    link: "/quote/life",
  },
  {
    icon: Building2,
    title: "Commercial Insurance",
    desc: "Keep your business protected with tailored commercial coverage from trusted carriers.",
    link: "/quote/commercial",
  },
];

const whyUsItems = [
  { icon: Users, title: "Personalized Service", desc: "We take the time to understand your unique situation and recommend coverage that truly fits." },
  { icon: Shield, title: "Multiple Trusted Carriers", desc: "As an independent agency, we shop across top-rated carriers to find you the best value." },
  { icon: Zap, title: "Fast & Simple Quotes", desc: "Our streamlined process gets you accurate quotes quickly — no runaround, no hassle." },
  { icon: MapPin, title: "Local Expertise", desc: "We know the Chicagoland area and Northwest Indiana inside and out, so your coverage is right for where you live." },
  { icon: ClipboardList, title: "Coverage Reviews & Bundling", desc: "We regularly review your policies and look for bundling opportunities to save you money." },
];

const steps = [
  { num: "01", title: "Submit Your Information", desc: "Fill out a simple form or give us a call. We'll gather the details we need to get started." },
  { num: "02", title: "We Shop & Review Options", desc: "Our team compares quotes from multiple carriers to find the best coverage at the best price." },
  { num: "03", title: "You Choose What Fits Best", desc: "We present your options clearly so you can make a confident, informed decision." },
];

const testimonials = [
  {
    name: "Maria S.",
    location: "Chicago, IL",
    text: "Garcia-Mundo made switching insurance so easy. They found me better coverage for less than what I was paying. I recommend them to everyone.",
    rating: 5,
  },
  {
    name: "James T.",
    location: "Hammond, IN",
    text: "I've been with this agency for three years now. They handle my auto and home insurance, and every interaction has been professional and helpful.",
    rating: 5,
  },
  {
    name: "Sandra L.",
    location: "Cicero, IL",
    text: "When I had a claim, they walked me through every step. It's rare to find an agency that truly cares about their clients. Highly recommended.",
    rating: 5,
  },
  {
    name: "Roberto M.",
    location: "Gary, IN",
    text: "As a small business owner, finding the right commercial insurance was stressful until I found Garcia-Mundo. They made it simple and saved me money.",
    rating: 5,
  },
  {
    name: "Angela D.",
    location: "Berwyn, IL",
    text: "They bundled my home and auto and I'm saving over $800 a year. The team is always available when I have questions. Five stars all around.",
    rating: 5,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen pb-16 lg:pb-0">
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={HERO_BG}
            alt="Chicago skyline at golden hour"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/40" />
        </div>

        <div className="container relative z-10 pt-24 pb-16 lg:pt-0 lg:pb-0">
          <div className="max-w-2xl">
            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={0}
              className="font-body text-warm-amber text-sm font-semibold uppercase tracking-[0.15em] mb-5"
            >
              Independent Insurance Agency
            </motion.p>
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={1}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6"
            >
              Insurance made simple for your home, business, and future.
            </motion.h1>
            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={2}
              className="font-body text-lg lg:text-xl text-white/80 mb-8 leading-relaxed max-w-xl"
            >
              Smart coverage. Real guidance. Quotes made easy.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={3}
              className="flex flex-wrap gap-3 mb-8"
            >
              <Link href="/quote">
                <Button className="bg-warm-amber hover:bg-warm-amber-dark text-navy font-body font-semibold text-base px-7 py-3 h-auto rounded-md shadow-lg hover:shadow-xl transition-all">
                  Get a Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <a href={PHONE_HREF}>
                <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 font-body font-semibold text-base px-7 py-3 h-auto rounded-md backdrop-blur-sm">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </Button>
              </a>
              <Link href="/quote">
                <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 font-body font-semibold text-base px-7 py-3 h-auto rounded-md backdrop-blur-sm">
                  Review My Coverage
                </Button>
              </Link>
            </motion.div>

            <motion.p
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              custom={4}
              className="font-body text-sm text-white/50 flex items-center gap-2"
            >
              <MapPin className="w-3.5 h-3.5" />
              Serving the Chicagoland area, surrounding suburbs, and Northwest Indiana
            </motion.p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden lg:block">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* ===== COVERAGE OVERVIEW ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="text-center mb-14 lg:mb-16"
          >
            <p className="font-body text-warm-amber-dark text-sm font-semibold uppercase tracking-[0.15em] mb-3">
              What We Cover
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-charcoal">
              Protection for Every Part of Your Life
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coverageItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                custom={i}
                className="group bg-white rounded-lg border border-border p-7 lg:p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-warm-amber/15 flex items-center justify-center mb-5 group-hover:bg-warm-amber/25 transition-colors">
                  <item.icon className="w-5 h-5 text-warm-amber-dark" />
                </div>
                <h3 className="font-display text-xl font-semibold text-charcoal mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-5">
                  {item.desc}
                </p>
                <Link href={item.link}>
                  <Button variant="outline" className="font-body text-sm font-medium border-slate-blue/20 text-slate-blue hover:bg-slate-blue hover:text-white transition-all group-hover:border-slate-blue">
                    Request a Quote
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section id="why-us" className="py-20 lg:py-28 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image side */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="relative order-2 lg:order-1"
            >
              <div className="rounded-lg overflow-hidden shadow-2xl">
                <img
                  src={OFFICE_IMG}
                  alt="Professional insurance consultation"
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-slate-blue text-white rounded-lg p-5 shadow-xl">
                <p className="font-display text-3xl font-bold text-warm-amber">15+</p>
                <p className="font-body text-xs text-white/70 mt-1">Years of<br />Experience</p>
              </div>
            </motion.div>

            {/* Content side */}
            <div className="order-1 lg:order-2">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
              >
                <p className="font-body text-warm-amber-dark text-sm font-semibold uppercase tracking-[0.15em] mb-3">
                  Why Choose Us
                </p>
                <h2 className="font-display text-3xl lg:text-4xl font-bold text-charcoal mb-6">
                  Why Garcia-Mundo Insurance?
                </h2>
                <p className="font-body text-muted-foreground leading-relaxed mb-8">
                  We believe insurance should be straightforward. As an independent agency,
                  we work for you — not the insurance companies. That means better options,
                  better prices, and better service.
                </p>
              </motion.div>

              <div className="space-y-5">
                {whyUsItems.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-40px" }}
                    variants={fadeUp}
                    custom={i}
                    className="flex gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cream flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-slate-blue" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-semibold text-charcoal mb-1">
                        {item.title}
                      </h4>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 3-STEP PROCESS ===== */}
      <section className="py-20 lg:py-28 bg-slate-blue">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="text-center mb-14 lg:mb-16"
          >
            <p className="font-body text-warm-amber text-sm font-semibold uppercase tracking-[0.15em] mb-3">
              How It Works
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-white">
              Getting Covered Is Easy
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                custom={i}
                className="relative text-center"
              >
                <div className="font-display text-6xl lg:text-7xl font-bold text-white/[0.06] absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 select-none pointer-events-none">
                  {step.num}
                </div>
                <div className="relative pt-8">
                  <div className="w-14 h-14 rounded-full bg-warm-amber/20 flex items-center justify-center mx-auto mb-5">
                    {i === 0 && <ClipboardList className="w-6 h-6 text-warm-amber" />}
                    {i === 1 && <Search className="w-6 h-6 text-warm-amber" />}
                    {i === 2 && <CheckCircle2 className="w-6 h-6 text-warm-amber" />}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-white/60 leading-relaxed max-w-xs mx-auto">
                    {step.desc}
                  </p>
                </div>

                {/* Connector line (desktop) */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 w-12 lg:w-16 h-px bg-white/15" />
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={4}
            className="text-center mt-12"
          >
            <Link href="/quote">
              <Button className="bg-warm-amber hover:bg-warm-amber-dark text-navy font-body font-semibold text-base px-8 py-3 h-auto rounded-md shadow-lg">
                Start Your Quote
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="text-center mb-14 lg:mb-16"
          >
            <p className="font-body text-warm-amber-dark text-sm font-semibold uppercase tracking-[0.15em] mb-3">
              Client Testimonials
            </p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-charcoal">
              What Our Clients Say
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div
                key={t.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                custom={i}
                className="bg-white rounded-lg border border-border p-7 lg:p-8"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-warm-amber text-warm-amber" />
                  ))}
                </div>
                <p className="font-body text-sm text-charcoal/80 leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <div>
                  <p className="font-body text-sm font-semibold text-charcoal">{t.name}</p>
                  <p className="font-body text-xs text-muted-foreground">{t.location}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Second row — 2 cards centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-3xl mx-auto">
            {testimonials.slice(3).map((t, i) => (
              <motion.div
                key={t.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={fadeUp}
                custom={i}
                className="bg-white rounded-lg border border-border p-7 lg:p-8"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-warm-amber text-warm-amber" />
                  ))}
                </div>
                <p className="font-body text-sm text-charcoal/80 leading-relaxed mb-6 italic">
                  "{t.text}"
                </p>
                <div>
                  <p className="font-body text-sm font-semibold text-charcoal">{t.name}</p>
                  <p className="font-body text-xs text-muted-foreground">{t.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT THE AGENCY ===== */}
      <section id="about" className="py-20 lg:py-28 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
            {/* Agent Photo */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              className="lg:col-span-2"
            >
              <div className="relative max-w-sm mx-auto lg:mx-0">
                <div className="rounded-lg overflow-hidden shadow-2xl">
                  <img
                    src={AGENT_IMG}
                    alt="Lead agent at Garcia-Mundo Insurance"
                    className="w-full h-auto object-cover aspect-[3/4]"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-warm-amber/20 rounded-lg -z-10" />
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-slate-blue/10 rounded-lg -z-10" />
              </div>
            </motion.div>

            {/* About Content */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              custom={1}
              className="lg:col-span-3"
            >
              <p className="font-body text-warm-amber-dark text-sm font-semibold uppercase tracking-[0.15em] mb-3">
                About Our Agency
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-charcoal mb-6">
                Built on Trust. Driven by Service.
              </h2>
              <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
                <p>
                  Garcia-Mundo Insurance was founded with a simple mission: to provide families
                  and businesses in the Chicagoland area and Northwest Indiana with honest,
                  reliable insurance guidance. We believe everyone deserves access to quality
                  coverage and a team that genuinely cares about their well-being.
                </p>
                <p>
                  As an independent agency, we are not tied to any single insurance company.
                  This means we can shop the market on your behalf, comparing options from
                  multiple trusted carriers to find the coverage that fits your life and your
                  budget. Our team brings years of experience across auto, home, life, and
                  commercial insurance.
                </p>
                <p>
                  Whether you are a first-time homeowner, a growing business, or simply looking
                  for better rates, our team is here to help. We take the time to listen, explain
                  your options clearly, and stand by you when it matters most.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/quote">
                  <Button className="bg-slate-blue hover:bg-navy-light text-white font-body font-semibold px-6 py-3 h-auto">
                    Get a Quote
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <a href={PHONE_HREF}>
                  <Button variant="outline" className="border-slate-blue/30 text-slate-blue hover:bg-slate-blue/5 font-body font-semibold px-6 py-3 h-auto">
                    <Phone className="w-4 h-4 mr-2" />
                    {PHONE_NUMBER}
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={CTA_BG}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/85" />
        </div>

        <div className="container relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="font-display text-3xl lg:text-5xl font-bold text-white mb-5 leading-tight">
              Ready to Protect What Matters Most?
            </h2>
            <p className="font-body text-lg text-white/70 mb-8 leading-relaxed">
              Get a free, no-obligation quote in minutes. Or call us to speak with a licensed
              agent who can review your current coverage and find ways to save.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/quote">
                <Button className="bg-warm-amber hover:bg-warm-amber-dark text-navy font-body font-semibold text-base px-8 py-3 h-auto rounded-md shadow-lg">
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/quote">
                <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 font-body font-semibold text-base px-8 py-3 h-auto rounded-md backdrop-blur-sm">
                  Review My Coverage
                </Button>
              </Link>
              <a href={PHONE_HREF}>
                <Button variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 font-body font-semibold text-base px-8 py-3 h-auto rounded-md backdrop-blur-sm">
                  <Phone className="w-4 h-4 mr-2" />
                  Call {PHONE_NUMBER}
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      {/* Mobile sticky CTA bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <div className="flex items-center gap-2 p-3">
          <a href={PHONE_HREF} className="flex-1">
            <Button variant="outline" className="w-full font-body font-semibold text-sm border-slate-blue/30 text-slate-blue h-11">
              <Phone className="w-4 h-4 mr-1.5" />
              Call Now
            </Button>
          </a>
          <Link href="/quote" className="flex-1">
            <Button className="w-full bg-warm-amber hover:bg-warm-amber-dark text-navy font-body font-semibold text-sm h-11">
              Get a Quote
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
