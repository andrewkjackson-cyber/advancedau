import { Truck, ShieldCheck, FlaskConical, Sparkles } from "lucide-react";

const items = [
  { icon: Truck, text: "Fast Australia-Wide Shipping" },
  { icon: ShieldCheck, text: "Secure Encrypted Payment" },
  { icon: FlaskConical, text: "Research Use Only" },
  { icon: Sparkles, text: "99%+ HPLC Verified Purity" },
];

const AnnouncementBar = () => {
  // Duplicate items for seamless loop
  const duplicated = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-charcoal text-primary-foreground py-2.5 overflow-hidden relative">
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap w-max">
        {duplicated.map((item, i) => (
          <span key={i} className="flex items-center gap-2 text-sm font-medium tracking-wide">
            <item.icon className="h-3.5 w-3.5 text-teal-light shrink-0" />
            {item.text}
            <span className="text-primary/40 mx-2">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
