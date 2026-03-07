import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="container mx-auto px-4 text-center">
      <h1 className="font-display font-bold text-7xl md:text-9xl text-muted-foreground/20 mb-4">404</h1>
      <h2 className="font-display font-bold text-2xl md:text-3xl mb-3">Page Not Found</h2>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          <Home className="h-4 w-4" /> Go Home
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg font-medium hover:bg-muted transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Browse Shop
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;
