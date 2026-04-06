import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { allBooks, users, dummyOrders, dummyRentals, dummyNotifications, BookListing, Order, Rental, Notification } from '../data/books';

interface CartItem {
  book: BookListing;
  quantity: number;
  type: 'buy' | 'rent';
  rentalDuration?: number; // in days
}

interface User {
  id: string;
  email: string;
  name: string;
  campus: string;
  address: string;
  phone: string;
}

interface AppContextType {
  // Auth
  currentUser: User | null;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string, name: string) => boolean;
  logout: () => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (book: BookListing, type: 'buy' | 'rent', rentalDuration?: number) => void;
  removeFromCart: (bookId: string) => void;
  updateCartQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Orders
  orders: Order[];
  createOrder: (orderData: Partial<Order>) => string;
  
  // Rentals
  rentals: Rental[];
  
  // Notifications
  notifications: Notification[];
  markNotificationAsRead: (notificationId: string) => void;
  
  // Books
  books: BookListing[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(dummyOrders);
  const [rentals, setRentals] = useState<Rental[]>(dummyRentals);
  const [notifications, setNotifications] = useState<Notification[]>(dummyNotifications);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const login = (email: string, password: string): boolean => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      setCurrentUser(userWithoutPassword);
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const register = (email: string, password: string, name: string): boolean => {
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return false;
    }
    
    const newUser: User = {
      id: `u${users.length + 1}`,
      email,
      name,
      campus: "Not Set",
      address: "Not Set",
      phone: "Not Set"
    };
    
    setCurrentUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    setCart([]);
  };

  const addToCart = (book: BookListing, type: 'buy' | 'rent', rentalDuration?: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.book.id === book.id && item.type === type);
      if (existing) {
        return prev.map(item =>
          item.book.id === book.id && item.type === type
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { book, quantity: 1, type, rentalDuration }];
    });
  };

  const removeFromCart = (bookId: string) => {
    setCart(prev => prev.filter(item => item.book.id !== bookId));
  };

  const updateCartQuantity = (bookId: string, quantity: number) => {
    setCart(prev =>
      prev.map(item =>
        item.book.id === bookId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const createOrder = (orderData: Partial<Order>): string => {
    const orderId = `order-${Date.now()}`;
    const newOrder: Order = {
      id: orderId,
      userId: currentUser?.id || '',
      items: [],
      status: 'pending',
      deliveryMethod: 'delivery',
      paymentMethod: 'cod',
      subtotal: 0,
      deliveryFee: 0,
      total: 0,
      createdAt: new Date().toISOString().split('T')[0],
      ...orderData
    } as Order;
    
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return orderId;
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        register,
        logout,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        orders,
        createOrder,
        rentals,
        notifications,
        markNotificationAsRead,
        books: allBooks
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
