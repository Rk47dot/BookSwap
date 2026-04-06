import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';

export default function ProfilePage() {
  const { currentUser } = useApp();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl mb-8">My Profile</h1>
        
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <Label>Full Name</Label>
                <Input value={currentUser?.name} readOnly />
              </div>
              <div>
                <Label>Email</Label>
                <Input value={currentUser?.email} readOnly />
              </div>
              <div>
                <Label>Campus</Label>
                <Input value={currentUser?.campus} />
              </div>
              <div>
                <Label>Address</Label>
                <Input value={currentUser?.address} />
              </div>
              <div>
                <Label>Phone</Label>
                <Input value={currentUser?.phone} />
              </div>
              <Button>Update Profile</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
