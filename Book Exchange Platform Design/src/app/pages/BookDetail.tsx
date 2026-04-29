import { useParams, Link } from 'react-router';
import { MapPin, Star, Heart, Share2, MessageCircle, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function BookDetail() {
  const { id } = useParams();

  const book = {
    id: 1,
    title: 'The Midnight Library',
    author: 'Matt Haig',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600',
    condition: 'Like New',
    genre: 'Fiction',
    description: 'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?',
    isbn: '978-0525559474',
    pages: 304,
    language: 'English',
    exchangeType: ['Swap', 'Donate'],
    owner: {
      name: 'Sarah Mitchell',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      rating: 4.8,
      exchanges: 42,
      verified: true,
      location: '2.5 km away',
    },
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Link to="/browse" className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to browse
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div>
            <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden mb-4">
              <ImageWithFallback
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-card border border-border rounded-lg py-2 flex items-center justify-center gap-2 hover:shadow-lg transition-shadow">
                <Heart className="w-4 h-4" />
                Save
              </button>
              <button className="flex-1 bg-card border border-border rounded-lg py-2 flex items-center justify-center gap-2 hover:shadow-lg transition-shadow">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="font-serif text-3xl mb-2">{book.title}</h1>
                <p className="text-lg text-muted-foreground mb-4">by {book.author}</p>
              </div>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-lg">
                {book.condition}
              </span>
            </div>

            <div className="bg-muted/50 rounded-lg p-4 mb-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Genre</span>
                  <p>{book.genre}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Pages</span>
                  <p>{book.pages}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Language</span>
                  <p>{book.language}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">ISBN</span>
                  <p className="text-xs">{book.isbn}</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="mb-2">About this book</h3>
              <p className="text-muted-foreground leading-relaxed">{book.description}</p>
            </div>

            <div className="mb-6">
              <h3 className="mb-3">Exchange Options</h3>
              <div className="flex gap-2">
                {book.exchangeType.map((type) => (
                  <span key={type} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-lg text-sm">
                    {type}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-4 mb-6">
              <h3 className="mb-4">Owner</h3>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
                  <ImageWithFallback
                    src={book.owner.avatar}
                    alt={book.owner.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4>{book.owner.name}</h4>
                    {book.owner.verified && (
                      <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded">
                        Verified
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span>{book.owner.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{book.owner.exchanges} exchanges</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="w-3 h-3" />
                    <span>{book.owner.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/messages"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Request Exchange
            </Link>
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl mb-6">Similar Books</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-card rounded-lg border border-border p-3">
                <div className="aspect-[3/4] bg-muted rounded mb-2"></div>
                <h4 className="text-sm line-clamp-1">Similar Book {i}</h4>
                <p className="text-xs text-muted-foreground">Author Name</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
