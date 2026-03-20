import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Truck, FlaskConical, ShieldCheck, BadgeCheck, Star, ArrowRight, FileCheck, Loader2, ShoppingCart } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { useShopifyProducts } from "@/hooks/useShopifyProducts";
import ShopifyProductCard from "@/components/ShopifyProductCard";

const trustFeatures = [
{ icon: Truck, title: "Fast AU Shipping", desc: "Express delivery Australia-wide" },
{ icon: FlaskConical, title: "Lab-Tested Purity", desc: "HPLC verified, COA backed" },
{ icon: BadgeCheck, title: "Australian Owned", desc: "Local team, local support" },
{ icon: ShieldCheck, title: "Secure Payment", desc: "Encrypted, safe checkout" }];


const testimonials = [
{
  name: "Dr. R. Mitchell",
  role: "Research Scientist",
  text: "Consistently high purity across all batches. The COAs are thorough and the shipping is always prompt."
},
{
  name: "Lab Solutions Pty Ltd",
  role: "Research Laboratory",
  text: "Reliable supplier with excellent quality control. We've been ordering regularly for over a year."
},
{
  name: "A. Chen",
  role: "PhD Candidate",
  text: "Best peptide supplier in Australia. Fast shipping, great communication, and verified products."
}];


const Home = () => {
  const { data: products = [], isLoading } = useShopifyProducts(50);

  // Most Popular: Reta, GHK-Cu, GHK Serum, Melanotan II
  const popularHandles = ['retatrutide-10mg', 'ghk-cu-50mg', 'ghk-cu-serum-30ml', 'melanotan-ii-10mg'];
  const popularProducts = useMemo(() => {
    return popularHandles
      .map(h => products.find(p => p.node.handle === h))
      .filter(Boolean) as typeof products;
  }, [products]);

  // Remaining products for "Our Products" section (excluding popular ones)
  const remainingProducts = useMemo(() => {
    return products.filter(p => !popularHandles.includes(p.node.handle)).slice(0, 6);
  }, [products]);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 via-40% to-transparent" />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-xl">
            <span className="inline-block text-teal-light text-sm font-medium tracking-wider uppercase mb-4">
              Research-Grade Quality
            </span>
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6">
              Premium Peptides for <span className="text-teal-light">Advanced Research</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
              Lab-tested, verified purity. Trusted by researchers across Australia. Every product backed by a
              Certificate of Analysis.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-medium hover:opacity-90 transition-opacity">
                
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/certificate-of-analysis"
                className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground px-8 py-3.5 rounded-lg font-medium hover:bg-primary-foreground/10 transition-colors">
                
                <FileCheck className="h-4 w-4" /> View COAs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Icons */}
      <section className="py-12 bg-surface-elevated border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {trustFeatures.map((f) =>
            <div key={f.title} className="flex flex-col items-center text-center gap-3">
                <div className="w-12 h-12 bg-teal-muted rounded-xl flex items-center justify-center">
                  <f.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm">{f.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{f.desc}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Most Popular */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-3">Most Popular</h2>
            <p className="text-muted-foreground max-w-md mx-auto">Our best-selling research peptides and serums.</p>
          </div>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : popularProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {popularProducts.map((p) => (
                <ShopifyProductCard key={p.node.id} product={p} />
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Video Background Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
            src="/videos/product-showcase.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">
            Premium Quality Peptides
          </h2>
          <p className="text-white/70 max-w-md mx-auto mb-8">
            Lab-tested, verified purity. Trusted by researchers across Australia.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Shop All Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 md:py-20 bg-surface-elevated">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-3">Our Products</h2>
            <p className="text-muted-foreground max-w-md mx-auto">Research-grade peptides and serums.</p>
          </div>
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : remainingProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6">
              {remainingProducts.map((p) => (
                <ShopifyProductCard key={p.node.id} product={p} />
              ))}
              {/* Static Product: KLOW */}
              <div className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
                <Link to="/shop" className="relative block aspect-square overflow-hidden bg-surface-elevated">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-muted to-primary/10">
                    <span className="font-display font-bold text-2xl text-primary">KLOW</span>
                  </div>
                </Link>
                <div className="p-4">
                  <Link to="/shop">
                    <h3 className="font-display font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                      KLOW
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-display font-bold text-lg">$ 189.99</span>
                    <button
                      onClick={() => window.location.href = '/shop'}
                      className="p-2.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                      aria-label="Add KLOW to cart"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              {/* Static Product: CJC + Ipamorelin */}
              <div className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300">
                <Link to="/shop" className="relative block aspect-square overflow-hidden bg-surface-elevated">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-teal-muted to-primary/10">
                    <span className="font-display font-bold text-xl text-primary text-center px-2">CJC +<br/>Ipamorelin</span>
                  </div>
                </Link>
                <div className="p-4">
                  <Link to="/shop">
                    <h3 className="font-display font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                      CJC + Ipamorelin
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-display font-bold text-lg">$ 89.99</span>
                    <button
                      onClick={() => window.location.href = '/shop'}
                      className="p-2.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                      aria-label="Add CJC + Ipamorelin to cart"
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No products yet. Products will appear here once added to the store.
              </p>
            </div>
          )}
          <div className="text-center mt-10">
            <Link to="/shop" className="inline-flex items-center gap-2 text-primary font-medium hover:underline">
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="py-16 md:py-20 bg-surface-elevated">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-3">Why Shop With Us</h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              We're committed to providing the highest quality research compounds with full transparency.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
            {
              title: "Verified Purity",
              desc: "Every batch undergoes rigorous HPLC testing. Results published in our COA library for full transparency.",
              icon: FlaskConical
            },
            {
              title: "Australian Owned & Operated",
              desc: "Local team, local support, and fast Australia-wide shipping with proper cold-chain packaging.",
              icon: BadgeCheck
            },
            {
              title: "Research-First Approach",
              desc: "We supply exclusively for scientific research. All products meet strict quality and documentation standards.",
              icon: FileCheck
            }].
            map((item) =>
            <div
              key={item.title}
              className="bg-background rounded-xl p-8 border border-border hover:shadow-md transition-shadow">
              
                <div className="w-12 h-12 bg-teal-muted rounded-xl flex items-center justify-center mb-5">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* COA / Transparency */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="bg-charcoal rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h2 className="font-display font-bold text-3xl text-primary-foreground mb-4">
                Full Transparency. Every Batch.
              </h2>
              <p className="text-primary-foreground/70 leading-relaxed mb-6">
                Every product we ship comes with a Certificate of Analysis confirming purity, identity, and composition.
              </p>
              <Link
                to="/certificate-of-analysis"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity">
                
                <FileCheck className="h-4 w-4" /> Browse COA Library
              </Link>
            </div>
            <div className="w-full md:w-64 shrink-0">
              <div className="bg-charcoal-light rounded-xl p-6 text-center border border-primary-foreground/10">
                <FileCheck className="h-16 w-16 text-teal-light mx-auto mb-3" />
                <p className="text-primary-foreground font-display font-bold text-2xl">100%</p>
                <p className="text-primary-foreground/60 text-sm">COA Verified</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-surface-elevated">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-3">Trusted by Researchers</h2>
            <p className="text-muted-foreground">What our customers say about us.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) =>
            <div key={t.name} className="bg-background rounded-xl p-6 border border-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) =>
                <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                )}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <p className="font-display font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Ready to Start Your Research?</h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            Browse our full range of research-grade peptides. Lab-tested, COA-backed, and shipped fast across Australia.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-4 rounded-lg font-medium text-lg hover:opacity-90 transition-opacity">
            
            Shop All Products <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>);

};

export default Home;