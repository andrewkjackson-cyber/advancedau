import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

const AnnouncementBar = () => {
  return (
    <Link
      to="/shop"
      className="block relative overflow-hidden bg-gradient-to-r from-primary via-primary to-accent text-primary-foreground hover:opacity-95 transition-opacity"
    >
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-center gap-2 md:gap-4 text-center flex-wrap">
          <Sparkles className="h-5 w-5 md:h-6 md:w-6 shrink-0" />
          <span className="font-display font-extrabold tracking-tight text-base md:text-2xl uppercase">
            EOFY Sale — 25% OFF Sitewide
          </span>
          <span className="hidden sm:inline text-xs md:text-sm font-medium opacity-90">
            Auto-applied at checkout · Limited time
          </span>
          <ArrowRight className="h-4 w-4 md:h-5 md:w-5 shrink-0" />
        </div>
      </div>
    </Link>
  );
};

export default AnnouncementBar;
