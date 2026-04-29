import { useState } from 'react';
import { Send, Search } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface Conversation {
  id: number;
  user: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  book: string;
}

const conversations: Conversation[] = [
  {
    id: 1,
    user: 'Emma Wilson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
    lastMessage: 'Hi! Is the book still available?',
    timestamp: '2m ago',
    unread: 2,
    book: 'The Great Gatsby',
  },
  {
    id: 2,
    user: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
    lastMessage: 'Great! When can we meet?',
    timestamp: '1h ago',
    unread: 1,
    book: 'Pride and Prejudice',
  },
  {
    id: 3,
    user: 'Sarah Davis',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
    lastMessage: 'Thank you so much!',
    timestamp: '2h ago',
    unread: 0,
    book: '1984',
  },
  {
    id: 4,
    user: 'David Martinez',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
    lastMessage: "I'd love to swap for this book",
    timestamp: '1d ago',
    unread: 0,
    book: 'The Midnight Library',
  },
];

const messages = [
  {
    id: 1,
    sender: 'Emma Wilson',
    content: 'Hi! Is the book still available?',
    timestamp: '10:23 AM',
    isOwn: false,
  },
  {
    id: 2,
    sender: 'You',
    content: 'Yes, it is! Are you interested in swapping or buying?',
    timestamp: '10:25 AM',
    isOwn: true,
  },
  {
    id: 3,
    sender: 'Emma Wilson',
    content: "I'd like to swap! I have some books you might be interested in.",
    timestamp: '10:27 AM',
    isOwn: false,
  },
  {
    id: 4,
    sender: 'You',
    content: 'That sounds great! What books do you have?',
    timestamp: '10:28 AM',
    isOwn: true,
  },
  {
    id: 5,
    sender: 'Emma Wilson',
    content: 'I have Atomic Habits, The Alchemist, and Sapiens. Would any of these work?',
    timestamp: '10:30 AM',
    isOwn: false,
  },
];

export function Messages() {
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [messageText, setMessageText] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageText.trim()) {
      setMessageText('');
    }
  };

  return (
    <div className="h-[calc(100vh-4rem)]">
      <div className="h-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 border-x border-border">
        <div className="md:col-span-1 border-r border-border bg-card flex flex-col">
          <div className="p-4 border-b border-border">
            <h2 className="mb-4">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`w-full p-4 border-b border-border hover:bg-muted/50 transition-colors text-left ${
                  selectedConversation.id === conversation.id ? 'bg-muted' : ''
                }`}
              >
                <div className="flex gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    <ImageWithFallback
                      src={conversation.avatar}
                      alt={conversation.user}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="truncate">{conversation.user}</h4>
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {conversation.timestamp}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mb-1">
                      {conversation.lastMessage}
                    </p>
                    <p className="text-xs text-primary">Re: {conversation.book}</p>
                  </div>
                  {conversation.unread > 0 && (
                    <div className="bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                      {conversation.unread}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2 bg-background flex flex-col">
          <div className="p-4 border-b border-border bg-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-muted">
                <ImageWithFallback
                  src={selectedConversation.avatar}
                  alt={selectedConversation.user}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3>{selectedConversation.user}</h3>
                <p className="text-sm text-muted-foreground">
                  Re: {selectedConversation.book}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg p-3 ${
                    message.isOwn
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border'
                  }`}
                >
                  <p className="mb-1">{message.content}</p>
                  <p
                    className={`text-xs ${
                      message.isOwn ? 'text-primary-foreground/70' : 'text-muted-foreground'
                    }`}
                  >
                    {message.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSendMessage} className="p-4 border-t border-border bg-card">
            <div className="flex gap-2">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
