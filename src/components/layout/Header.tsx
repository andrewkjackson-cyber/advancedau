import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart, Menu, X, ChevronDown } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setMobileOpen] = useState(false);
  const [isHelpOpen, setHelpOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const totalItems = useCartStore(state => state.items.reduce((sum, i) => sum + i.quantity, 0));
  const setDrawerOpen = useCartStore(state => state.setDrawerOpen);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl shadow-lg shadow-black/5"
          : "bg-transparent"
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
              isScrolled ? "text-foreground" : "text-white"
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
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full hover:bg-white/10 ${
                  isScrolled ? "text-foreground hover:bg-primary/10" : "text-white/90"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="relative" onMouseEnter={() => setHelpOpen(true)} onMouseLeave={() => setHelpOpen(false)}>
              <button className={`px-4 py-2 text-sm font-medium transition-colors rounded-full hover:bg-white/10 flex items-center gap-1 ${
                isScrolled ? "text-foreground hover:bg-primary/10" : "text-white/90"
              }`}>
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
              className={`p-2.5 rounded-full transition-all duration-300 ${
                isScrolled 
                  ? "hover:bg-primary/10 text-foreground" 
                  : "hover:bg-white/10 text-white"
              }`}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setDrawerOpen(true)} 
              className={`p-2.5 rounded-full transition-all duration-300 relative ${
                isScrolled 
                  ? "hover:bg-primary/10 text-foreground" 
                  : "hover:bg-white/10 text-white"
              }`}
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
              className={`md:hidden p-2.5 rounded-full transition-all duration-300 ${
                isScrolled 
                  ? "hover:bg-primary/10 text-foreground" 
                  : "hover:bg-white/10 text-white"
              }`}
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
