import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Label } from '../components/ui/label';
import { Star, MapPin, Package, Shield, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function BookDetailsPage() {
  const { id } = useParams();
  const { books, addToCart } = useApp();
  const [rentalDuration, setRentalDuration] = useState('30');
  
  const book = books.find(b => b.id === id);

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p>Book not found</p>
          <Link to="/browse">
            <Button className="mt-4">Browse Books</Button>
          </Link>
        </div>
      </div>
    );
  }

  // Find other listings for the same ISBN (price comparison)
  const sameIsbnBooks = books.filter(b => b.isbn === book.isbn && b.id !== book.id);

  const handleAddToCart = (type: 'buy' | 'rent') => {
    addToCart(book, type, type === 'rent' ? Number(rentalDuration) : undefined);
    toast.success(`Added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/browse" className="inline-flex items-center text-sm text-gray-600 hover:text-blue-600 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Browse
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Book Cover */}
          <div>
            <div className="aspect-[3/4] bg-gray-200 rounded-lg overflow-hidden mb-4">
              <img 
                src={book.coverImageUrl} 
                alt={book.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Book Details */}
          <div>
            <Badge className="mb-2">{book.category}</Badge>
            <h1 className="text-3xl mb-2">{book.title}</h1>
            <p className="text-xl text-gray-600 mb-4">{book.author}</p>
            
            <div className="space-y-2 text-sm text-gray-600 mb-6">
              <p><strong>Publisher:</strong> {book.publisher}</p>
              <p><strong>Edition:</strong> {book.edition}</p>
              <p><strong>Year:</strong> {book.year}</p>
              <p><strong>ISBN:</strong> {book.isbn}</p>
              <p><strong>Condition:</strong> {book.condition}</p>
            </div>

            {/* Pricing */}
            <Card className="mb-6">
              <CardContent className="p-6">
                {book.availability === 'BUY' || book.availability === 'BOTH' ? (
                  <div className="mb-4">
                    <h3 className="text-2xl text-blue-600 mb-2">PKR {book.buyPrice}</h3>
                    <Button 
                      onClick={() => handleAddToCart('buy')} 
                      className="w-full"
                      disabled={book.stockQty === 0}
                    >
                      {book.stockQty > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </Button>
                  </div>
                ) : null}

                {book.availability === 'RENT' || book.availability === 'BOTH' ? (
                  <div>
                    {(book.availability === 'BOTH' && book.buyPrice) && <div className="my-4 border-t" />}
                    <h3 className="mb-2">Rental Options</h3>
                    <div className="space-y-3">
                      <div>
                        <Label>Rental Duration</Label>
                        <Select value={rentalDuration} onValueChange={setRentalDuration}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="7">7 days - PKR {book.rentPriceWeekly}</SelectItem>
                            <SelectItem value="14">14 days - PKR {book.rentPriceWeekly ? book.rentPriceWeekly * 2 : 0}</SelectItem>
                            <SelectItem value="30">30 days - PKR {book.rentPriceMonthly}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="bg-yellow-50 p-3 rounded">
                        <p className="text-sm"><strong>Deposit:</strong> PKR {book.deposit} (Refundable)</p>
                      </div>
                      <Button 
                        onClick={() => handleAddToCart('rent')} 
                        variant="outline"
                        className="w-full"
                        disabled={book.stockQty === 0}
                      >
                        {book.stockQty > 0 ? 'Rent Now' : 'Out of Stock'}
                      </Button>
                    </div>
                  </div>
                ) : null}
              </CardContent>
            </Card>

            {/* Seller Info */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-3">Seller Information</h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Name:</strong> {book.seller.name}</p>
                  <div className="flex items-center gap-2">
                    <strong>Rating:</strong>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span>{book.seller.rating.toFixed(1)}</span>
                      <span className="text-gray-500 ml-1">({book.seller.reviewsCount} reviews)</span>
                    </div>
                  </div>
                  <p><strong>Campus:</strong> {book.seller.campus}</p>
                  <p><strong>City:</strong> {book.seller.city}</p>
                  
                  <div className="mt-4 space-y-2">
                    {book.deliveryAvailable && (
                      <div className="flex items-center gap-2 text-green-600">
                        <Package className="h-4 w-4" />
                        <span>Delivery Available</span>
                      </div>
                    )}
                    {book.pickupAvailable && (
                      <div className="flex items-center gap-2 text-blue-600">
                        <MapPin className="h-4 w-4" />
                        <span>Pickup: {book.pickupLocations.join(', ')}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="description" className="mb-8">
          <TabsList>
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="listings">Compare Listings {sameIsbnBooks.length > 0 && `(${sameIsbnBooks.length})`}</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description">
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-700">{book.description}</p>
                <div className="mt-4">
                  <strong className="block mb-2">Tags:</strong>
                  <div className="flex flex-wrap gap-2">
                    {book.tags.map(tag => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="listings">
            <Card>
              <CardContent className="p-6">
                {sameIsbnBooks.length > 0 ? (
                  <div className="space-y-4">
                    <p className="text-sm text-gray-600 mb-4">
                      {sameIsbnBooks.length} other listing(s) for the same book (ISBN: {book.isbn})
                    </p>
                    {sameIsbnBooks.map(otherBook => (
                      <div key={otherBook.id} className="border-b pb-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p><strong>{otherBook.seller.name}</strong></p>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{otherBook.seller.rating.toFixed(1)}</span>
                              <span>•</span>
                              <span>{otherBook.condition}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            {otherBook.buyPrice && <p className="text-lg font-bold text-blue-600">PKR {otherBook.buyPrice}</p>}
                            {otherBook.rentPriceMonthly && <p className="text-sm text-gray-600">Rent: PKR {otherBook.rentPriceMonthly}/mo</p>}
                          </div>
                        </div>
                        <Link to={`/book/${otherBook.id}`}>
                          <Button variant="outline" size="sm">View Details</Button>
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No other listings available for this book</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews">
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-500 text-center py-8">Reviews feature coming soon</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Trust Badges */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <Shield className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm font-medium">Secure Checkout</p>
                <p className="text-xs text-gray-600">Your payment is safe</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <Package className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm font-medium">Fast Delivery</p>
                <p className="text-xs text-gray-600">Or quick pickup</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex items-center gap-3">
              <Star className="h-8 w-8 text-yellow-600" />
              <div>
                <p className="text-sm font-medium">Verified Sellers</p>
                <p className="text-xs text-gray-600">Trusted by students</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
