import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "@/context/CartContext";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setMobileOpen] = useState(false);
  const [isHelpOpen, setHelpOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { totalItems, setDrawerOpen } = useCart();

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
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-background"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="Advanced Peptides Australia" className="h-10 md:h-12 w-auto" />
            <span className="hidden lg:block font-display font-bold text-lg text-foreground leading-tight">
              Advanced Peptides<br />
              <span className="text-primary font-medium text-sm">Australia</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/shop" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Shop
            </Link>
            <Link to="/certificate-of-analysis" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Certificate of Analysis
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setHelpOpen(true)}
              onMouseLeave={() => setHelpOpen(false)}
            >
              <button className="text-sm font-medium text-foreground hover:text-primary transition-colors flex items-center gap-1">
                Help & Support
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isHelpOpen ? "rotate-180" : ""}`} />
              </button>
              {isHelpOpen && (
                <div className="absolute top-full left-0 pt-2 animate-fade-in">
                  <div className="bg-background rounded-lg shadow-lg border border-border py-2 min-w-[200px]">
                    <Link to="/privacy-policy" className="block px-4 py-2 text-sm hover:bg-muted transition-colors">
                      Privacy Policy
                    </Link>
                    <Link to="/terms-and-conditions" className="block px-4 py-2 text-sm hover:bg-muted transition-colors">
                      Terms & Conditions
                    </Link>
                    <Link to="/contact" className="block px-4 py-2 text-sm hover:bg-muted transition-colors">
                      Contact Us
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5 text-foreground" />
            </button>

            {/* Cart */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="p-2 hover:bg-muted rounded-lg transition-colors relative"
              aria-label="Open cart"
            >
              <ShoppingCart className="h-5 w-5 text-foreground" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!isMobileOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {isSearchOpen && (
          <div className="pb-4 animate-fade-in">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full border border-border rounded-lg px-4 py-3 text-sm bg-surface-elevated focus:outline-none focus:ring-2 focus:ring-primary/30"
                autoFocus
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2">
                <Search className="h-4 w-4 text-muted-foreground" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile nav */}
      {isMobileOpen && (
        <div className="md:hidden bg-background border-t border-border animate-fade-in">
          <div className="container mx-auto px-4 py-4 space-y-1">
            <Link to="/" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium border-b border-border">Home</Link>
            <Link to="/shop" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium border-b border-border">Shop</Link>
            <Link to="/certificate-of-analysis" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium border-b border-border">Certificate of Analysis</Link>
            <div className="py-3 border-b border-border">
              <button
                onClick={() => setHelpOpen(!isHelpOpen)}
                className="flex items-center justify-between w-full text-sm font-medium"
              >
                Help & Support
                <ChevronDown className={`h-4 w-4 transition-transform ${isHelpOpen ? "rotate-180" : ""}`} />
              </button>
              {isHelpOpen && (
                <div className="mt-2 pl-4 space-y-1 animate-fade-in">
                  <Link to="/privacy-policy" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-muted-foreground">Privacy Policy</Link>
                  <Link to="/terms-and-conditions" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-muted-foreground">Terms & Conditions</Link>
                  <Link to="/contact" onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-muted-foreground">Contact Us</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
