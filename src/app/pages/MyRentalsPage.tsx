import { differenceInDays } from 'date-fns';
import Navbar from '../components/Navbar';
import { useApp } from '../contexts/AppContext';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { AlertCircle } from 'lucide-react';

export default function MyRentalsPage() {
  const { rentals, currentUser, books } = useApp();
  const userRentals = rentals.filter(r => r.userId === currentUser?.id);

  const calculateFine = (rental: typeof rentals[0]) => {
    if (rental.status !== 'overdue') return 0;
    const daysLate = differenceInDays(new Date(), new Date(rental.dueDate));
    return daysLate * rental.finePerDay;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-8">
        <h1 className="text-3xl mb-8">My Rentals</h1>

        {userRentals.some(r => r.status === 'overdue') && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
            <div>
              <p className="font-medium text-red-900">Overdue Rental(s)</p>
              <p className="text-sm text-red-700">Please return your overdue books to avoid further fines.</p>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {userRentals.map(rental => {
            const book = books.find(b => b.id === rental.bookId);
            const fine = calculateFine(rental);
            const daysRemaining = differenceInDays(new Date(rental.dueDate), new Date());

            return (
              <Card key={rental.id} className={rental.status === 'overdue' ? 'border-red-300' : ''}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-4">
                      <div className="w-16 h-24 bg-gray-200 rounded overflow-hidden">
                        <img src={book?.coverImageUrl} alt={book?.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h3 className="mb-1">{book?.title}</h3>
                        <p className="text-sm text-gray-600">{book?.author}</p>
                        <div className="mt-2 space-y-1 text-sm">
                          <p>Start: {rental.startDate}</p>
                          <p>Due: {rental.dueDate}</p>
                          {rental.returnedDate && <p>Returned: {rental.returnedDate}</p>}
                        </div>
                      </div>
                    </div>
                    <Badge variant={rental.status === 'active' ? 'default' : rental.status === 'overdue' ? 'destructive' : 'secondary'}>
                      {rental.status.charAt(0).toUpperCase() + rental.status.slice(1)}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                    <div>
                      <p className="text-gray-600">Rental Fee</p>
                      <p className="font-medium">PKR {rental.rentalFee}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Deposit</p>
                      <p className="font-medium">PKR {rental.deposit}</p>
                    </div>
                    {rental.status === 'active' && (
                      <div>
                        <p className="text-gray-600">Days Remaining</p>
                        <p className={`font-medium ${daysRemaining < 3 ? 'text-orange-600' : ''}`}>
                          {daysRemaining} days
                        </p>
                      </div>
                    )}
                    {rental.status === 'overdue' && (
                      <div>
                        <p className="text-gray-600">Late Fine</p>
                        <p className="font-medium text-red-600">PKR {fine}</p>
                        <p className="text-xs text-gray-500">PKR {rental.finePerDay}/day</p>
                      </div>
                    )}
                  </div>

                  {rental.status === 'active' && (
                    <Button variant="outline" size="sm">Mark as Returned</Button>
                  )}
                  {rental.status === 'returned' && (
                    <p className="text-sm text-green-600">✓ Deposit refunded</p>
                  )}
                </CardContent>
              </Card>
            );
          })}

          {userRentals.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center text-gray-500">
                No rentals yet
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
