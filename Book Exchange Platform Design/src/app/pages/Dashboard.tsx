import { useState } from 'react';
import { Link } from 'react-router';
import { User, BookOpen, MessageCircle, Heart, MapPin, Edit, Trash2, Eye } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('listed');

  const user = {
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    location: 'San Francisco, CA',
    joined: 'March 2024',
    rating: 4.9,
    exchanges: 28,
  };

  const listedBooks = [
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300', condition: 'Good', views: 24, requests: 3 },
    { id: 2, title: '1984', author: 'George Orwell', cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300', condition: 'Very Good', views: 18, requests: 2 },
    { id: 3, title: 'Pride and Prejudice', author: 'Jane Austen', cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300', condition: 'Like New', views: 31, requests: 5 },
  ];

  const requests = [
    { id: 1, user: 'Emma Wilson', book: 'The Great Gatsby', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', status: 'pending', date: '2 days ago' },
    { id: 2, user: 'Michael Chen', book: 'Pride and Prejudice', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100', status: 'pending', date: '3 days ago' },
    { id: 3, user: 'Sarah Davis', book: '1984', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', status: 'accepted', date: '5 days ago' },
  ];

  const wishlist = [
    { id: 4, title: 'The Alchemist', author: 'Paulo Coelho', cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300', owner: 'John D.', location: '3.2 km away' },
    { id: 5, title: 'Educated', author: 'Tara Westover', cover: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=300', owner: 'Lisa M.', location: '1.8 km away' },
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-6">
              <div className="text-center mb-6">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-muted mx-auto mb-4">
                  <ImageWithFallback
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="mb-1">{user.name}</h2>
                <p className="text-sm text-muted-foreground mb-2">{user.email}</p>
                <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{user.location}</span>
                </div>
              </div>

              <div className="border-t border-border pt-6 space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rating</span>
                  <span className="flex items-center gap-1">
                    ⭐ {user.rating}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Exchanges</span>
                  <span>{user.exchanges}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Member since</span>
                  <span>{user.joined}</span>
                </div>
              </div>

              <button className="w-full mt-6 bg-card border border-border rounded-lg py-2 hover:shadow-lg transition-shadow flex items-center justify-center gap-2">
                <Edit className="w-4 h-4" />
                Edit Profile
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="flex gap-4 mb-6 border-b border-border">
              <button
                onClick={() => setActiveTab('listed')}
                className={`pb-3 px-2 transition-colors ${
                  activeTab === 'listed'
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span>My Books ({listedBooks.length})</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('requests')}
                className={`pb-3 px-2 transition-colors ${
                  activeTab === 'requests'
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>Requests ({requests.length})</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('wishlist')}
                className={`pb-3 px-2 transition-colors ${
                  activeTab === 'wishlist'
                    ? 'border-b-2 border-primary text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  <span>Wishlist ({wishlist.length})</span>
                </div>
              </button>
            </div>

            {activeTab === 'listed' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h2>My Listed Books</h2>
                  <Link
                    to="/add-book"
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Add New Book
                  </Link>
                </div>
                {listedBooks.map((book) => (
                  <div key={book.id} className="bg-card rounded-lg border border-border p-4 flex gap-4">
                    <div className="w-20 h-28 bg-muted rounded overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1">{book.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        {book.condition}
                      </span>
                      <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {book.views} views
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageCircle className="w-3 h-3" />
                          {book.requests} requests
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button className="p-2 hover:bg-muted rounded transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-muted rounded transition-colors text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'requests' && (
              <div className="space-y-4">
                <h2 className="mb-4">Exchange Requests</h2>
                {requests.map((request) => (
                  <div key={request.id} className="bg-card rounded-lg border border-border p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
                      <ImageWithFallback
                        src={request.avatar}
                        alt={request.user}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1">{request.user}</h4>
                      <p className="text-sm text-muted-foreground">
                        Wants to exchange "{request.book}"
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{request.date}</p>
                    </div>
                    <div className="flex gap-2">
                      {request.status === 'pending' ? (
                        <>
                          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                            Accept
                          </button>
                          <button className="bg-card border border-border px-4 py-2 rounded-lg hover:shadow-lg transition-shadow">
                            Decline
                          </button>
                        </>
                      ) : (
                        <span className="bg-primary/10 text-primary px-4 py-2 rounded-lg">
                          Accepted
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 className="mb-4">My Wishlist</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlist.map((book) => (
                    <Link
                      key={book.id}
                      to={`/book/${book.id}`}
                      className="bg-card rounded-lg border border-border p-4 flex gap-4 hover:shadow-lg transition-shadow"
                    >
                      <div className="w-16 h-24 bg-muted rounded overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={book.cover}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1">{book.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                        <p className="text-xs text-muted-foreground">by {book.owner}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <MapPin className="w-3 h-3" />
                          <span>{book.location}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
