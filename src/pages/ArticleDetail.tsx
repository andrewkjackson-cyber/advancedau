import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { articles } from "@/data/articles";
import ReactMarkdown from "react-markdown";

const categoryColors: Record<string, string> = {
  Compound: "bg-primary/10 text-primary",
  Guide: "bg-emerald-500/10 text-emerald-600",
  Science: "bg-violet-500/10 text-violet-600",
};

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Article not found</h1>
        <Link to="/research" className="text-primary hover:underline">
          ← Back to Research Library
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="bg-muted border-b border-border py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link
            to="/research"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> Research Library
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-xs font-mono px-2.5 py-1 rounded-md ${categoryColors[article.category]}`}>
              {article.category}
            </span>
            <span className="text-xs text-muted-foreground">{article.date}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            {article.title}
          </h1>
        </div>
      </section>

      <article className="container mx-auto px-4 max-w-3xl py-10 md:py-14">
        <div className="prose prose-neutral max-w-none prose-headings:font-display prose-a:text-primary prose-th:text-left">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>
        <div className="mt-12 pt-6 border-t border-border text-sm text-muted-foreground italic">
          This content is provided for educational and research purposes only. It does not constitute medical advice.
        </div>
      </article>
    </div>
  );
};

export default ArticleDetail;
