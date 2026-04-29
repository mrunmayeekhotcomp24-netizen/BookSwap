import { Link } from 'react-router';
import { Search, BookOpen, Users, MapPin, ArrowRight, Star } from 'lucide-react';
import { BookCard } from '../components/BookCard';

const featuredBooks = [
  { id: 1, title: 'The Midnight Library', author: 'Matt Haig', cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', condition: 'Like New', owner: 'Sarah M.', location: '2.5 km away', rating: 4.8 },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400', condition: 'Good', owner: 'Mike P.', location: '3.1 km away', rating: 4.9 },
  { id: 3, title: 'Project Hail Mary', author: 'Andy Weir', cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', condition: 'Very Good', owner: 'Emma L.', location: '1.8 km away', rating: 4.7 },
  { id: 4, title: 'The Seven Husbands', author: 'Taylor Jenkins Reid', cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', condition: 'Like New', owner: 'David K.', location: '4.2 km away', rating: 4.6 },
];

const categories = [
  { name: 'Fiction', icon: '📚', count: 2847 },
  { name: 'Non-fiction', icon: '📖', count: 1523 },
  { name: 'Academic', icon: '🎓', count: 892 },
  { name: 'Kids', icon: '🧸', count: 1147 },
  { name: 'Mystery', icon: '🔍', count: 673 },
  { name: 'Romance', icon: '💕', count: 945 },
];

const testimonials = [
  { name: 'Jessica R.', text: 'Found amazing books in my neighborhood. Love the community here!', rating: 5 },
  { name: 'Mark T.', text: 'Exchanged over 20 books this year. Such a great way to discover new reads.', rating: 5 },
  { name: 'Priya S.', text: 'The perfect platform for book lovers. Simple, friendly, and effective.', rating: 5 },
];

export function Home() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-secondary/30 to-background py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Swap Stories, Not Just Books
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect with readers in your community. Share, exchange, and discover books locally or via delivery.
          </p>

          <div className="bg-card rounded-xl shadow-lg p-4 max-w-2xl mx-auto">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by title, author, genre, or location..."
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <Link
                to="/browse"
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
              >
                Search
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl text-center mb-12">Featured Books</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all"
            >
              View all books <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl text-center mb-12">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/browse?category=${category.name.toLowerCase()}`}
                className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-shadow border border-border"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} books</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h3 className="mb-2">List Your Books</h3>
              <p className="text-muted-foreground text-sm">
                Add books you want to exchange with photos and details
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary" />
              </div>
              <h3 className="mb-2">Discover Books</h3>
              <p className="text-muted-foreground text-sm">
                Browse books available in your area or search by title
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="mb-2">Connect</h3>
              <p className="text-muted-foreground text-sm">
                Message book owners to arrange exchanges
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="mb-2">Exchange</h3>
              <p className="text-muted-foreground text-sm">
                Meet locally or arrange delivery to complete the swap
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-3xl text-center mb-12">What Our Community Says</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card rounded-lg p-6 border border-border">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                <p>{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl mb-6">Ready to Start Exchanging?</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Join thousands of book lovers in your community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/add-book"
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              List Your First Book
            </Link>
            <Link
              to="/browse"
              className="bg-card text-foreground px-8 py-3 rounded-lg border border-border hover:shadow-lg transition-shadow"
            >
              Browse Books
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
