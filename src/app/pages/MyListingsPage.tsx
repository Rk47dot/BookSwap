import Navbar from '../components/Navbar';
import { Card, CardContent } from '../components/ui/card';

export default function MyListingsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl mb-8">My Listings</h1>
        <Card>
          <CardContent className="p-12 text-center text-gray-500">
            No listings yet. Create your first listing to start selling!
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
