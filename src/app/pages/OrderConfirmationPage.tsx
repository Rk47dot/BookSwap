import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <CheckCircle className="h-20 w-20 text-green-600 mx-auto mb-6" />
        <h1 className="text-3xl mb-4">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-8">
          Your order #{orderId} has been confirmed.
        </p>
        
        <Card>
          <CardContent className="p-6">
            <h3 className="mb-4">What's Next?</h3>
            <ul className="text-left space-y-2 text-sm text-gray-600">
              <li>✓ We'll send you an email confirmation</li>
              <li>✓ Track your order status in Order History</li>
              <li>✓ Seller will contact you for delivery/pickup</li>
            </ul>
          </CardContent>
        </Card>

        <div className="mt-8 flex gap-4 justify-center">
          <Link to="/orders">
            <Button>View Order History</Button>
          </Link>
          <Link to="/browse">
            <Button variant="outline">Continue Shopping</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
