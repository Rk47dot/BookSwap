import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';

export default function CheckoutPage() {
  const { cart, currentUser, createOrder } = useApp();
  const navigate = useNavigate();
  
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('cod');
  const [address, setAddress] = useState(currentUser?.address || '');

  const subtotal = cart.reduce((sum, item) => {
    const price = item.type === 'buy' ? (item.book.buyPrice || 0) : (item.book.rentPriceMonthly || 0);
    return sum + (price * item.quantity);
  }, 0);

  const deliveryFee = deliveryMethod === 'delivery' ? 200 : 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    const orderId = createOrder({
      items: cart.map(item => ({
        bookId: item.book.id,
        quantity: item.quantity,
        price: item.type === 'buy' ? (item.book.buyPrice || 0) : (item.book.rentPriceMonthly || 0),
        type: item.type,
        rentalDuration: item.rentalDuration
      })),
      deliveryMethod,
      paymentMethod,
      deliveryAddress: deliveryMethod === 'delivery' ? address : undefined,
      subtotal,
      deliveryFee,
      total
    });
    
    toast.success('Order placed successfully!');
    navigate(`/order-confirmation/${orderId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Method */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Delivery Method</h3>
                <RadioGroup value={deliveryMethod} onValueChange={(v) => setDeliveryMethod(v as any)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="delivery" id="delivery" />
                    <Label htmlFor="delivery">Delivery (PKR 200)</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pickup" id="pickup" />
                    <Label htmlFor="pickup">Pickup (Free)</Label>
                  </div>
                </RadioGroup>

                {deliveryMethod === 'delivery' && (
                  <div className="mt-4 space-y-2">
                    <Label>Delivery Address</Label>
                    <Input 
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter delivery address"
                    />
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Payment Method</h3>
                <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as any)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod">Cash on Delivery</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card">Card Payment (Demo)</Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardContent className="p-6">
                <h3 className="mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>PKR {subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>PKR {deliveryFee}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium text-lg">
                    <span>Total</span>
                    <span>PKR {total}</span>
                  </div>
                </div>
                <Button className="w-full" onClick={handlePlaceOrder}>
                  Place Order
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
