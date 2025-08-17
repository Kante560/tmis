'use client';

import { useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'passenger' | 'driver';
}

interface DashboardProps {
  user: User;
}

export function SimpleDashboard({ user }: DashboardProps) {
  const stats = [
    { title: 'Total Bookings', value: '1,247', change: '+12%', icon: '👥', color: 'bg-blue-500' },
    { title: 'Active Vehicles', value: '48', change: '+2', icon: '🚌', color: 'bg-green-500' },
    { title: 'Revenue Today', value: '₦12,450', change: '+8%', icon: '💰', color: 'bg-yellow-500' },
    { title: 'Occupancy Rate', value: '78%', change: '+5%', icon: '📈', color: 'bg-purple-500' }
  ];

  const recentBookings = [
    { id: 'BK001', passenger: 'John Doe', route: 'Lagos → Abuja', time: '2 mins ago', status: 'confirmed' },
    { id: 'BK002', passenger: 'Jane Smith', route: 'Kano → Kaduna', time: '5 mins ago', status: 'pending' },
    { id: 'BK003', passenger: 'Mike Johnson', route: 'Port Harcourt → Owerri', time: '8 mins ago', status: 'confirmed' }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, {user.name}!</h2>
        <p className="text-gray-600">Here&apos;s what&apos;s happening with your transport system today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-green-600">{stat.change} from yesterday</p>
              </div>
              <div className={`${stat.color} p-3 rounded-full text-white text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Bookings</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentBookings.map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-lg">
                    👤
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{booking.passenger}</p>
                    <p className="text-sm text-gray-600">{booking.route}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                    booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {booking.status}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{booking.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <span className="text-3xl text-blue-600 mb-2">🚌</span>
            <span className="text-sm font-medium text-blue-900">Add Vehicle</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <span className="text-3xl text-green-600 mb-2">📍</span>
            <span className="text-sm font-medium text-green-900">New Route</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors">
            <span className="text-3xl text-yellow-600 mb-2">📅</span>
            <span className="text-sm font-medium text-yellow-900">Schedule Trip</span>
          </button>
          <button className="flex flex-col items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
            <span className="text-3xl text-purple-600 mb-2">📈</span>
            <span className="text-sm font-medium text-purple-900">View Reports</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function SimpleRoutes() {
  const [routes] = useState([
    { id: 'RT001', origin: 'Lagos', destination: 'Abuja', distance: '756 km', price: 8500, status: 'active' },
    { id: 'RT002', origin: 'Kano', destination: 'Kaduna', distance: '210 km', price: 3500, status: 'active' },
    { id: 'RT003', origin: 'Port Harcourt', destination: 'Owerri', distance: '108 km', price: 2500, status: 'inactive' }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Route Management</h2>
          <p className="text-gray-600">Manage routes and schedules</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          ➕ Add Route
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Route</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Distance</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {routes.map((route) => (
              <tr key={route.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className="mr-2">📍</span>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{route.origin} → {route.destination}</div>
                      <div className="text-sm text-gray-500">{route.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{route.distance}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₦{route.price.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    route.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {route.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-3">✏️</button>
                  <button className="text-red-600 hover:text-red-900">🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SimpleBooking({ user }: { user: User }) {
  const [searchForm, setSearchForm] = useState({
    origin: '',
    destination: '',
    date: '',
    passengers: 1
  });

  const trips = [
    { id: 'TR001', origin: 'Lagos', destination: 'Abuja', time: '06:00 - 14:30', price: 8500, seats: 12 },
    { id: 'TR002', origin: 'Lagos', destination: 'Abuja', time: '14:00 - 22:30', price: 8500, seats: 8 },
    { id: 'TR003', origin: 'Lagos', destination: 'Abuja', time: '20:00 - 04:30', price: 7500, seats: 25 }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Book Your Ticket</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option value="">Select origin</option>
              <option value="Lagos">Lagos</option>
              <option value="Abuja">Abuja</option>
              <option value="Kano">Kano</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option value="">Select destination</option>
              <option value="Lagos">Lagos</option>
              <option value="Abuja">Abuja</option>
              <option value="Kano">Kano</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Passengers</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
              <option value="1">1 passenger</option>
              <option value="2">2 passengers</option>
              <option value="3">3 passengers</option>
            </select>
          </div>
        </div>

        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          🔍 Search Trips
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Trips</h3>
        <div className="space-y-4">
          {trips.map((trip) => (
            <div key={trip.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-2xl">🚌</span>
                  <div>
                    <div className="font-medium text-gray-900">{trip.origin} → {trip.destination}</div>
                    <div className="text-sm text-gray-600">{trip.time}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Available Seats</p>
                    <p className="font-semibold text-gray-900">{trip.seats}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Price</p>
                    <p className="font-bold text-blue-600">₦{trip.price.toLocaleString()}</p>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Select
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SimpleTracking() {
  const vehicles = [
    { id: 'VH001', route: 'Lagos → Abuja', driver: 'Ahmed Ali', status: 'active', location: 'Ibadan', passengers: 42, capacity: 50 },
    { id: 'VH002', route: 'Kano → Kaduna', driver: 'Bola Adebayo', status: 'active', location: 'Zaria', passengers: 38, capacity: 45 },
    { id: 'VH003', route: 'Port Harcourt → Owerri', driver: 'Chidi Okafor', status: 'maintenance', location: 'Terminal', passengers: 0, capacity: 48 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Fleet Tracking</h2>
          <p className="text-gray-600">Real-time monitoring of your vehicle fleet</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Vehicles</p>
              <p className="text-2xl font-bold text-gray-900">{vehicles.length}</p>
            </div>
            <span className="text-2xl">🚛</span>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-bold text-green-600">{vehicles.filter(v => v.status === 'active').length}</p>
            </div>
            <span className="text-2xl">✅</span>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Maintenance</p>
              <p className="text-2xl font-bold text-yellow-600">{vehicles.filter(v => v.status === 'maintenance').length}</p>
            </div>
            <span className="text-2xl">🔧</span>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Capacity</p>
              <p className="text-2xl font-bold text-purple-600">{vehicles.reduce((sum, v) => sum + v.capacity, 0)}</p>
            </div>
            <span className="text-2xl">👥</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Status</h3>
        <div className="space-y-4">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">🚌</span>
                  <div>
                    <p className="font-medium text-gray-900">{vehicle.id} - {vehicle.route}</p>
                    <p className="text-sm text-gray-600">Driver: {vehicle.driver}</p>
                    <p className="text-sm text-gray-600">Location: {vehicle.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    vehicle.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {vehicle.status}
                  </span>
                  <p className="text-sm text-gray-600 mt-1">{vehicle.passengers}/{vehicle.capacity} passengers</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function SimpleReports() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
          <p className="text-gray-600">Business intelligence and performance metrics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">₦2,450,000</p>
              <p className="text-sm text-green-600">+12% from last month</p>
            </div>
            <span className="text-3xl">💰</span>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Bookings</p>
              <p className="text-2xl font-bold text-blue-600">8,247</p>
              <p className="text-sm text-blue-600">+8% from last month</p>
            </div>
            <span className="text-3xl">📋</span>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Passengers</p>
              <p className="text-2xl font-bold text-purple-600">25,890</p>
              <p className="text-sm text-purple-600">+15% from last month</p>
            </div>
            <span className="text-3xl">👥</span>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Occupancy</p>
              <p className="text-2xl font-bold text-orange-600">78%</p>
              <p className="text-sm text-orange-600">+3% from last month</p>
            </div>
            <span className="text-3xl">📈</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Routes Performance</h3>
        <div className="space-y-3">
          {[
            { route: 'Lagos → Abuja', bookings: 456, revenue: 3876000, occupancy: 89 },
            { route: 'Kano → Kaduna', bookings: 234, revenue: 819000, occupancy: 76 },
            { route: 'Port Harcourt → Owerri', bookings: 189, revenue: 472500, occupancy: 68 }
          ].map((route, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-lg">📍</span>
                <div>
                  <p className="font-medium text-gray-900">{route.route}</p>
                  <p className="text-sm text-gray-600">{route.bookings} bookings</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">₦{route.revenue.toLocaleString()}</p>
                <p className="text-sm text-gray-600">{route.occupancy}% occupancy</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
