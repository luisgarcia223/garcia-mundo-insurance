import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-24 lg:pt-40 lg:pb-32 bg-cream">
        <div className="container text-center max-w-lg">
          <p className="font-display text-8xl font-bold text-slate-blue/10 mb-4">404</p>
          <h1 className="font-display text-3xl font-bold text-charcoal mb-4">
            Page Not Found
          </h1>
          <p className="font-body text-muted-foreground mb-8">
            Sorry, the page you are looking for does not exist or has been moved.
          </p>
          <Link href="/">
            <Button className="bg-slate-blue hover:bg-navy-light text-white font-body font-semibold px-6 py-3 h-auto">
              Back to Home
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
