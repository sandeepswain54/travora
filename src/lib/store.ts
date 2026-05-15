
'use client';

import { useState, useEffect } from 'react';

export type User = {
  name: string;
  email: string;
  avatar: string;
  phone?: string;
  verified?: boolean;
};

export type Booking = {
  id: string;
  type: 'hotel' | 'destination' | 'package';
  name: string;
  date: string;
  price: string;
  image: string;
  location: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  paymentMethod: string;
  guests: number;
  totalPrice: string;
};

export type SavedPlan = {
  id: string;
  tripName: string;
  destination: string;
  estimatedTotalCost: string;
  dailyPlan: any[];
  hotelRecommendation: any;
  createdAt: string;
};

export type Review = {
  id: string;
  userId: string;
  userName: string;
  targetId: string;
  rating: number;
  comment: string;
  date: string;
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning';
  date: string;
  read: boolean;
};

export function useLocalStore() {
  const [user, setUser] = useState<User | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const load = () => {
      const storedUser = localStorage.getItem('travora_user');
      const storedWishlist = localStorage.getItem('travora_wishlist');
      const storedBookings = localStorage.getItem('travora_bookings');
      const storedPlans = localStorage.getItem('travora_plans');
      const storedReviews = localStorage.getItem('travora_reviews');
      const storedNotifications = localStorage.getItem('travora_notifications');

      if (storedUser) setUser(JSON.parse(storedUser));
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
      if (storedBookings) setBookings(JSON.parse(storedBookings));
      if (storedPlans) setSavedPlans(JSON.parse(storedPlans));
      if (storedReviews) setReviews(JSON.parse(storedReviews));
      if (storedNotifications) setNotifications(JSON.parse(storedNotifications));
      
      setIsLoaded(true);
    };
    load();
  }, []);

  const saveToLocal = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const login = (userData: User) => {
    setUser(userData);
    saveToLocal('travora_user', userData);
    addNotification('Login Success', 'Welcome back to Travora!', 'success');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('travora_user');
  };

  const register = (userData: User) => {
    setUser(userData);
    saveToLocal('travora_user', userData);
    addNotification('Account Created', 'Start planning your next adventure!', 'success');
  };

  const toggleWishlist = (id: string) => {
    const newWishlist = wishlist.includes(id)
      ? wishlist.filter((item) => item !== id)
      : [...wishlist, id];
    setWishlist(newWishlist);
    saveToLocal('travora_wishlist', newWishlist);
    if (!wishlist.includes(id)) {
      addNotification('Wishlist Updated', 'Item saved to your wishlist.', 'info');
    }
  };

  const addBooking = (booking: Omit<Booking, 'id' | 'status'>) => {
    const newBooking: Booking = { 
      ...booking, 
      id: `TRV-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      status: 'confirmed'
    };
    const newBookings = [newBooking, ...bookings];
    setBookings(newBookings);
    saveToLocal('travora_bookings', newBookings);
    addNotification('Booking Confirmed', `Your reservation for ${booking.name} is successful!`, 'success');
    return newBooking;
  };

  const savePlan = (plan: Omit<SavedPlan, 'id' | 'createdAt'>) => {
    const newPlan = { 
      ...plan, 
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    const newPlans = [newPlan, ...savedPlans];
    setSavedPlans(newPlans);
    saveToLocal('travora_plans', newPlans);
    addNotification('AI Plan Saved', 'Access your custom itinerary anytime in dashboard.', 'success');
  };

  const addNotification = (title: string, message: string, type: 'success' | 'info' | 'warning') => {
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      type,
      date: new Date().toLocaleTimeString(),
      read: false
    };
    const newNotifs = [newNotif, ...notifications].slice(0, 10);
    setNotifications(newNotifs);
    saveToLocal('travora_notifications', newNotifs);
  };

  const markNotifAsRead = (id: string) => {
    const newNotifs = notifications.map(n => n.id === id ? { ...n, read: true } : n);
    setNotifications(newNotifs);
    saveToLocal('travora_notifications', newNotifs);
  };

  return {
    user,
    wishlist,
    bookings,
    savedPlans,
    reviews,
    notifications,
    isLoaded,
    login,
    logout,
    register,
    toggleWishlist,
    addBooking,
    savePlan,
    addNotification,
    markNotifAsRead
  };
}
