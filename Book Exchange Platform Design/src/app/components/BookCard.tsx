import { Link } from 'react-router';
import { MapPin, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Book {
  id: number;
  title: string;
  author: string;
  cover: string;
  condition: string;
  owner: string;
  location: string;
  rating?: number;
  genre?: string;
}

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  return (
    <Link
      to={`/book/${book.id}`}
      className="bg-card rounded-lg overflow-hidden border border-border hover:shadow-xl transition-shadow group"
    >
      <div className="aspect-[3/4] overflow-hidden bg-muted">
        <ImageWithFallback
          src={book.cover}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 mb-1">{book.title}</h3>
        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
            {book.condition}
          </span>
          {book.genre && (
            <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
              {book.genre}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{book.owner}</span>
          {book.rating && (
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-accent text-accent" />
              <span className="text-xs">{book.rating}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
          <MapPin className="w-3 h-3" />
          <span>{book.location}</span>
        </div>
      </div>
    </Link>
  );
}
