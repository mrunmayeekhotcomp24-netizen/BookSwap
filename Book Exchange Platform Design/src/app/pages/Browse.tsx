import { useState } from 'react';
import { Search, SlidersHorizontal, MapPin } from 'lucide-react';
import { BookCard } from '../components/BookCard';

const allBooks = [
  { id: 1, title: 'The Midnight Library', author: 'Matt Haig', cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', condition: 'Like New', owner: 'Sarah M.', location: '2.5 km away', rating: 4.8, genre: 'Fiction' },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400', condition: 'Good', owner: 'Mike P.', location: '3.1 km away', rating: 4.9, genre: 'Non-fiction' },
  { id: 3, title: 'Project Hail Mary', author: 'Andy Weir', cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', condition: 'Very Good', owner: 'Emma L.', location: '1.8 km away', rating: 4.7, genre: 'Fiction' },
  { id: 4, title: 'The Seven Husbands', author: 'Taylor Jenkins Reid', cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', condition: 'Like New', owner: 'David K.', location: '4.2 km away', rating: 4.6, genre: 'Fiction' },
  { id: 5, title: 'Educated', author: 'Tara Westover', cover: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400', condition: 'Good', owner: 'Rachel B.', location: '1.2 km away', rating: 4.9, genre: 'Non-fiction' },
  { id: 6, title: 'Where the Crawdads Sing', author: 'Delia Owens', cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', condition: 'Very Good', owner: 'Tom H.', location: '5.0 km away', rating: 4.5, genre: 'Fiction' },
  { id: 7, title: 'The Silent Patient', author: 'Alex Michaelides', cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', condition: 'Like New', owner: 'Lisa K.', location: '2.8 km away', rating: 4.7, genre: 'Mystery' },
  { id: 8, title: 'Becoming', author: 'Michelle Obama', cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', condition: 'Good', owner: 'Chris P.', location: '3.5 km away', rating: 4.8, genre: 'Non-fiction' },
];

export function Browse() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [selectedCondition, setSelectedCondition] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  const genres = ['All', 'Fiction', 'Non-fiction', 'Mystery', 'Romance', 'Academic', 'Kids'];
  const conditions = ['All', 'Like New', 'Very Good', 'Good', 'Acceptable'];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-serif text-3xl mb-6">Browse Books</h1>

          <div className="bg-card rounded-lg p-4 border border-border mb-4">
            <div className="flex gap-2 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by title, author, or genre..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="bg-primary text-primary-foreground px-4 py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <SlidersHorizontal className="w-5 h-5" />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>

            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
                <div>
                  <label className="block text-sm mb-2">Genre</label>
                  <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {genres.map((genre) => (
                      <option key={genre} value={genre.toLowerCase()}>
                        {genre}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-2">Condition</label>
                  <select
                    value={selectedCondition}
                    onChange={(e) => setSelectedCondition(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {conditions.map((condition) => (
                      <option key={condition} value={condition.toLowerCase()}>
                        {condition}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="newest">Newest First</option>
                    <option value="popular">Most Popular</option>
                    <option value="nearby">Nearest First</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>Showing books within 10 km of your location</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {allBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Showing 8 of 247 books</p>
          <button className="bg-card text-foreground px-6 py-2 rounded-lg border border-border hover:shadow-lg transition-shadow">
            Load More
          </button>
        </div>
      </div>
    </div>
  );
}
