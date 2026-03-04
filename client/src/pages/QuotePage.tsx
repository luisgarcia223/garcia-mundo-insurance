/**
 * Quote Page — Garcia-Mundo Insurance
 * Design: Warm Authority editorial style
 * - Separate forms for Auto, Home, Life, Commercial
 * - Tab-based navigation between form types
 * - Mobile-friendly, fast, simple
 * - Callback request option
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import {
  Car,
  Home as HomeIcon,
  Heart,
  Building2,
  Phone,
  CheckCircle2,
  ArrowRight,
  Send,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { toast } from "sonner";

const PHONE_NUMBER = "(773) 800-5670";
const PHONE_HREF = "tel:+17738005670";

type QuoteType = "auto" | "home" | "life" | "commercial";

const tabs: { id: QuoteType; label: string; icon: typeof Car }[] = [
  { id: "auto", label: "Auto", icon: Car },
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "life", label: "Life", icon: Heart },
  { id: "commercial", label: "Commercial", icon: Building2 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label className="font-body text-sm font-medium text-charcoal">{label}</Label>
      {children}
    </div>
  );
}

function SharedFields() {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup label="First Name *">
          <Input placeholder="John" required className="font-body h-11" />
        </FieldGroup>
        <FieldGroup label="Last Name *">
          <Input placeholder="Smith" required className="font-body h-11" />
        </FieldGroup>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup label="Email *">
          <Input type="email" placeholder="john@example.com" required className="font-body h-11" />
        </FieldGroup>
        <FieldGroup label="Phone *">
          <Input type="tel" placeholder="(773) 555-0123" required className="font-body h-11" />
        </FieldGroup>
      </div>
      <FieldGroup label="ZIP Code *">
        <Input placeholder="60601" required className="font-body h-11 max-w-[200px]" />
      </FieldGroup>
    </>
  );
}

function AutoFields() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FieldGroup label="Vehicle Year">
          <Input placeholder="2023" className="font-body h-11" />
        </FieldGroup>
        <FieldGroup label="Vehicle Make">
          <Input placeholder="Toyota" className="font-body h-11" />
        </FieldGroup>
        <FieldGroup label="Vehicle Model">
          <Input placeholder="Camry" className="font-body h-11" />
        </FieldGroup>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup label="Number of Drivers">
          <Select>
            <SelectTrigger className="font-body h-11">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1</SelectItem>
              <SelectItem value="2">2</SelectItem>
              <SelectItem value="3">3</SelectItem>
              <SelectItem value="4+">4+</SelectItem>
            </SelectContent>
          </Select>
        </FieldGroup>
        <FieldGroup label="Current Insurance">
          <Select>
            <SelectTrigger className="font-body h-11">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yes">Currently Insured</SelectItem>
              <SelectItem value="no">Not Currently Insured</SelectItem>
              <SelectItem value="switching">Looking to Switch</SelectItem>
            </SelectContent>
          </Select>
        </FieldGroup>
      </div>
    </div>
  );
}

function HomeFields() {
  return (
    <div className="space-y-5">
      <FieldGroup label="Property Address">
        <Input placeholder="123 Main St, Chicago, IL" className="font-body h-11" />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup label="Property Type">
          <Select>
            <SelectTrigger className="font-body h-11">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="single-family">Single Family Home</SelectItem>
              <SelectItem value="condo">Condo / Townhome</SelectItem>
              <SelectItem value="multi-family">Multi-Family</SelectItem>
              <SelectItem value="rental">Rental Property</SelectItem>
            </SelectContent>
          </Select>
        </FieldGroup>
        <FieldGroup label="Year Built">
          <Input placeholder="1995" className="font-body h-11" />
        </FieldGroup>
      </div>
      <FieldGroup label="Current Insurance">
        <Select>
          <SelectTrigger className="font-body h-11 max-w-sm">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="yes">Currently Insured</SelectItem>
            <SelectItem value="no">Not Currently Insured</SelectItem>
            <SelectItem value="new-purchase">New Home Purchase</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>
    </div>
  );
}

function LifeFields() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup label="Date of Birth">
          <Input type="date" className="font-body h-11" />
        </FieldGroup>
        <FieldGroup label="Coverage Amount Desired">
          <Select>
            <SelectTrigger className="font-body h-11">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="100k">$100,000</SelectItem>
              <SelectItem value="250k">$250,000</SelectItem>
              <SelectItem value="500k">$500,000</SelectItem>
              <SelectItem value="1m">$1,000,000</SelectItem>
              <SelectItem value="other">Not Sure / Other</SelectItem>
            </SelectContent>
          </Select>
        </FieldGroup>
      </div>
      <FieldGroup label="Coverage Type">
        <Select>
          <SelectTrigger className="font-body h-11 max-w-sm">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="term">Term Life</SelectItem>
            <SelectItem value="whole">Whole Life</SelectItem>
            <SelectItem value="universal">Universal Life</SelectItem>
            <SelectItem value="not-sure">Not Sure</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>
    </div>
  );
}

function CommercialFields() {
  return (
    <div className="space-y-5">
      <FieldGroup label="Business Name">
        <Input placeholder="Your Business Name" className="font-body h-11" />
      </FieldGroup>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FieldGroup label="Industry / Business Type">
          <Input placeholder="e.g., Restaurant, Retail, Contractor" className="font-body h-11" />
        </FieldGroup>
        <FieldGroup label="Number of Employees">
          <Select>
            <SelectTrigger className="font-body h-11">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1-5">1–5</SelectItem>
              <SelectItem value="6-25">6–25</SelectItem>
              <SelectItem value="26-100">26–100</SelectItem>
              <SelectItem value="100+">100+</SelectItem>
            </SelectContent>
          </Select>
        </FieldGroup>
      </div>
      <FieldGroup label="Coverage Needed">
        <Select>
          <SelectTrigger className="font-body h-11 max-w-sm">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="general-liability">General Liability</SelectItem>
            <SelectItem value="bop">Business Owner's Policy (BOP)</SelectItem>
            <SelectItem value="workers-comp">Workers' Compensation</SelectItem>
            <SelectItem value="commercial-auto">Commercial Auto</SelectItem>
            <SelectItem value="multiple">Multiple / Not Sure</SelectItem>
          </SelectContent>
        </Select>
      </FieldGroup>
    </div>
  );
}

export default function QuotePage() {
  const params = useParams<{ type?: string }>();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<QuoteType>("auto");
  const [submitted, setSubmitted] = useState(false);
  const [callbackRequested, setCallbackRequested] = useState(false);

  useEffect(() => {
    const validTypes: QuoteType[] = ["auto", "home", "life", "commercial"];
    if (params.type && validTypes.includes(params.type as QuoteType)) {
      setActiveTab(params.type as QuoteType);
    }
    setSubmitted(false);
    window.scrollTo(0, 0);
  }, [params.type]);

  const handleTabChange = (tab: QuoteType) => {
    setActiveTab(tab);
    setLocation(`/quote/${tab}`);
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Quote request submitted! We'll be in touch shortly.");
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream">
        <Navbar />
        <div className="pt-28 pb-20 lg:pt-36 lg:pb-28">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="max-w-lg mx-auto text-center"
            >
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="font-display text-3xl lg:text-4xl font-bold text-charcoal mb-4">
                Thank You!
              </h1>
              <p className="font-body text-lg text-muted-foreground mb-3">
                Your {activeTab} insurance quote request has been submitted successfully.
              </p>
              <p className="font-body text-muted-foreground mb-8">
                A member of our team will review your information and reach out within one
                business day. If you need immediate assistance, please call us.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href={PHONE_HREF}>
                  <Button className="bg-slate-blue hover:bg-navy-light text-white font-body font-semibold px-6 py-3 h-auto">
                    <Phone className="w-4 h-4 mr-2" />
                    Call {PHONE_NUMBER}
                  </Button>
                </a>
                <Button
                  variant="outline"
                  onClick={() => { setSubmitted(false); setLocation("/"); }}
                  className="font-body font-semibold px-6 py-3 h-auto border-slate-blue/30 text-slate-blue"
                >
                  Back to Home
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pb-16 lg:pb-0">
      <Navbar />

      {/* Header */}
      <div className="bg-slate-blue pt-28 pb-14 lg:pt-36 lg:pb-16">
        <div className="container">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto"
          >
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-white mb-3">
              Request a Free Quote
            </h1>
            <p className="font-body text-white/70 text-lg">
              Fill out the form below and our team will get back to you with personalized
              options — usually within one business day.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-border sticky top-[72px] lg:top-[80px] z-30">
        <div className="container">
          <div className="flex overflow-x-auto -mx-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-2 px-5 py-4 font-body text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    isActive
                      ? "border-warm-amber text-slate-blue"
                      : "border-transparent text-muted-foreground hover:text-charcoal"
                  }`}
                >
                  <tab.icon className={`w-4 h-4 ${isActive ? "text-warm-amber-dark" : ""}`} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="py-12 lg:py-16">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">
            {/* Main Form */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-lg border border-border p-6 lg:p-8 shadow-sm">
                <h2 className="font-display text-xl font-semibold text-charcoal mb-1">
                  {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Insurance Quote
                </h2>
                <p className="font-body text-sm text-muted-foreground mb-6">
                  Fields marked with * are required.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <SharedFields />

                  <div className="border-t border-border pt-5">
                    <h3 className="font-display text-base font-semibold text-charcoal mb-4">
                      {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Details
                    </h3>
                    {activeTab === "auto" && <AutoFields />}
                    {activeTab === "home" && <HomeFields />}
                    {activeTab === "life" && <LifeFields />}
                    {activeTab === "commercial" && <CommercialFields />}
                  </div>

                  <div className="border-t border-border pt-5">
                    <FieldGroup label="Additional Notes or Questions">
                      <Textarea
                        placeholder="Tell us anything else that would help us prepare your quote..."
                        className="font-body min-h-[100px]"
                      />
                    </FieldGroup>
                  </div>

                  {/* Callback checkbox */}
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="callback"
                      checked={callbackRequested}
                      onChange={(e) => setCallbackRequested(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded border-border text-slate-blue focus:ring-warm-amber"
                    />
                    <label htmlFor="callback" className="font-body text-sm text-muted-foreground">
                      I'd like to request a callback from an agent to discuss my coverage options.
                    </label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full sm:w-auto bg-warm-amber hover:bg-warm-amber-dark text-navy font-body font-semibold text-base px-8 py-3 h-auto shadow-md"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Submit Quote Request
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Call Card */}
              <div className="bg-slate-blue rounded-lg p-6 text-center">
                <Phone className="w-8 h-8 text-warm-amber mx-auto mb-3" />
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  Prefer to Talk?
                </h3>
                <p className="font-body text-sm text-white/70 mb-4">
                  Call us directly and speak with a licensed agent.
                </p>
                <a href={PHONE_HREF}>
                  <Button className="w-full bg-warm-amber hover:bg-warm-amber-dark text-navy font-body font-semibold">
                    <Phone className="w-4 h-4 mr-2" />
                    {PHONE_NUMBER}
                  </Button>
                </a>
              </div>

              {/* What to Expect */}
              <div className="bg-white rounded-lg border border-border p-6">
                <h3 className="font-display text-base font-semibold text-charcoal mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-3">
                  {[
                    "We'll review your information within 1 business day",
                    "You'll receive personalized options from multiple carriers",
                    "No obligation — choose the coverage that fits best",
                    "We're here to answer any questions along the way",
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 font-body text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-warm-amber-dark shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Links */}
              <div className="bg-white rounded-lg border border-border p-6">
                <h3 className="font-display text-base font-semibold text-charcoal mb-4">
                  Other Coverage
                </h3>
                <div className="space-y-2">
                  {tabs
                    .filter((t) => t.id !== activeTab)
                    .map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => handleTabChange(tab.id)}
                        className="w-full flex items-center justify-between p-3 rounded-md hover:bg-cream transition-colors font-body text-sm text-charcoal"
                      >
                        <span className="flex items-center gap-2">
                          <tab.icon className="w-4 h-4 text-slate-blue" />
                          {tab.label} Insurance
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                      </button>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
          <Button
            type="submit"
            form="quote-form"
            className="flex-1 bg-warm-amber hover:bg-warm-amber-dark text-navy font-body font-semibold text-sm h-11"
            onClick={() => {
              const form = document.querySelector("form");
              if (form) form.requestSubmit();
            }}
          >
            Submit Quote
          </Button>
        </div>
      </div>
    </div>
  );
}
