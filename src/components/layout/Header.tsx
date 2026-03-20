import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingCart, Menu, X, ChevronDown } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setMobileOpen] = useState(false);
  const [isHelpOpen, setHelpOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";
  const totalItems = useCartStore(state => state.items.reduce((sum, i) => sum + i.quantity, 0));
  const setDrawerOpen = useCartStore(state => state.setDrawerOpen);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine text color based on page and scroll state
  const getTextColor = () => {
    if (isHomePage && !isScrolled) return "text-white";
    return "text-foreground";
  };

  const getNavLinkClasses = () => {
    const baseClasses = "relative px-4 py-2 text-sm font-medium transition-colors rounded-full";
    if (isHomePage && !isScrolled) {
      return `${baseClasses} text-white/90 hover:bg-white/10`;
    }
    return `${baseClasses} text-foreground hover:bg-primary/10`;
  };

  const getButtonClasses = () => {
    const baseClasses = "p-2.5 rounded-full transition-all duration-300";
    if (isHomePage && !isScrolled) {
      return `${baseClasses} text-white hover:bg-white/10`;
    }
    return `${baseClasses} text-foreground hover:bg-primary/10`;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled || !isHomePage
          ? "bg-background/95 backdrop-blur-xl shadow-lg shadow-black/5"
          : isHomePage ? "bg-transparent" : "bg-background"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative">
              <img src={logo} alt="Advanced Peptides Australia" className="h-10 md:h-12 w-auto transition-transform group-hover:scale-105" />
              {isScrolled && (
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity" />
              )}
            </div>
            <span className={`hidden lg:block font-display font-bold text-lg leading-tight transition-colors duration-300 ${
              getTextColor()
            }`}>
              Advanced Peptides<br />
              <span className="text-primary font-medium text-sm">Australia</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {[
              { to: "/", label: "Home" },
              { to: "/shop", label: "Shop" },
              { to: "/research", label: "Research" },
              { to: "/certificate-of-analysis", label: "COA" },
            ].map((item) => (
              <Link 
                key={item.to}
                to={item.to} 
                className={getNavLinkClasses()}
              >
                {item.label}
              </Link>
            ))}
            <div className="relative" onMouseEnter={() => setHelpOpen(true)} onMouseLeave={() => setHelpOpen(false)}>
              <button className={`${getNavLinkClasses()} flex items-center gap-1`}>
                Help
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isHelpOpen ? "rotate-180" : ""}`} />
              </button>
              {isHelpOpen && (
                <div className="absolute top-full left-0 pt-2 animate-fade-in">
                  <div className="bg-background/95 backdrop-blur-xl rounded-2xl shadow-xl shadow-black/10 border border-border py-2 min-w-[200px] overflow-hidden">
                    <Link to="/privacy-policy" className="block px-4 py-2.5 text-sm hover:bg-primary/5 transition-colors">Privacy Policy</Link>
                    <Link to="/terms-and-conditions" className="block px-4 py-2.5 text-sm hover:bg-primary/5 transition-colors">Terms & Conditions</Link>
                    <Link to="/contact" className="block px-4 py-2.5 text-sm hover:bg-primary/5 transition-colors">Contact Us</Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setSearchOpen(!isSearchOpen)} 
              className={getButtonClasses()}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setDrawerOpen(true)} 
              className={`${getButtonClasses()} relative`}
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-gradient-to-r from-primary to-teal text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center shadow-lg shadow-primary/30">
                  {totalItems}
                </span>
              )}
            </button>
            <button 
              onClick={() => setMobileOpen(!isMobileOpen)} 
              className={`md:hidden ${getButtonClasses()}`}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className={`overflow-hidden transition-all duration-300 ${isSearchOpen ? "max-h-24 opacity-100 pb-4" : "max-h-0 opacity-0"}`}>
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full border border-border rounded-xl px-5 py-3.5 text-sm bg-background/95 backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-lg"
              autoFocus
            />
            <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2">
              <Search className="h-5 w-5 text-muted-foreground" />
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMobileOpen ? "max-h-96" : "max-h-0"}`}>
        <div className="bg-background/95 backdrop-blur-xl border-t border-border">
          <div className="container mx-auto px-4 py-4">
            <div className="grid grid-cols-2 gap-2">
              {[
                { to: "/", label: "Home" },
                { to: "/shop", label: "Shop" },
                { to: "/research", label: "Research" },
                { to: "/certificate-of-analysis", label: "COA" },
                { to: "/contact", label: "Contact" },
                { to: "/privacy-policy", label: "Privacy" },
                { to: "/terms-and-conditions", label: "Terms" },
              ].map((item) => (
                <Link 
                  key={item.to}
                  to={item.to} 
                  onClick={() => setMobileOpen(false)} 
                  className="flex items-center justify-center py-3 text-sm font-medium bg-surface-elevated rounded-xl hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
