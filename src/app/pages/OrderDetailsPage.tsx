import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';

export default function OrderDetailsPage() {
  const { orderId } = useParams();
  const { orders, books } = useApp();
  
  const order = orders.find(o => o.id === orderId);

  if (!order) {
    return <div className="min-h-screen bg-gray-50"><Navbar /><p className="text-center py-20">Order not found</p></div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl mb-8">Order Details</h1>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-lg font-medium">Order #{order.id}</p>
                <p className="text-sm text-gray-600">Placed on {order.createdAt}</p>
              </div>
              <Badge className="text-lg px-4 py-2">
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </Badge>
            </div>
            
            <Separator className="my-4" />
            
            <div className="space-y-4">
              <h3 className="font-medium">Items</h3>
              {order.items.map((item, idx) => {
                const book = books.find(b => b.id === item.bookId);
                return (
                  <div key={idx} className="flex justify-between">
                    <div>
                      <p>{book?.title || 'Unknown Book'}</p>
                      <p className="text-sm text-gray-600">
                        {item.type === 'buy' ? 'Purchase' : `Rental (${item.rentalDuration} days)`} × {item.quantity}
                      </p>
                    </div>
                    <p>PKR {item.price * item.quantity}</p>
                  </div>
                );
              })}
            </div>

            <Separator className="my-4" />

            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>PKR {order.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>PKR {order.deliveryFee}</span>
              </div>
              <div className="flex justify-between font-medium text-lg">
                <span>Total</span>
                <span>PKR {order.total}</span>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600 mb-1">Delivery Method</p>
                <p className="font-medium">{order.deliveryMethod === 'delivery' ? 'Home Delivery' : 'Pickup'}</p>
                {order.deliveryAddress && <p className="text-gray-600 text-xs mt-1">{order.deliveryAddress}</p>}
              </div>
              <div>
                <p className="text-gray-600 mb-1">Payment Method</p>
                <p className="font-medium">{order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card Payment'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
