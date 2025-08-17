'use client';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'passenger' | 'driver';
}

interface AdminDashboardProps {
  user: User;
}

export function AdminDashboard({ user }: AdminDashboardProps) {
  const stats = [
    {
      title: 'Total Bookings',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: '👥',
      color: 'bg-blue-500'
    },
    {
      title: 'Active Vehicles',
      value: '48',
      change: '+2',
      trend: 'up',
      icon: '🚌',
      color: 'bg-green-500'
    },
    {
      title: 'Revenue Today',
      value: '₦12,450',
      change: '+8%',
      trend: 'up',
      icon: '💰',
      color: 'bg-yellow-500'
    },
    {
      title: 'Occupancy Rate',
      value: '78%',
      change: '+5%',
      trend: 'up',
      icon: '📈',
      color: 'bg-purple-500'
    }
  ];

  const recentBookings = [
    { id: 'BK001', passenger: 'John Doe', route: 'Lagos → Abuja', time: '2 mins ago', status: 'confirmed' },
    { id: 'BK002', passenger: 'Jane Smith', route: 'Kano → Kaduna', time: '5 mins ago', status: 'pending' },
    { id: 'BK003', passenger: 'Mike Johnson', route: 'Port Harcourt → Owerri', time: '8 mins ago', status: 'confirmed' },
    { id: 'BK004', passenger: 'Sarah Wilson', route: 'Ibadan → Osogbo', time: '12 mins ago', status: 'cancelled' },
  ];

  const fleetStatus = [
    { id: 'VH001', route: 'Lagos → Abuja', driver: 'Ahmed Ali', status: 'active', passengers: 42, capacity: 50 },
    { id: 'VH002', route: 'Kano → Kaduna', driver: 'Bola Adebayo', status: 'active', passengers: 38, capacity: 45 },
    { id: 'VH003', route: 'Port Harcourt → Owerri', driver: 'Chidi Okafor', status: 'maintenance', passengers: 0, capacity: 48 },
    { id: 'VH004', route: 'Ibadan → Osogbo', driver: 'Fatima Yusuf', status: 'active', passengers: 35, capacity: 40 },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome back, {user.name}!
        </h2>
        <p className="text-gray-600">Here&apos;s what&apos;s happening with your transport system today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} from yesterday
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-full text-white text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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

        {/* Fleet Status */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Fleet Status</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {fleetStatus.map((vehicle) => (
                <div key={vehicle.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">🚌</span>
                      <span className="font-medium text-gray-900">{vehicle.id}</span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        vehicle.status === 'active' ? 'bg-green-100 text-green-800' :
                        vehicle.status === 'maintenance' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {vehicle.status}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {vehicle.passengers}/{vehicle.capacity}
                      </p>
                      <p className="text-xs text-gray-500">passengers</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{vehicle.route}</p>
                  <p className="text-xs text-gray-500">Driver: {vehicle.driver}</p>
                  <div className="mt-2 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        vehicle.status === 'active' ? 'bg-blue-500' : 'bg-gray-400'
                      }`}
                      style={{ width: `${(vehicle.passengers / vehicle.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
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
