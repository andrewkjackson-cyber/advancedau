import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

const PromoBanner = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-pink-500 via-rose-400 to-blue-500 py-2.5">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-6 -left-6 w-20 h-20 bg-white rounded-full blur-2xl" />
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white rounded-full blur-2xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <Link
          to="/shop"
          className="flex items-center justify-center gap-2 text-white text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          <span className="hidden sm:inline">Mother&apos;s Day Sale — </span>
          <span className="font-bold">20% OFF Sitewide</span>
          <span className="hidden sm:inline text-white/80 text-xs">Applied at checkout · Limited time only</span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
        </Link>
      </div>
    </div>
  );
};

export default PromoBanner;
