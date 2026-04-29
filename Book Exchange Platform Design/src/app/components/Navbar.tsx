import { Link, useLocation } from 'react-router';
import { BookOpen, Search, User, MessageCircle, Plus } from 'lucide-react';

export function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-primary" />
            <span className="font-serif text-xl text-foreground">BookSwap</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`transition-colors ${isActive('/') ? 'text-primary' : 'text-foreground hover:text-primary'}`}
            >
              Home
            </Link>
            <Link
              to="/browse"
              className={`transition-colors ${isActive('/browse') ? 'text-primary' : 'text-foreground hover:text-primary'}`}
            >
              Browse Books
            </Link>
            <Link
              to="/add-book"
              className={`transition-colors ${isActive('/add-book') ? 'text-primary' : 'text-foreground hover:text-primary'}`}
            >
              List a Book
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/browse" className="text-foreground hover:text-primary transition-colors">
              <Search className="w-5 h-5" />
            </Link>
            <Link to="/messages" className="text-foreground hover:text-primary transition-colors relative">
              <MessageCircle className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span>
            </Link>
            <Link to="/dashboard" className="text-foreground hover:text-primary transition-colors">
              <User className="w-5 h-5" />
            </Link>
            <Link
              to="/add-book"
              className="md:hidden bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
