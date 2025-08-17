'use client';

import { useState } from 'react';

export function Tracking() {
  const [vehicles] = useState([
    { id: 'VH001', route: 'Lagos → Abuja', driver: 'Ahmed Ali', status: 'active', location: 'Ibadan', passengers: 42, capacity: 50 },
    { id: 'VH002', route: 'Kano → Kaduna', driver: 'Bola Adebayo', status: 'active', location: 'Zaria', passengers: 38, capacity: 45 },
    { id: 'VH003', route: 'Port Harcourt → Owerri', driver: 'Chidi Okafor', status: 'maintenance', location: 'Terminal', passengers: 0, capacity: 48 }
  ]);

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
