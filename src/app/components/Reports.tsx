'use client';

export function Reports() {
  const topRoutes = [
    { route: 'Lagos → Abuja', bookings: 456, revenue: 3876000, occupancy: 89 },
    { route: 'Kano → Kaduna', bookings: 234, revenue: 819000, occupancy: 76 },
    { route: 'Port Harcourt → Owerri', bookings: 189, revenue: 472500, occupancy: 68 }
  ];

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
          {topRoutes.map((route, index) => (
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
