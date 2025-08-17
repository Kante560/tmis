'use client';

import { useState } from 'react';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  Users, 
  CreditCard,
  ArrowRight,
  Bus,
  Search
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'passenger' | 'driver';
}

interface Trip {
  id: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  totalSeats: number;
  vehicleId: string;
  duration: string;
}

interface TicketBookingProps {
  user: User;
}

export function TicketBooking({ user }: TicketBookingProps) {
  const [searchForm, setSearchForm] = useState({
    origin: '',
    destination: '',
    date: '',
    passengers: 1
  });

  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [showPayment, setShowPayment] = useState(false);

  const mockTrips: Trip[] = [
    {
      id: 'TR001',
      origin: 'Lagos',
      destination: 'Abuja',
      departureTime: '06:00',
      arrivalTime: '14:30',
      price: 8500,
      availableSeats: 12,
      totalSeats: 50,
      vehicleId: 'VH001',
      duration: '8h 30m'
    },
    {
      id: 'TR002',
      origin: 'Lagos',
      destination: 'Abuja',
      departureTime: '14:00',
      arrivalTime: '22:30',
      price: 8500,
      availableSeats: 8,
      totalSeats: 50,
      vehicleId: 'VH002',
      duration: '8h 30m'
    },
    {
      id: 'TR003',
      origin: 'Lagos',
      destination: 'Abuja',
      departureTime: '20:00',
      arrivalTime: '04:30',
      price: 7500,
      availableSeats: 25,
      totalSeats: 45,
      vehicleId: 'VH003',
      duration: '8h 30m'
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, this would search for trips
    console.log('Searching for trips:', searchForm);
  };

  const handleSeatSelection = (seatNumber: number) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatNumber));
    } else if (selectedSeats.length < searchForm.passengers) {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const generateSeatLayout = (totalSeats: number, availableSeats: number) => {
    const seats = [];
    const occupiedSeats = totalSeats - availableSeats;
    
    for (let i = 1; i <= totalSeats; i++) {
      const isOccupied = i <= occupiedSeats;
      const isSelected = selectedSeats.includes(i);
      
      seats.push(
        <button
          key={i}
          onClick={() => !isOccupied && handleSeatSelection(i)}
          disabled={isOccupied}
          className={`w-8 h-8 rounded text-xs font-medium transition-colors ${
            isOccupied 
              ? 'bg-red-200 text-red-800 cursor-not-allowed' 
              : isSelected
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {i}
        </button>
      );
    }
    
    return seats;
  };

  if (showPayment && selectedTrip) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Payment Details</h2>
          
          {/* Booking Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Booking Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Route:</span>
                <span className="font-medium">{selectedTrip.origin} → {selectedTrip.destination}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date & Time:</span>
                <span className="font-medium">{searchForm.date} at {selectedTrip.departureTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Seats:</span>
                <span className="font-medium">{selectedSeats.join(', ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Passengers:</span>
                <span className="font-medium">{selectedSeats.length}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                <span>Total:</span>
                <span>₦{(selectedTrip.price * selectedSeats.length).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                <input
                  type="text"
                  placeholder="123"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setShowPayment(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center space-x-2"
              >
                <CreditCard className="h-4 w-4" />
                <span>Pay ₦{(selectedTrip.price * selectedSeats.length).toLocaleString()}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  if (selectedTrip) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Select Seats</h2>
            <button
              onClick={() => setSelectedTrip(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ← Back to trips
            </button>
          </div>

          {/* Trip Info */}
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Bus className="h-6 w-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-blue-900">
                    {selectedTrip.origin} → {selectedTrip.destination}
                  </p>
                  <p className="text-blue-700 text-sm">
                    {selectedTrip.departureTime} - {selectedTrip.arrivalTime} ({selectedTrip.duration})
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-blue-900">₦{selectedTrip.price.toLocaleString()}</p>
                <p className="text-blue-700 text-sm">per seat</p>
              </div>
            </div>
          </div>

          {/* Seat Selection */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Select Your Seats</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-4 gap-2 mb-4">
                  {generateSeatLayout(selectedTrip.totalSeats, selectedTrip.availableSeats)}
                </div>
                
                <div className="flex items-center space-x-4 text-xs">
                  <div className="flex items-center space-x-1">
                    <div className="w-4 h-4 bg-gray-200 rounded"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-4 h-4 bg-blue-600 rounded"></div>
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className="w-4 h-4 bg-red-200 rounded"></div>
                    <span>Occupied</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Selected Seats:</span>
                    <span className="font-medium">
                      {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Passengers:</span>
                    <span className="font-medium">{searchForm.passengers}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price per seat:</span>
                    <span className="font-medium">₦{selectedTrip.price.toLocaleString()}</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total:</span>
                      <span>₦{(selectedTrip.price * selectedSeats.length).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowPayment(true)}
                  disabled={selectedSeats.length !== searchForm.passengers}
                  className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {selectedSeats.length === searchForm.passengers 
                    ? 'Proceed to Payment' 
                    : `Select ${searchForm.passengers - selectedSeats.length} more seat(s)`
                  }
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Search Form */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Book Your Ticket</h2>
        
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <select
                  value={searchForm.origin}
                  onChange={(e) => setSearchForm({...searchForm, origin: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                  required
                >
                  <option value="">Select origin</option>
                  <option value="Lagos">Lagos</option>
                  <option value="Abuja">Abuja</option>
                  <option value="Kano">Kano</option>
                  <option value="Port Harcourt">Port Harcourt</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <select
                  value={searchForm.destination}
                  onChange={(e) => setSearchForm({...searchForm, destination: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                  required
                >
                  <option value="">Select destination</option>
                  <option value="Lagos">Lagos</option>
                  <option value="Abuja">Abuja</option>
                  <option value="Kano">Kano</option>
                  <option value="Port Harcourt">Port Harcourt</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="date"
                  value={searchForm.date}
                  onChange={(e) => setSearchForm({...searchForm, date: e.target.value})}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Passengers</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <select
                  value={searchForm.passengers}
                  onChange={(e) => setSearchForm({...searchForm, passengers: parseInt(e.target.value)})}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  {[1,2,3,4,5,6].map(num => (
                    <option key={num} value={num}>{num} passenger{num > 1 ? '&apos;s' : ''}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full md:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Search className="h-4 w-4" />
            <span>Search Trips</span>
          </button>
        </form>
      </div>

      {/* Available Trips */}
      {searchForm.origin && searchForm.destination && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Available Trips: {searchForm.origin} → {searchForm.destination}
          </h3>
          
          <div className="space-y-4">
            {mockTrips.map((trip) => (
              <div key={trip.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Bus className="h-6 w-6 text-gray-600" />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900">{trip.departureTime}</span>
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                        <span className="font-medium text-gray-900">{trip.arrivalTime}</span>
                        <span className="text-sm text-gray-500">({trip.duration})</span>
                      </div>
                      <p className="text-sm text-gray-600">Vehicle: {trip.vehicleId}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Available Seats</p>
                      <p className="font-semibold text-gray-900">{trip.availableSeats}/{trip.totalSeats}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Price</p>
                      <p className="font-bold text-blue-600">₦{trip.price.toLocaleString()}</p>
                    </div>
                    <button
                      onClick={() => setSelectedTrip(trip)}
                      disabled={trip.availableSeats < searchForm.passengers}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    >
                      Select
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
