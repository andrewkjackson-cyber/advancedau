import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Truck, FlaskConical, ShieldCheck, BadgeCheck, Star, ArrowRight, FileCheck, Loader2, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useShopifyProducts } from "@/hooks/useShopifyProducts";
import ShopifyProductCard from "@/components/ShopifyProductCard";
import HeroParticles from "@/components/home/HeroParticles";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const trustFeatures = [
  { icon: Truck, title: "Fast AU Shipping", desc: "Express delivery Australia-wide" },
  { icon: FlaskConical, title: "Lab-Tested Purity", desc: "HPLC verified, COA backed" },
  { icon: BadgeCheck, title: "Australian Owned", desc: "Local team, local support" },
  { icon: ShieldCheck, title: "Secure Payment", desc: "Encrypted, safe checkout" },
];

const testimonials = [
  {
    name: "Dr. R. Mitchell",
    role: "Research Scientist",
    text: "Consistently high purity across all batches. The COAs are thorough and the shipping is always prompt.",
  },
  {
    name: "Lab Solutions Pty Ltd",
    role: "Research Laboratory",
    text: "Reliable supplier with excellent quality control. We've been ordering regularly for over a year.",
  },
  {
    name: "A. Chen",
    role: "PhD Candidate",
    text: "Best peptide supplier in Australia. Fast shipping, great communication, and verified products.",
  },
];

const Home = () => {
  const { data: products = [], isLoading } = useShopifyProducts(50);
  useScrollReveal();

  const popularHandles = ['retatrutide-10mg', 'ghk-cu-50mg', 'ghk-cu-serum-30ml', 'melanotan-ii-10mg'];
  const popularProducts = useMemo(() => {
    return popularHandles
      .map(h => products.find(p => p.node.handle === h))
      .filter(Boolean) as typeof products;
  }, [products]);

  const remainingProducts = useMemo(() => {
    return products.filter(p => !popularHandles.includes(p.node.handle)).slice(0, 6);
  }, [products]);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal/90 via-50% to-charcoal/60" />
        </div>
        <HeroParticles />
        <div className="container mx-auto px-4 relative z-10 py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 glass-dark rounded-full px-4 py-1.5 mb-6">
              <Zap className="h-3.5 w-3.5 text-teal-light" />
              <span className="text-teal-light text-sm font-medium tracking-wider uppercase">
                Research-Grade Quality
              </span>
            </div>
            <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-primary-foreground leading-[1.1] mb-6">
              Premium Peptides for{" "}
              <span className="gradient-text">Advanced Research</span>
            </h1>
            <p className="text-primary-foreground/70 text-lg md:text-xl mb-10 leading-relaxed max-w-xl">
              Lab-tested, verified purity. Trusted by researchers across Australia.
              Every product backed by a Certificate of Analysis.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-300 glow-primary"
              >
                Shop Now <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/certificate-of-analysis"
                className="inline-flex items-center gap-2 glass-dark text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-foreground/10 transition-all duration-300"
              >
                <FileCheck className="h-5 w-5" /> View COAs
              </Link>
            </div>
          </div>
        </div>
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Trust Icons */}
      <section className="py-12 -mt-12 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustFeatures.map((f) => (
              <div
                key={f.title}
                className="glass rounded-xl p-5 flex flex-col items-center text-center gap-3 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm">{f.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Most Popular */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 reveal">
            <span className="inline-block text-primary text-sm font-semibold tracking-wider uppercase mb-3">Bestsellers</span>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-3">Most Popular</h2>
            <p className="text-muted-foreground max-w-md mx-auto text-lg">Our best-selling research peptides and serums.</p>
          </div>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : popularProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 reveal">
              {popularProducts.map((p) => (
                <ShopifyProductCard key={p.node.id} product={p} />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Products */}
      <section className="py-20 md:py-24 bg-surface-elevated relative overflow-hidden">
        {/* Decorative gradient blob */}
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 blur-3xl pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 reveal">
            <span className="inline-block text-accent text-sm font-semibold tracking-wider uppercase mb-3">Browse</span>
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-3">Our Products</h2>
            <p className="text-muted-foreground max-w-md mx-auto text-lg">Research-grade peptides and serums.</p>
          </div>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : remainingProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 reveal">
              {remainingProducts.map((p) => (
                <ShopifyProductCard key={p.node.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No products yet. Products will appear here once added to the store.</p>
            </div>
          )}
          <div className="text-center mt-12 reveal">
            <Link to="/shop" className="group inline-flex items-center gap-2 text-primary font-semibold text-lg hover:underline">
              View All Products <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="py-20 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 reveal">
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-3">Why Shop With Us</h2>
            <p className="text-muted-foreground max-w-lg mx-auto text-lg">
              We're committed to providing the highest quality research compounds with full transparency.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 reveal">
            {[
              {
                title: "Verified Purity",
                desc: "Every batch undergoes rigorous HPLC testing. Results published in our COA library for full transparency.",
                icon: FlaskConical,
                gradient: "from-primary/10 to-primary/5",
              },
              {
                title: "Australian Owned & Operated",
                desc: "Local team, local support, and fast Australia-wide shipping with proper cold-chain packaging.",
                icon: BadgeCheck,
                gradient: "from-accent/10 to-accent/5",
              },
              {
                title: "Research-First Approach",
                desc: "We supply exclusively for scientific research. All products meet strict quality and documentation standards.",
                icon: FileCheck,
                gradient: "from-primary/10 to-accent/5",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass rounded-2xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COA / Transparency */}
      <section className="py-20 md:py-24 reveal">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-charcoal to-charcoal-light rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center gap-10 relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/2 w-48 h-48 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
            <div className="flex-1 relative z-10">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-primary-foreground mb-5">
                Full Transparency.{" "}
                <span className="gradient-text">Every Batch.</span>
              </h2>
              <p className="text-primary-foreground/60 leading-relaxed mb-8 text-lg">
                Every product we ship comes with a Certificate of Analysis confirming purity, identity, and composition.
              </p>
              <Link
                to="/certificate-of-analysis"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all duration-300 glow-primary"
              >
                <FileCheck className="h-5 w-5" /> Browse COA Library
              </Link>
            </div>
            <div className="w-full md:w-72 shrink-0 relative z-10">
              <div className="glass-dark rounded-2xl p-8 text-center">
                <FileCheck className="h-20 w-20 text-teal-light mx-auto mb-4" />
                <p className="text-primary-foreground font-display font-bold text-4xl">100%</p>
                <p className="text-primary-foreground/50 text-sm mt-1">COA Verified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-24 bg-surface-elevated reveal">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl md:text-5xl mb-3">Trusted by Researchers</h2>
            <p className="text-muted-foreground text-lg">What our customers say about us.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="glass rounded-2xl p-7 hover:shadow-lg transition-all duration-300">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-5">"{t.text}"</p>
                <div>
                  <p className="font-display font-semibold">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-24 relative overflow-hidden reveal">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-5">Ready to Start Your Research?</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-10 text-lg">
            Browse our full range of research-grade peptides. Lab-tested, COA-backed, and shipped fast across Australia.
          </p>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-12 py-5 rounded-xl font-semibold text-xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300 glow-primary"
          >
            Shop All Products <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;
