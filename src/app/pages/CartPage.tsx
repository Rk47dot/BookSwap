import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Separator } from '../components/ui/separator';
import { Input } from '../components/ui/input';
import { Trash2, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, currentUser } = useApp();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => {
    const price = item.type === 'buy' 
      ? (item.book.buyPrice || 0) 
      : (item.rentalDuration && item.rentalDuration <= 7 
          ? (item.book.rentPriceWeekly || 0)
          : item.rentalDuration && item.rentalDuration <= 14
            ? ((item.book.rentPriceWeekly || 0) * 2)
            : (item.book.rentPriceMonthly || 0));
    return sum + (price * item.quantity);
  }, 0);

  const totalDeposit = cart.reduce((sum, item) => {
    return item.type === 'rent' ? sum + (item.book.deposit * item.quantity) : sum;
  }, 0);

  const handleCheckout = () => {
    if (!currentUser) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <ShoppingCart className="h-24 w-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Browse our collection and add some books!</p>
          <Link to="/browse">
            <Button>Browse Books</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {cart.map((item, index) => (
                    <div key={`${item.book.id}-${item.type}`}>
                      {index > 0 && <Separator className="my-4" />}
                      <div className="flex gap-4">
                        <div className="w-20 h-28 bg-gray-200 rounded overflow-hidden shrink-0">
                          <img 
                            src={item.book.coverImageUrl} 
                            alt={item.book.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="mb-1">{item.book.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{item.book.author}</p>
                          <p className="text-sm mb-2">
                            {item.type === 'buy' ? (
                              <span className="font-medium text-blue-600">Buy: PKR {item.book.buyPrice}</span>
                            ) : (
                              <>
                                <span className="font-medium text-green-600">
                                  Rent: PKR {item.rentalDuration && item.rentalDuration <= 7 
                                    ? item.book.rentPriceWeekly 
                                    : item.rentalDuration && item.rentalDuration <= 14
                                      ? (item.book.rentPriceWeekly || 0) * 2
                                      : item.book.rentPriceMonthly} 
                                  ({item.rentalDuration} days)
                                </span>
                                <span className="text-sm text-gray-600 block">
                                  Deposit: PKR {item.book.deposit} (Refundable)
                                </span>
                              </>
                            )}
                          </p>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <label className="text-sm text-gray-600">Qty:</label>
                              <Input
                                type="number"
                                min="1"
                                max={item.book.stockQty}
                                value={item.quantity}
                                onChange={(e) => updateCartQuantity(item.book.id, Number(e.target.value))}
                                className="w-20"
                              />
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                removeFromCart(item.book.id);
                                toast.success('Removed from cart');
                              }}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span>PKR {subtotal}</span>
                  </div>
                  {totalDeposit > 0 && (
                    <div className="flex justify-between text-yellow-600">
                      <span>Deposit (Refundable)</span>
                      <span>PKR {totalDeposit}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Delivery Fee</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium text-lg">
                    <span>Total</span>
                    <span>PKR {subtotal + totalDeposit}</span>
                  </div>
                </div>
                <Button className="w-full" onClick={handleCheckout}>
                  Proceed to Checkout
                </Button>
                <Link to="/browse" className="block mt-3">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {totalDeposit > 0 && (
              <Card className="mt-4 bg-yellow-50">
                <CardContent className="p-4">
                  <p className="text-sm">
                    <strong>Note:</strong> Rental deposits are fully refundable upon timely return of books in good condition.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
