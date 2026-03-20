import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { articles } from "@/data/articles";

const categoryColors: Record<string, string> = {
  Compound: "bg-primary/10 text-primary",
  Guide: "bg-emerald-500/10 text-emerald-600",
  Science: "bg-violet-500/10 text-violet-600",
};

/** Very lightweight markdown-ish renderer for our article content */
const renderContent = (md: string) => {
  const lines = md.split("\n");
  const elements: React.ReactNode[] = [];
  let tableRows: string[][] = [];
  let inTable = false;

  const flushTable = () => {
    if (tableRows.length === 0) return;
    const headers = tableRows[0];
    const body = tableRows.slice(1);
    elements.push(
      <div key={`t-${elements.length}`} className="overflow-x-auto my-6">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              {headers.map((h, i) => (
                <th key={i} className="text-left py-2 px-3 border-b border-border font-semibold text-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci} className="py-2 px-3 border-b border-border text-muted-foreground">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableRows = [];
    inTable = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Table separator row (skip)
    if (/^\|[-|\s]+\|$/.test(line.trim())) {
      continue;
    }

    // Table row
    if (line.trim().startsWith("|") && line.trim().endsWith("|")) {
      inTable = true;
      const cells = line.split("|").filter(Boolean).map((c) => c.trim());
      tableRows.push(cells);
      continue;
    }

    if (inTable) flushTable();

    if (line.startsWith("## ")) {
      elements.push(<h2 key={i} className="font-display text-xl font-semibold mt-8 mb-3 text-foreground">{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={i} className="font-display text-lg font-semibold mt-6 mb-2 text-foreground">{line.slice(4)}</h3>);
    } else if (line.startsWith("- **")) {
      const match = line.match(/^- \*\*(.+?)\*\*\s*[–—-]\s*(.+)$/);
      if (match) {
        elements.push(
          <li key={i} className="ml-5 list-disc text-muted-foreground mb-1">
            <strong className="text-foreground">{match[1]}</strong> – {match[2]}
          </li>
        );
      } else {
        const boldMatch = line.match(/^- \*\*(.+?)\*\*(.*)$/);
        elements.push(
          <li key={i} className="ml-5 list-disc text-muted-foreground mb-1">
            <strong className="text-foreground">{boldMatch?.[1]}</strong>{boldMatch?.[2]}
          </li>
        );
      }
    } else if (line.startsWith("- ")) {
      elements.push(<li key={i} className="ml-5 list-disc text-muted-foreground mb-1">{line.slice(2)}</li>);
    } else if (/^\d+\.\s/.test(line)) {
      const text = line.replace(/^\d+\.\s/, "");
      elements.push(<li key={i} className="ml-5 list-decimal text-muted-foreground mb-1">{text}</li>);
    } else if (line.trim() === "") {
      continue;
    } else {
      // Inline bold
      const parts = line.split(/\*\*(.+?)\*\*/g);
      elements.push(
        <p key={i} className="text-muted-foreground mb-3 leading-relaxed">
          {parts.map((part, pi) => (pi % 2 === 1 ? <strong key={pi} className="text-foreground">{part}</strong> : part))}
        </p>
      );
    }
  }
  if (inTable) flushTable();
  return elements;
};

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Article not found</h1>
        <Link to="/research" className="text-primary hover:underline">← Back to Research Library</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="bg-muted border-b border-border py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link to="/research" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6">
            <ArrowLeft className="h-4 w-4" /> Research Library
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-xs font-mono px-2.5 py-1 rounded-md ${categoryColors[article.category]}`}>
              {article.category}
            </span>
            <span className="text-xs text-muted-foreground">{article.date}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">{article.title}</h1>
        </div>
      </section>

      <article className="container mx-auto px-4 max-w-3xl py-10 md:py-14">
        {renderContent(article.content)}
        <div className="mt-12 pt-6 border-t border-border text-sm text-muted-foreground italic">
          This content is provided for educational and research purposes only. It does not constitute medical advice.
        </div>
      </article>
    </div>
  );
};

export default ArticleDetail;
