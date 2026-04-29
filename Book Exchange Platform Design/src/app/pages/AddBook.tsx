import { useState } from 'react';
import { Upload, X } from 'lucide-react';

export function AddBook() {
  const [images, setImages] = useState<string[]>([]);
  const [exchangeTypes, setExchangeTypes] = useState<string[]>(['swap']);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file));
      setImages([...images, ...newImages]);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const toggleExchangeType = (type: string) => {
    if (exchangeTypes.includes(type)) {
      setExchangeTypes(exchangeTypes.filter((t) => t !== type));
    } else {
      setExchangeTypes([...exchangeTypes, type]);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-3xl mb-2">List a Book</h1>
        <p className="text-muted-foreground mb-8">
          Share your books with the community and start exchanging
        </p>

        <form className="space-y-6">
          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="mb-4">Book Images</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
              {images.map((image, index) => (
                <div key={index} className="relative aspect-[3/4] bg-muted rounded-lg overflow-hidden">
                  <img src={image} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 hover:opacity-90"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {images.length < 4 && (
                <label className="aspect-[3/4] bg-muted rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors">
                  <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                  <span className="text-sm text-muted-foreground">Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              Upload up to 4 images. First image will be the cover.
            </p>
          </div>

          <div className="bg-card rounded-lg border border-border p-6 space-y-4">
            <h3 className="mb-4">Book Details</h3>

            <div>
              <label className="block mb-2">Title</label>
              <input
                type="text"
                placeholder="Enter book title"
                className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block mb-2">Author</label>
              <input
                type="text"
                placeholder="Enter author name"
                className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">Genre</label>
                <select className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Select genre</option>
                  <option value="fiction">Fiction</option>
                  <option value="non-fiction">Non-fiction</option>
                  <option value="mystery">Mystery</option>
                  <option value="romance">Romance</option>
                  <option value="academic">Academic</option>
                  <option value="kids">Kids</option>
                </select>
              </div>

              <div>
                <label className="block mb-2">Condition</label>
                <select className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary">
                  <option value="">Select condition</option>
                  <option value="like-new">Like New</option>
                  <option value="very-good">Very Good</option>
                  <option value="good">Good</option>
                  <option value="acceptable">Acceptable</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">ISBN (Optional)</label>
                <input
                  type="text"
                  placeholder="978-0525559474"
                  className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block mb-2">Pages (Optional)</label>
                <input
                  type="number"
                  placeholder="304"
                  className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2">Description</label>
              <textarea
                rows={4}
                placeholder="Tell readers about this book..."
                className="w-full px-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              ></textarea>
            </div>
          </div>

          <div className="bg-card rounded-lg border border-border p-6">
            <h3 className="mb-4">Exchange Preferences</h3>

            <div>
              <label className="block mb-3">How would you like to exchange this book?</label>
              <div className="space-y-2">
                <label className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:bg-muted/50 transition-colors">
                  <input
                    type="checkbox"
                    checked={exchangeTypes.includes('swap')}
                    onChange={() => toggleExchangeType('swap')}
                    className="w-4 h-4 text-primary focus:ring-primary"
                  />
                  <div>
                    <span className="block">Swap</span>
                    <span className="text-sm text-muted-foreground">
                      Exchange this book for another
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:bg-muted/50 transition-colors">
                  <input
                    type="checkbox"
                    checked={exchangeTypes.includes('sell')}
                    onChange={() => toggleExchangeType('sell')}
                    className="w-4 h-4 text-primary focus:ring-primary"
                  />
                  <div>
                    <span className="block">Sell</span>
                    <span className="text-sm text-muted-foreground">
                      Sell at a set price
                    </span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:bg-muted/50 transition-colors">
                  <input
                    type="checkbox"
                    checked={exchangeTypes.includes('donate')}
                    onChange={() => toggleExchangeType('donate')}
                    className="w-4 h-4 text-primary focus:ring-primary"
                  />
                  <div>
                    <span className="block">Donate</span>
                    <span className="text-sm text-muted-foreground">
                      Give it away for free
                    </span>
                  </div>
                </label>
              </div>
            </div>

            {exchangeTypes.includes('sell') && (
              <div className="mt-4">
                <label className="block mb-2">Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    $
                  </span>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-full pl-8 pr-4 py-3 rounded-lg bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              List Book
            </button>
            <button
              type="button"
              className="flex-1 bg-card border border-border py-3 rounded-lg hover:shadow-lg transition-shadow"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
