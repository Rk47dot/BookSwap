import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Bell, Package, AlertCircle, Star } from 'lucide-react';

export default function NotificationsPage() {
  const { notifications, markNotificationAsRead, currentUser } = useApp();
  const userNotifications = notifications.filter(n => n.userId === currentUser?.id);

  const getIcon = (type: string) => {
    switch (type) {
      case 'due_date': return <Bell className="h-5 w-5 text-blue-600" />;
      case 'overdue': return <AlertCircle className="h-5 w-5 text-red-600" />;
      case 'order_status': return <Package className="h-5 w-5 text-green-600" />;
      case 'review': return <Star className="h-5 w-5 text-yellow-600" />;
      default: return <Bell className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl mb-8">Notifications</h1>

        <div className="space-y-3">
          {userNotifications.map(notif => (
            <Card 
              key={notif.id} 
              className={`cursor-pointer hover:shadow-md transition-shadow ${!notif.read ? 'bg-blue-50' : ''}`}
              onClick={() => markNotificationAsRead(notif.id)}
            >
              <CardContent className="p-4">
                <div className="flex gap-3">
                  {getIcon(notif.type)}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-medium">{notif.title}</p>
                      {!notif.read && <Badge variant="default" className="text-xs">New</Badge>}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{notif.message}</p>
                    <p className="text-xs text-gray-400">{notif.createdAt}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {userNotifications.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center text-gray-500">
                No notifications
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
