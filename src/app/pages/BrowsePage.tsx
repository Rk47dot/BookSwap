import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Slider } from '../components/ui/slider';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../components/ui/sheet';
import { Search, Filter, Star, MapPin, Package, X } from 'lucide-react';
import { Category, Condition, AvailabilityType } from '../data/books';

type SortOption = 'relevance' | 'price-low' | 'price-high' | 'newest' | 'rating';

export default function BrowsePage() {
  const { books } = useApp();
  
  // Search and filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [availabilityFilter, setAvailabilityFilter] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [conditionFilter, setConditionFilter] = useState<string[]>([]);
  const [buyPriceRange, setBuyPriceRange] = useState<[number, number]>([0, 10000]);
  const [rentPriceRange, setRentPriceRange] = useState<[number, number]>([0, 2000]);
  const [depositRequired, setDepositRequired] = useState<string>('all'); // all, yes, no
  const [deliveryFilter, setDeliveryFilter] = useState<string[]>([]); // delivery, pickup
  const [campusFilter, setCampusFilter] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  // Get unique values for filters
  const uniqueCategories: Category[] = Array.from(new Set(books.map(b => b.category)));
  const uniqueCampuses = Array.from(new Set(books.map(b => b.seller.campus)));
  const conditions: Condition[] = ["New", "Like New", "Good", "Fair", "Poor"];
  const availabilities: AvailabilityType[] = ["BUY", "RENT", "BOTH"];

  // Filtered and sorted books
  const filteredBooks = useMemo(() => {
    let result = [...books];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.isbn.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Availability filter
    if (availabilityFilter.length > 0) {
      result = result.filter(book => availabilityFilter.includes(book.availability));
    }

    // Category filter
    if (categoryFilter.length > 0) {
      result = result.filter(book => categoryFilter.includes(book.category));
    }

    // Condition filter
    if (conditionFilter.length > 0) {
      result = result.filter(book => conditionFilter.includes(book.condition));
    }

    // Buy price filter
    result = result.filter(book => {
      if (book.buyPrice === null) return true;
      return book.buyPrice >= buyPriceRange[0] && book.buyPrice <= buyPriceRange[1];
    });

    // Rent price filter
    result = result.filter(book => {
      if (book.rentPriceMonthly === null) return true;
      return book.rentPriceMonthly >= rentPriceRange[0] && book.rentPriceMonthly <= rentPriceRange[1];
    });

    // Deposit filter
    if (depositRequired === 'yes') {
      result = result.filter(book => book.deposit > 0);
    } else if (depositRequired === 'no') {
      result = result.filter(book => book.deposit === 0);
    }

    // Delivery/Pickup filter
    if (deliveryFilter.length > 0) {
      result = result.filter(book => {
        if (deliveryFilter.includes('delivery') && deliveryFilter.includes('pickup')) {
          return book.deliveryAvailable || book.pickupAvailable;
        }
        if (deliveryFilter.includes('delivery')) return book.deliveryAvailable;
        if (deliveryFilter.includes('pickup')) return book.pickupAvailable;
        return false;
      });
    }

    // Campus filter
    if (campusFilter.length > 0) {
      result = result.filter(book => campusFilter.includes(book.seller.campus));
    }

    // Rating filter
    if (minRating > 0) {
      result = result.filter(book => book.seller.rating >= minRating);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          const priceA = a.buyPrice || a.rentPriceMonthly || 0;
          const priceB = b.buyPrice || b.rentPriceMonthly || 0;
          return priceA - priceB;
        case 'price-high':
          const priceAHigh = a.buyPrice || a.rentPriceMonthly || 0;
          const priceBHigh = b.buyPrice || b.rentPriceMonthly || 0;
          return priceBHigh - priceAHigh;
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'rating':
          return b.seller.rating - a.seller.rating;
        default:
          return 0;
      }
    });

    return result;
  }, [books, searchQuery, availabilityFilter, categoryFilter, conditionFilter, buyPriceRange, rentPriceRange, depositRequired, deliveryFilter, campusFilter, minRating, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setAvailabilityFilter([]);
    setCategoryFilter([]);
    setConditionFilter([]);
    setBuyPriceRange([0, 10000]);
    setRentPriceRange([0, 2000]);
    setDepositRequired('all');
    setDeliveryFilter([]);
    setCampusFilter([]);
    setMinRating(0);
    setSortBy('relevance');
  };

  const activeFiltersCount = 
    availabilityFilter.length + 
    categoryFilter.length + 
    conditionFilter.length + 
    deliveryFilter.length + 
    campusFilter.length +
    (depositRequired !== 'all' ? 1 : 0) +
    (minRating > 0 ? 1 : 0);

  // Filter Panel Component
  const FilterPanel = ({ onClose }: { onClose?: () => void }) => (
    <div className="space-y-6 p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Filters</h3>
        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear All
          </Button>
        )}
      </div>

      {/* Availability */}
      <div className="space-y-2">
        <Label>Availability</Label>
        {availabilities.map(avail => (
          <div key={avail} className="flex items-center space-x-2">
            <Checkbox
              id={`avail-${avail}`}
              checked={availabilityFilter.includes(avail)}
              onCheckedChange={(checked) => {
                if (checked) {
                  setAvailabilityFilter([...availabilityFilter, avail]);
                } else {
                  setAvailabilityFilter(availabilityFilter.filter(a => a !== avail));
                }
              }}
            />
            <label htmlFor={`avail-${avail}`} className="text-sm cursor-pointer">
              {avail.charAt(0) + avail.slice(1).toLowerCase()}
            </label>
          </div>
        ))}
      </div>

      {/* Category */}
      <div className="space-y-2">
        <Label>Category</Label>
        <div className="max-h-48 overflow-y-auto space-y-2">
          {uniqueCategories.map(cat => (
            <div key={cat} className="flex items-center space-x-2">
              <Checkbox
                id={`cat-${cat}`}
                checked={categoryFilter.includes(cat)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setCategoryFilter([...categoryFilter, cat]);
                  } else {
                    setCategoryFilter(categoryFilter.filter(c => c !== cat));
                  }
                }}
              />
              <label htmlFor={`cat-${cat}`} className="text-sm cursor-pointer">
                {cat}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Condition */}
      <div className="space-y-2">
        <Label>Condition</Label>
        {conditions.map(cond => (
          <div key={cond} className="flex items-center space-x-2">
            <Checkbox
              id={`cond-${cond}`}
              checked={conditionFilter.includes(cond)}
              onCheckedChange={(checked) => {
                if (checked) {
                  setConditionFilter([...conditionFilter, cond]);
                } else {
                  setConditionFilter(conditionFilter.filter(c => c !== cond));
                }
              }}
            />
            <label htmlFor={`cond-${cond}`} className="text-sm cursor-pointer">
              {cond}
            </label>
          </div>
        ))}
      </div>

      {/* Buy Price Range */}
      <div className="space-y-2">
        <Label>Buy Price Range (PKR)</Label>
        <div className="px-2">
          <Slider
            value={buyPriceRange}
            onValueChange={(value) => setBuyPriceRange(value as [number, number])}
            min={0}
            max={10000}
            step={100}
            className="mb-2"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>{buyPriceRange[0]}</span>
            <span>{buyPriceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Rent Price Range */}
      <div className="space-y-2">
        <Label>Rent Price Range (PKR/month)</Label>
        <div className="px-2">
          <Slider
            value={rentPriceRange}
            onValueChange={(value) => setRentPriceRange(value as [number, number])}
            min={0}
            max={2000}
            step={50}
            className="mb-2"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>{rentPriceRange[0]}</span>
            <span>{rentPriceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Deposit Required */}
      <div className="space-y-2">
        <Label>Deposit Required</Label>
        <Select value={depositRequired} onValueChange={setDepositRequired}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="yes">Yes</SelectItem>
            <SelectItem value="no">No</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Delivery Options */}
      <div className="space-y-2">
        <Label>Delivery Options</Label>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="delivery"
            checked={deliveryFilter.includes('delivery')}
            onCheckedChange={(checked) => {
              if (checked) {
                setDeliveryFilter([...deliveryFilter, 'delivery']);
              } else {
                setDeliveryFilter(deliveryFilter.filter(d => d !== 'delivery'));
              }
            }}
          />
          <label htmlFor="delivery" className="text-sm cursor-pointer">
            Delivery Available
          </label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="pickup"
            checked={deliveryFilter.includes('pickup')}
            onCheckedChange={(checked) => {
              if (checked) {
                setDeliveryFilter([...deliveryFilter, 'pickup']);
              } else {
                setDeliveryFilter(deliveryFilter.filter(d => d !== 'pickup'));
              }
            }}
          />
          <label htmlFor="pickup" className="text-sm cursor-pointer">
            Pickup Only
          </label>
        </div>
      </div>

      {/* Campus */}
      <div className="space-y-2">
        <Label>Campus</Label>
        <div className="max-h-32 overflow-y-auto space-y-2">
          {uniqueCampuses.map(campus => (
            <div key={campus} className="flex items-center space-x-2">
              <Checkbox
                id={`campus-${campus}`}
                checked={campusFilter.includes(campus)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setCampusFilter([...campusFilter, campus]);
                  } else {
                    setCampusFilter(campusFilter.filter(c => c !== campus));
                  }
                }}
              />
              <label htmlFor={`campus-${campus}`} className="text-sm cursor-pointer">
                {campus}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="space-y-2">
        <Label>Minimum Rating</Label>
        <Select value={minRating.toString()} onValueChange={(val) => setMinRating(Number(val))}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">All</SelectItem>
            <SelectItem value="3">3★ & up</SelectItem>
            <SelectItem value="4">4★ & up</SelectItem>
            <SelectItem value="4.5">4.5★ & up</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Sort Bar */}
        <div className="mb-6 flex gap-4 flex-col md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by title, author, ISBN, subject..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={sortBy} onValueChange={(val) => setSortBy(val as SortOption)}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">Relevance</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="rating">Best Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-6">
          {/* Desktop Filters */}
          <aside className="hidden md:block w-64 shrink-0">
            <Card>
              <CardContent className="p-0">
                <FilterPanel />
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Button */}
            <div className="md:hidden mb-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="w-full">
                    <Filter className="mr-2 h-4 w-4" />
                    Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                    <SheetDescription>
                      Refine your book search
                    </SheetDescription>
                  </SheetHeader>
                  <FilterPanel />
                </SheetContent>
              </Sheet>
            </div>

            {/* Results Count */}
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">
                {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''} found
              </p>
              {activeFiltersCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  <X className="mr-2 h-4 w-4" />
                  Clear filters
                </Button>
              )}
            </div>

            {/* Books Grid */}
            {filteredBooks.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-gray-500 mb-2">No books found</p>
                <p className="text-sm text-gray-400">Try adjusting your filters or search query</p>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredBooks.map(book => (
                  <Link to={`/book/${book.id}`} key={book.id}>
                    <Card className="h-full hover:shadow-lg transition-shadow">
                      <CardContent className="p-4">
                        <div className="aspect-[3/4] bg-gray-200 rounded-lg mb-3 overflow-hidden">
                          <img 
                            src={book.coverImageUrl} 
                            alt={book.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-2">
                          <h3 className="line-clamp-2 min-h-[3rem]">{book.title}</h3>
                          <p className="text-sm text-gray-600">{book.author}</p>
                          <Badge variant="secondary" className="text-xs">{book.category}</Badge>
                          
                          <div className="flex gap-2 flex-wrap">
                            {book.availability === 'BUY' && book.buyPrice && (
                              <Badge>Buy: PKR {book.buyPrice}</Badge>
                            )}
                            {book.availability === 'RENT' && book.rentPriceMonthly && (
                              <Badge variant="outline">Rent: PKR {book.rentPriceMonthly}/mo</Badge>
                            )}
                            {book.availability === 'BOTH' && (
                              <>
                                {book.buyPrice && <Badge>Buy: PKR {book.buyPrice}</Badge>}
                                {book.rentPriceMonthly && <Badge variant="outline">Rent: PKR {book.rentPriceMonthly}/mo</Badge>}
                              </>
                            )}
                          </div>

                          <p className="text-xs text-gray-500">Condition: {book.condition}</p>
                          
                          <div className="flex items-center justify-between text-xs text-gray-600">
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span>{book.seller.rating.toFixed(1)}</span>
                              <span className="text-gray-400">({book.seller.reviewsCount})</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              <span>{book.seller.city}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-xs">
                            {book.deliveryAvailable && (
                              <Badge variant="outline" className="text-xs">
                                <Package className="h-3 w-3 mr-1" />
                                Delivery
                              </Badge>
                            )}
                            {book.pickupAvailable && (
                              <Badge variant="outline" className="text-xs">
                                Pickup
                              </Badge>
                            )}
                          </div>

                          {book.stockQty > 0 ? (
                            <Badge variant="secondary" className="text-xs">
                              {book.stockQty} in stock
                            </Badge>
                          ) : (
                            <Badge variant="destructive" className="text-xs">
                              Out of stock
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
