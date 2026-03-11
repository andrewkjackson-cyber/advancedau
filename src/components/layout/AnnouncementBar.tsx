import { Truck, ShieldCheck, FlaskConical } from "lucide-react";

const AnnouncementBar = () => {
  return (
    <div className="bg-charcoal text-primary-foreground py-2 text-sm">
      <div className="container mx-auto flex items-center justify-center gap-6 md:gap-10 flex-wrap px-4">
        <span className="flex items-center gap-1.5">
          <Truck className="h-3.5 w-3.5" />
          Fast Australia-Wide Shipping
        </span>
        <span className="hidden sm:flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5" />
          Secure Payment
        </span>
        <span className="flex items-center gap-1.5">
          <FlaskConical className="h-3.5 w-3.5" />
          Research Use Only
        </span>
      </div>
    </div>
  );
};

export default AnnouncementBar;
