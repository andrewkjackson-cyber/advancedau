import { Link } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import { articles } from "@/data/articles";

const categoryColors: Record<string, string> = {
  Compound: "bg-primary/10 text-primary",
  Guide: "bg-emerald-500/10 text-emerald-600",
  Science: "bg-violet-500/10 text-violet-600",
};

const ResearchLibrary = () => (
  <div className="min-h-screen">
    {/* Hero */}
    <section className="bg-muted border-b border-border py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 text-muted-foreground text-xs font-mono uppercase tracking-widest mb-4">
          <BookOpen className="h-4 w-4" />
          Knowledge Base
        </div>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
          Research Library
        </h1>
        <p className="text-muted-foreground max-w-xl text-lg">
          Peer-reviewed information and educational resources for researchers working with synthetic peptides.
        </p>
      </div>
    </section>

    {/* Articles Grid */}
    <section className="container mx-auto px-4 py-12 md:py-16">
      <div className="grid md:grid-cols-2 gap-6">
        {articles.map((a) => (
          <Link
            key={a.slug}
            to={`/research/${a.slug}`}
            className="group border border-border rounded-xl p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-mono px-2.5 py-1 rounded-md ${categoryColors[a.category]}`}>
                {a.category}
              </span>
              <span className="text-xs text-muted-foreground">{a.date}</span>
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
              {a.title}
            </h2>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{a.excerpt}</p>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
              Read article <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  </div>
);

export default ResearchLibrary;
