import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

export default function OrderHistoryPage() {
  const { orders, currentUser } = useApp();
  const userOrders = orders.filter(o => o.userId === currentUser?.id);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl mb-8">Order History</h1>

        <div className="space-y-4">
          {userOrders.map(order => (
            <Card key={order.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-medium">Order #{order.id}</p>
                    <p className="text-sm text-gray-600">{order.createdAt}</p>
                  </div>
                  <Badge>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600 mb-4">
                  <p>{order.items.length} item(s)</p>
                  <p className="font-medium text-lg text-black mt-2">Total: PKR {order.total}</p>
                </div>
                <Link to={`/orders/${order.id}`}>
                  <Button variant="outline" size="sm">View Details</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
