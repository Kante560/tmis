'use client';

import { useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'passenger' | 'driver';
}

export function MyBookings({ user }: { user: User }) {
  const [bookings] = useState([
    { id: 'BK001', route: 'Lagos → Abuja', date: '2024-01-15', time: '06:00', seat: 'A12', status: 'confirmed', price: 8500 },
    { id: 'BK002', route: 'Abuja → Kano', date: '2024-01-20', time: '14:00', seat: 'B08', status: 'pending', price: 6500 },
    { id: 'BK003', route: 'Lagos → Port Harcourt', date: '2024-01-25', time: '08:30', seat: 'C15', status: 'completed', price: 7200 }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">My Bookings</h2>
          <p className="text-gray-600">View and manage your ticket bookings</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          🎫 New Booking
        </button>
      </div>

      <div className="grid gap-6">
        {bookings.map((booking) => (
          <div key={booking.id} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🎫</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{booking.route}</h3>
                  <p className="text-sm text-gray-600">Booking ID: {booking.id}</p>
                </div>
              </div>
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                booking.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                'bg-red-100 text-red-800'
              }`}>
                {booking.status}
              </span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-medium text-gray-900">{booking.date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Time</p>
                <p className="font-medium text-gray-900">{booking.time}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Seat</p>
                <p className="font-medium text-gray-900">{booking.seat}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Price</p>
                <p className="font-bold text-blue-600">₦{booking.price.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                <span>📄</span>
                <span>Download Ticket</span>
              </button>
              {booking.status === 'confirmed' && (
                <button className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors">
                  <span>❌</span>
                  <span>Cancel</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
