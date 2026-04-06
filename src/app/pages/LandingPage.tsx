import { Link } from 'react-router-dom';
import { Search, Book, TrendingUp, Shield, Star } from 'lucide-react';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl mb-6 text-gray-900">
            Buy, Sell & Rent <span className="text-blue-600">Textbooks</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            The #1 peer-to-peer textbook marketplace for students. Save money, earn cash, and help fellow students succeed.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/browse">
              <Button size="lg" className="px-8">
                Browse Books
              </Button>
            </Link>
            <Link to="/sell">
              <Button size="lg" variant="outline" className="px-8">
                List Your Books
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl text-center mb-12 text-gray-900">Why Choose BookSwap?</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="mb-2">Easy Search</h3>
              <p className="text-sm text-gray-600">
                Find textbooks by title, author, ISBN, or subject with powerful filters
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="mb-2">Best Prices</h3>
              <p className="text-sm text-gray-600">
                Compare prices from multiple sellers to get the best deal on your textbooks
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Book className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="mb-2">Rent or Buy</h3>
              <p className="text-sm text-gray-600">
                Flexible options: buy books to keep or rent them for a semester
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="mb-2">Secure Transactions</h3>
              <p className="text-sm text-gray-600">
                Verified sellers, secure payments, and refundable deposits for rentals
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl text-center mb-12 text-gray-900">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                1
              </div>
              <h3 className="mb-2">Search for Books</h3>
              <p className="text-gray-600">
                Browse our extensive catalog or search for specific textbooks you need
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                2
              </div>
              <h3 className="mb-2">Compare & Choose</h3>
              <p className="text-gray-600">
                Compare prices, condition, and seller ratings to find the perfect match
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                3
              </div>
              <h3 className="mb-2">Buy or Rent</h3>
              <p className="text-gray-600">
                Choose delivery or pickup, complete payment, and get your books!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl text-blue-600 mb-2">250+</div>
            <p className="text-gray-600">Books Available</p>
          </div>
          <div>
            <div className="text-4xl text-blue-600 mb-2">1000+</div>
            <p className="text-gray-600">Happy Students</p>
          </div>
          <div>
            <div className="text-4xl text-blue-600 mb-2">50+</div>
            <p className="text-gray-600">Universities</p>
          </div>
          <div>
            <div className="text-4xl text-blue-600 mb-2">4.8</div>
            <div className="flex items-center justify-center gap-1 text-yellow-500 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-gray-600">Average Rating</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of students already saving money on textbooks
          </p>
          <Link to="/register">
            <Button size="lg" variant="secondary" className="px-8">
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 BookSwap. All rights reserved.</p>
          <p className="text-sm mt-2">Made with ❤️ for students, by students</p>
        </div>
      </footer>
    </div>
  );
}
