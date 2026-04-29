import { Link } from 'react-router';
import { Home, Search } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="font-serif text-6xl mb-4 text-primary">404</h1>
          <h2 className="text-2xl mb-2">Page Not Found</h2>
          <p className="text-muted-foreground">
            Sorry, we couldn't find the page you're looking for. The book you're searching for might have been exchanged already.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>
          <Link
            to="/browse"
            className="bg-card text-foreground px-6 py-3 rounded-lg border border-border hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
          >
            <Search className="w-5 h-5" />
            Browse Books
          </Link>
        </div>
      </div>
    </div>
  );
}
