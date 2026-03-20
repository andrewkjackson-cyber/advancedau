import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Truck, FlaskConical, ShieldCheck, BadgeCheck, Star, ArrowRight, FileCheck, Loader2, Zap, Microscope, Award } from "lucide-react";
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
      {/* Hero - Centered Layout */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover scale-105 animate-slow-zoom" />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/90 via-charcoal/70 to-charcoal/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-teal/10 via-transparent to-transparent" />
        </div>
        
        {/* Floating particles effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-teal-light/30 rounded-full animate-float" />
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-primary/20 rounded-full animate-float-delayed" />
          <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-teal-light/25 rounded-full animate-float-slow" />
        </div>

        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-6 animate-fade-in-up">
              <Zap className="h-4 w-4 text-teal-light" />
              <span className="text-teal-light text-sm font-medium tracking-wide">
                Research-Grade Quality
              </span>
            </div>
            
            {/* Main Heading */}
            <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6 animate-fade-in-up">
              Premium Peptides for{" "}
              <span className="holographic-text">
                Advanced Research
              </span>
            </h1>
            
            {/* Subheading */}
            <p className="text-white/70 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto animate-fade-in-up animation-delay-100">
              Lab-tested, verified purity. Trusted by researchers across Australia. 
              Every product backed by a Certificate of Analysis.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up animation-delay-200">
              <Link
                to="/shop"
                className="group inline-flex items-center gap-2 holographic text-white px-8 py-4 rounded-full font-medium hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300">
                Shop Now 
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/certificate-of-analysis"
                className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 hover:border-white/30 transition-all duration-300">
                <FileCheck className="h-4 w-4" /> View COAs
              </Link>
            </div>

            {/* Trust badges below CTA */}
            <div className="flex flex-wrap justify-center gap-6 mt-12 animate-fade-in-up animation-delay-300">
              {[
                { icon: Microscope, text: "HPLC Verified" },
                { icon: Award, text: "99%+ Purity" },
                { icon: ShieldCheck, text: "COA Included" },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-white/50">
                  <item.icon className="h-4 w-4" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Product Showcase Video */}
      <section className="pt-4 pb-8 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-xs mx-auto md:max-w-sm">
            <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-primary/10 border border-border/50">
              <video
                src="/videos/product-showcase.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Icons - Modern Cards */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {trustFeatures.map((f, i) =>
            <div 
              key={f.title} 
              className="group relative bg-surface-elevated rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 100}ms` }}
            >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-muted to-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <f.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-base mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Most Popular */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background via-surface-elevated/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-3">
              Best Sellers
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              Most Popular
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto text-lg">
              Our best-selling research peptides and serums, trusted by researchers nationwide.
            </p>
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

      {/* Products */}
      <section className="py-16 md:py-24 bg-surface-elevated relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-3">
              Full Catalog
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4">Our Products</h2>
            <p className="text-muted-foreground max-w-md mx-auto text-lg">
              Research-grade peptides and serums with verified purity.
            </p>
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
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No products yet. Products will appear here once added to the store.
              </p>
            </div>
          )}
          <div className="text-center mt-12">
            <Link 
              to="/shop" 
              className="group inline-flex items-center gap-2 bg-charcoal text-white px-8 py-4 rounded-full font-medium hover:bg-charcoal-light transition-all duration-300 hover:shadow-lg"
            >
              View All Products 
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-3">
              Our Promise
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4">Why Shop With Us</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              We're committed to providing the highest quality research compounds with full transparency.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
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
            map((item, i) =>
            <div
              key={item.title}
              className="group relative bg-surface-elevated rounded-2xl p-8 border border-border hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-teal/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-muted to-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* COA / Transparency */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="relative bg-gradient-to-br from-charcoal via-charcoal to-charcoal-light rounded-3xl p-8 md:p-16 overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal/10 rounded-full blur-3xl" />
            
            <div className="relative flex flex-col md:flex-row items-center gap-10 md:gap-16">
              <div className="flex-1 text-center md:text-left">
                <span className="inline-block text-teal-light text-sm font-medium tracking-wider uppercase mb-4">
                  Transparency First
                </span>
                <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-6">
                  Full Transparency.<br />Every Batch.
                </h2>
                <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-lg">
                  Every product we ship comes with a Certificate of Analysis confirming purity, identity, and composition. No exceptions.
                </p>
                <Link
                  to="/certificate-of-analysis"
                  className="group inline-flex items-center gap-2 bg-white text-charcoal px-8 py-4 rounded-full font-medium hover:bg-teal-light transition-colors duration-300"
                >
                  <FileCheck className="h-5 w-5" /> 
                  Browse COA Library
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="w-full md:w-72 shrink-0">
                <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-teal/20 rounded-2xl opacity-50" />
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-teal-light to-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <FileCheck className="h-10 w-10 text-white" />
                    </div>
                    <p className="text-white font-display font-bold text-4xl mb-1">100%</p>
                    <p className="text-white/60">COA Verified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-surface-elevated relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-3">
              Testimonials
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4">Trusted by Researchers</h2>
            <p className="text-muted-foreground text-lg">What our customers say about us.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) =>
            <div 
              key={t.name} 
              className="group bg-background rounded-2xl p-8 border border-border hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) =>
                <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                )}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-teal rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-display font-semibold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-surface-elevated relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <span className="inline-block text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Get Started Today
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-6 max-w-3xl mx-auto">
            Ready to Start Your Research?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
            Browse our full range of research-grade peptides. Lab-tested, COA-backed, and shipped fast across Australia.
          </p>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-primary to-teal text-white px-10 py-5 rounded-full font-medium text-lg hover:shadow-xl hover:shadow-primary/25 hover:scale-105 transition-all duration-300"
          >
            Shop All Products 
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>);

};

export default Home;