import { Sparkles } from "lucide-react";

const PromoBanner = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-primary via-primary-glow to-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-center gap-2 md:gap-3 text-center">
          <Sparkles className="h-4 w-4 md:h-5 md:w-5 shrink-0 animate-pulse" />
          <p className="font-display font-bold text-sm md:text-base tracking-wide uppercase">
            20% Off Sitewide
            <span className="hidden sm:inline font-normal normal-case tracking-normal opacity-90"> — Applied Automatically at Checkout</span>
          </p>
          <Sparkles className="h-4 w-4 md:h-5 md:w-5 shrink-0 animate-pulse" />
        </div>
        <p className="sm:hidden text-center text-xs opacity-90 mt-0.5 normal-case">Applied automatically at checkout</p>
      </div>
    </div>
  );
};

export default PromoBanner;
