'use client';

import { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Calendar, 
  DollarSign,
  Users,
  Bus,
  MapPin,
  Filter,
  FileText
} from 'lucide-react';

interface ReportData {
  period: string;
  revenue: number;
  bookings: number;
  passengers: number;
  occupancyRate: number;
}

export function ReportsAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [selectedReport, setSelectedReport] = useState('overview');

  const mockRevenueData: ReportData[] = [
    { period: 'Jan 2024', revenue: 2450000, bookings: 1247, passengers: 3890, occupancyRate: 78 },
    { period: 'Feb 2024', revenue: 2680000, bookings: 1356, passengers: 4120, occupancyRate: 82 },
    { period: 'Mar 2024', revenue: 2890000, bookings: 1489, passengers: 4567, occupancyRate: 85 },
    { period: 'Apr 2024', revenue: 2750000, bookings: 1398, passengers: 4234, occupancyRate: 79 },
    { period: 'May 2024', revenue: 3120000, bookings: 1567, passengers: 4890, occupancyRate: 88 },
    { period: 'Jun 2024', revenue: 3350000, bookings: 1689, passengers: 5234, occupancyRate: 91 }
  ];

  const routePerformance = [
    { route: 'Lagos → Abuja', bookings: 456, revenue: 3876000, occupancy: 89 },
    { route: 'Kano → Kaduna', bookings: 234, revenue: 819000, occupancy: 76 },
    { route: 'Port Harcourt → Owerri', bookings: 189, revenue: 472500, occupancy: 68 },
    { route: 'Ibadan → Osogbo', bookings: 167, revenue: 334000, occupancy: 72 },
    { route: 'Abuja → Kano', bookings: 145, revenue: 1232500, occupancy: 65 }
  ];

  const vehiclePerformance = [
    { vehicle: 'VH001', trips: 89, revenue: 756500, utilization: 92 },
    { vehicle: 'VH002', trips: 76, revenue: 646000, utilization: 87 },
    { vehicle: 'VH003', trips: 45, revenue: 112500, utilization: 52 },
    { vehicle: 'VH004', trips: 67, revenue: 134000, utilization: 78 },
    { vehicle: 'VH005', trips: 82, revenue: 697000, utilization: 89 }
  ];

  const totalRevenue = mockRevenueData.reduce((sum, data) => sum + data.revenue, 0);
  const totalBookings = mockRevenueData.reduce((sum, data) => sum + data.bookings, 0);
  const totalPassengers = mockRevenueData.reduce((sum, data) => sum + data.passengers, 0);
  const avgOccupancy = Math.round(mockRevenueData.reduce((sum, data) => sum + data.occupancyRate, 0) / mockRevenueData.length);

  const renderOverviewReport = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600">₦{totalRevenue.toLocaleString()}</p>
              <p className="text-sm text-green-600">+12% from last period</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Bookings</p>
              <p className="text-2xl font-bold text-blue-600">{totalBookings.toLocaleString()}</p>
              <p className="text-sm text-blue-600">+8% from last period</p>
            </div>
            <FileText className="h-8 w-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Passengers</p>
              <p className="text-2xl font-bold text-purple-600">{totalPassengers.toLocaleString()}</p>
              <p className="text-sm text-purple-600">+15% from last period</p>
            </div>
            <Users className="h-8 w-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Occupancy</p>
              <p className="text-2xl font-bold text-orange-600">{avgOccupancy}%</p>
              <p className="text-sm text-orange-600">+3% from last period</p>
            </div>
            <TrendingUp className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>

      {/* Revenue Trend Chart */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500">Revenue Chart Visualization</p>
            <p className="text-sm text-gray-400">Interactive chart would be displayed here</p>
          </div>
        </div>
      </div>

      {/* Performance Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Route Performance */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Routes</h3>
          <div className="space-y-3">
            {routePerformance.slice(0, 5).map((route, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-4 w-4 text-gray-500" />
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

        {/* Vehicle Performance */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Performance</h3>
          <div className="space-y-3">
            {vehiclePerformance.slice(0, 5).map((vehicle, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Bus className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="font-medium text-gray-900">{vehicle.vehicle}</p>
                    <p className="text-sm text-gray-600">{vehicle.trips} trips</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">₦{vehicle.revenue.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">{vehicle.utilization}% utilization</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderSalesReport = () => (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales Report</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Bookings</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Passengers</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Occupancy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {mockRevenueData.map((data, index) => (
              <tr key={index}>
                <td className="px-4 py-2 text-sm font-medium text-gray-900">{data.period}</td>
                <td className="px-4 py-2 text-sm text-gray-900">₦{data.revenue.toLocaleString()}</td>
                <td className="px-4 py-2 text-sm text-gray-900">{data.bookings}</td>
                <td className="px-4 py-2 text-sm text-gray-900">{data.passengers}</td>
                <td className="px-4 py-2 text-sm text-gray-900">{data.occupancyRate}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderPerformanceReport = () => (
    <div className="space-y-6">
      {/* Route Performance */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Route Performance Analysis</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Route</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Bookings</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Occupancy</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {routePerformance.map((route, index) => (
                <tr key={index}>
                  <td className="px-4 py-2 text-sm font-medium text-gray-900">{route.route}</td>
                  <td className="px-4 py-2 text-sm text-gray-900">{route.bookings}</td>
                  <td className="px-4 py-2 text-sm text-gray-900">₦{route.revenue.toLocaleString()}</td>
                  <td className="px-4 py-2 text-sm text-gray-900">{route.occupancy}%</td>
                  <td className="px-4 py-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      route.occupancy >= 80 ? 'bg-green-100 text-green-800' :
                      route.occupancy >= 60 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {route.occupancy >= 80 ? 'Excellent' :
                       route.occupancy >= 60 ? 'Good' : 'Needs Improvement'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vehicle Performance */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Vehicle Utilization Report</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Vehicle</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Trips</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Utilization</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {vehiclePerformance.map((vehicle, index) => (
                <tr key={index}>
                  <td className="px-4 py-2 text-sm font-medium text-gray-900">{vehicle.vehicle}</td>
                  <td className="px-4 py-2 text-sm text-gray-900">{vehicle.trips}</td>
                  <td className="px-4 py-2 text-sm text-gray-900">₦{vehicle.revenue.toLocaleString()}</td>
                  <td className="px-4 py-2 text-sm text-gray-900">{vehicle.utilization}%</td>
                  <td className="px-4 py-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      vehicle.utilization >= 85 ? 'bg-green-100 text-green-800' :
                      vehicle.utilization >= 70 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {vehicle.utilization >= 85 ? 'High' :
                       vehicle.utilization >= 70 ? 'Medium' : 'Low'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
          <p className="text-gray-600">Comprehensive business intelligence and performance metrics</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Download className="h-4 w-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={selectedReport}
              onChange={(e) => setSelectedReport(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="overview">Overview</option>
              <option value="sales">Sales Report</option>
              <option value="performance">Performance Report</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="date"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <span className="text-gray-500">to</span>
            <input
              type="date"
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Report Content */}
      {selectedReport === 'overview' && renderOverviewReport()}
      {selectedReport === 'sales' && renderSalesReport()}
      {selectedReport === 'performance' && renderPerformanceReport()}

      {/* Export Options */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Options</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <FileText className="h-8 w-8 text-blue-600 mb-2" />
            <span className="text-sm font-medium">PDF Report</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <FileText className="h-8 w-8 text-green-600 mb-2" />
            <span className="text-sm font-medium">Excel Export</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <BarChart3 className="h-8 w-8 text-purple-600 mb-2" />
            <span className="text-sm font-medium">Chart Export</span>
          </button>
          <button className="flex flex-col items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="h-8 w-8 text-orange-600 mb-2" />
            <span className="text-sm font-medium">Raw Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
