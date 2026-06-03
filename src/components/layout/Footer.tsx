import { Link } from "react-router-dom";
import { FlaskConical, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-primary-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">
              Advanced Peptides Australia
            </h3>
            <p className="text-sm text-primary-foreground/70 leading-relaxed mb-4">
              Australia's trusted source for research-grade peptides. Lab-tested, verified purity, and backed by Certificates of Analysis.
            </p>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/60">
              <FlaskConical className="h-4 w-4" />
              Research Use Only
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/80">Quick Links</h4>
            <ul className="space-y-2.5">
              <li><Link to="/" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Home</Link></li>
              <li><Link to="/shop" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Shop All</Link></li>
              <li><Link to="/certificate-of-analysis" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Certificates of Analysis</Link></li>
              
              <li><Link to="/cart" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Cart</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/80">Support</h4>
            <ul className="space-y-2.5">
              <li><Link to="/contact" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/returns-policy" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Returns & Refund Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/80">Contact</h4>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4 shrink-0" />
                advancedpeptidesau@gmail.com
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4 shrink-0" />
                Australia
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-primary-foreground/50">
              © {new Date().getFullYear()} Advanced Peptides Australia. All rights reserved.
            </p>
            <p className="text-xs text-primary-foreground/50 text-center md:text-right max-w-xl">
              Disclaimer: All products are sold strictly for research, laboratory, and analytical purposes only. Not for human consumption. Not intended to diagnose, treat, cure, or prevent any disease.
            </p>
          </div>
          <p className="text-xs text-primary-foreground/40 text-center mt-6">
            Site by{" "}
            <a
              href="https://aedo.studio/"
              target="_blank"
              rel="nofollow noopener"
              className="hover:text-primary-foreground/80 transition-colors underline-offset-2 hover:underline"
            >
              Aedo Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
