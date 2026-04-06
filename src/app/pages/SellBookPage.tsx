import Navbar from '../components/Navbar';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';

export default function SellBookPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Book listing created!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl mb-8">List Your Book for Sale/Rent</h1>
        
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>ISBN (Optional - for auto-fill)</Label>
                <Input placeholder="978-0132350884" />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Title *</Label>
                  <Input placeholder="Clean Code" required />
                </div>
                <div>
                  <Label>Author *</Label>
                  <Input placeholder="Robert C. Martin" required />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label>Category *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cs">Computer Science</SelectItem>
                      <SelectItem value="math">Mathematics</SelectItem>
                      <SelectItem value="physics">Physics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Condition *</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="like-new">Like New</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Stock Quantity *</Label>
                  <Input type="number" placeholder="1" required />
                </div>
              </div>

              <div>
                <Label className="mb-2 block">Listing Type *</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="sell" />
                    <label htmlFor="sell">Sell</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="rent" />
                    <label htmlFor="rent">Rent</label>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label>Buy Price (PKR)</Label>
                  <Input type="number" placeholder="2500" />
                </div>
                <div>
                  <Label>Rent/Week (PKR)</Label>
                  <Input type="number" placeholder="200" />
                </div>
                <div>
                  <Label>Rent/Month (PKR)</Label>
                  <Input type="number" placeholder="600" />
                </div>
              </div>

              <div>
                <Label>Security Deposit (PKR)</Label>
                <Input type="number" placeholder="500" />
              </div>

              <div>
                <Label>Description</Label>
                <Textarea placeholder="Describe the book's condition, any markings, etc." rows={4} />
              </div>

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox id="delivery" />
                  <label htmlFor="delivery">Offer Delivery</label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="pickup" />
                  <label htmlFor="pickup">Offer Pickup</label>
                </div>
              </div>

              <Button type="submit" className="w-full">Create Listing</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
