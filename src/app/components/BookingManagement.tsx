'use client';

import { useState } from 'react';
import { 
  Download, 
  X, 
  Calendar, 
  MapPin, 
  Clock, 
  Users,
  CreditCard,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  Filter
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'passenger' | 'driver';
}

interface Booking {
  id: string;
  ticketNumber: string;
  route: string;
  origin: string;
  destination: string;
  date: string;
  departureTime: string;
  arrivalTime: string;
  seatNumbers: number[];
  passengers: number;
  totalAmount: number;
  status: 'confirmed' | 'cancelled' | 'completed' | 'pending';
  bookingDate: string;
  vehicleId: string;
  paymentMethod: string;
}

interface BookingManagementProps {
  user: User;
}

export function BookingManagement({ user }: BookingManagementProps) {
  const [bookings] = useState<Booking[]>([
    {
      id: 'BK001',
      ticketNumber: 'TMIS-2024-001',
      route: 'Lagos → Abuja',
      origin: 'Lagos',
      destination: 'Abuja',
      date: '2024-01-15',
      departureTime: '06:00',
      arrivalTime: '14:30',
      seatNumbers: [12, 13],
      passengers: 2,
      totalAmount: 17000,
      status: 'confirmed',
      bookingDate: '2024-01-10',
      vehicleId: 'VH001',
      paymentMethod: 'Credit Card'
    },
    {
      id: 'BK002',
      ticketNumber: 'TMIS-2024-002',
      route: 'Kano → Kaduna',
      origin: 'Kano',
      destination: 'Kaduna',
      date: '2024-01-20',
      departureTime: '08:00',
      arrivalTime: '11:15',
      seatNumbers: [5],
      passengers: 1,
      totalAmount: 3500,
      status: 'completed',
      bookingDate: '2024-01-18',
      vehicleId: 'VH003',
      paymentMethod: 'Debit Card'
    },
    {
      id: 'BK003',
      ticketNumber: 'TMIS-2024-003',
      route: 'Port Harcourt → Owerri',
      origin: 'Port Harcourt',
      destination: 'Owerri',
      date: '2024-01-25',
      departureTime: '14:00',
      arrivalTime: '16:00',
      seatNumbers: [8, 9, 10],
      passengers: 3,
      totalAmount: 7500,
      status: 'pending',
      bookingDate: '2024-01-22',
      vehicleId: 'VH004',
      paymentMethod: 'Bank Transfer'
    },
    {
      id: 'BK004',
      ticketNumber: 'TMIS-2024-004',
      route: 'Lagos → Abuja',
      origin: 'Lagos',
      destination: 'Abuja',
      date: '2024-01-12',
      departureTime: '20:00',
      arrivalTime: '04:30',
      seatNumbers: [25],
      passengers: 1,
      totalAmount: 7500,
      status: 'cancelled',
      bookingDate: '2024-01-08',
      vehicleId: 'VH002',
      paymentMethod: 'Credit Card'
    }
  ]);

  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBookings = bookings.filter(booking => {
    const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
    const matchesSearch = booking.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.route.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="h-4 w-4" />;
      case 'completed': return <CheckCircle className="h-4 w-4" />;
      case 'cancelled': return <XCircle className="h-4 w-4" />;
      case 'pending': return <AlertCircle className="h-4 w-4" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const handleCancelBooking = (bookingId: string) => {
    // In real app, this would call an API
    console.log('Cancelling booking:', bookingId);
  };

  const handleDownloadTicket = (booking: Booking) => {
    // In real app, this would generate and download a PDF ticket
    console.log('Downloading ticket for:', booking.ticketNumber);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Bookings</h2>
        <p className="text-gray-600">View and manage your ticket bookings</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search by ticket number or route..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {/* Bookings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBookings.map((booking) => (
          <div key={booking.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{booking.ticketNumber}</h3>
                  <p className="text-sm text-gray-600">{booking.route}</p>
                </div>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                  {getStatusIcon(booking.status)}
                  <span className="ml-1 capitalize">{booking.status}</span>
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{new Date(booking.date).toLocaleDateString()}</span>
              </div>
              
              <div className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-2" />
                <span>{booking.departureTime} - {booking.arrivalTime}</span>
              </div>
              
              <div className="flex items-center text-sm text-gray-600">
                <Users className="h-4 w-4 mr-2" />
                <span>{booking.passengers} passenger{booking.passengers > 1 ? '&apos;s' : ''}</span>
                <span className="ml-2 text-gray-400">
                  (Seats: {booking.seatNumbers.join(', ')})
                </span>
              </div>
              
              <div className="flex items-center text-sm text-gray-600">
                <CreditCard className="h-4 w-4 mr-2" />
                <span>₦{booking.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedBooking(booking)}
                  className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                >
                  View Details
                </button>
                {booking.status === 'confirmed' && (
                  <button
                    onClick={() => handleDownloadTicket(booking)}
                    className="bg-green-600 text-white px-3 py-2 rounded text-sm hover:bg-green-700 transition-colors flex items-center"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                )}
                {(booking.status === 'confirmed' || booking.status === 'pending') && (
                  <button
                    onClick={() => handleCancelBooking(booking.id)}
                    className="bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors flex items-center"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBookings.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
          <p className="text-gray-600">
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your search or filter criteria' 
              : 'You haven\'t made any bookings yet'
            }
          </p>
        </div>
      )}

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold text-gray-900">Booking Details</h3>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              {/* Ticket Header */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-semibold text-blue-900">{selectedBooking.ticketNumber}</h4>
                    <p className="text-blue-700">{selectedBooking.route}</p>
                  </div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedBooking.status)}`}>
                    {getStatusIcon(selectedBooking.status)}
                    <span className="ml-1 capitalize">{selectedBooking.status}</span>
                  </span>
                </div>
              </div>

              {/* Trip Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h5 className="font-medium text-gray-900 mb-3">Trip Information</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">{new Date(selectedBooking.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Departure:</span>
                      <span className="font-medium">{selectedBooking.departureTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Arrival:</span>
                      <span className="font-medium">{selectedBooking.arrivalTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Vehicle:</span>
                      <span className="font-medium">{selectedBooking.vehicleId}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-gray-900 mb-3">Booking Information</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Passengers:</span>
                      <span className="font-medium">{selectedBooking.passengers}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Seats:</span>
                      <span className="font-medium">{selectedBooking.seatNumbers.join(', ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Booked on:</span>
                      <span className="font-medium">{new Date(selectedBooking.bookingDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment:</span>
                      <span className="font-medium">{selectedBooking.paymentMethod}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Amount */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-medium text-gray-900">Total Amount</span>
                  <span className="text-2xl font-bold text-blue-600">
                    ₦{selectedBooking.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-3">
                {selectedBooking.status === 'confirmed' && (
                  <button
                    onClick={() => handleDownloadTicket(selectedBooking)}
                    className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Ticket</span>
                  </button>
                )}
                {(selectedBooking.status === 'confirmed' || selectedBooking.status === 'pending') && (
                  <button
                    onClick={() => handleCancelBooking(selectedBooking.id)}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2"
                  >
                    <X className="h-4 w-4" />
                    <span>Cancel Booking</span>
                  </button>
                )}
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
