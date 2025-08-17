'use client';

import { useState } from 'react';
import { 
  MapPin, 
  Navigation, 
  Clock, 
  Users, 
  AlertTriangle,
  CheckCircle,
  Pause,
  Play,
  RefreshCw
} from 'lucide-react';

interface Vehicle {
  id: string;
  route: string;
  driver: string;
  status: 'active' | 'idle' | 'maintenance' | 'offline';
  location: string;
  passengers: number;
  capacity: number;
  speed: number;
  eta: string;
  lastUpdate: string;
  coordinates: { lat: number; lng: number };
}

export function FleetTracking() {
  const [vehicles] = useState<Vehicle[]>([
    {
      id: 'VH001',
      route: 'Lagos → Abuja',
      driver: 'Ahmed Ali',
      status: 'active',
      location: 'Ibadan (En Route)',
      passengers: 42,
      capacity: 50,
      speed: 85,
      eta: '6h 15m',
      lastUpdate: '2 mins ago',
      coordinates: { lat: 7.3775, lng: 3.9470 }
    },
    {
      id: 'VH002',
      route: 'Kano → Kaduna',
      driver: 'Bola Adebayo',
      status: 'active',
      location: 'Zaria (En Route)',
      passengers: 38,
      capacity: 45,
      speed: 70,
      eta: '1h 30m',
      lastUpdate: '1 min ago',
      coordinates: { lat: 11.0804, lng: 7.7076 }
    },
    {
      id: 'VH003',
      route: 'Port Harcourt → Owerri',
      driver: 'Chidi Okafor',
      status: 'maintenance',
      location: 'Port Harcourt Terminal',
      passengers: 0,
      capacity: 48,
      speed: 0,
      eta: 'N/A',
      lastUpdate: '45 mins ago',
      coordinates: { lat: 4.8156, lng: 7.0498 }
    },
    {
      id: 'VH004',
      route: 'Ibadan → Osogbo',
      driver: 'Fatima Yusuf',
      status: 'idle',
      location: 'Osogbo Terminal',
      passengers: 0,
      capacity: 40,
      speed: 0,
      eta: 'N/A',
      lastUpdate: '5 mins ago',
      coordinates: { lat: 7.7667, lng: 4.5667 }
    },
    {
      id: 'VH005',
      route: 'Abuja → Kano',
      driver: 'Usman Garba',
      status: 'active',
      location: 'Kaduna (En Route)',
      passengers: 35,
      capacity: 50,
      speed: 90,
      eta: '3h 45m',
      lastUpdate: '3 mins ago',
      coordinates: { lat: 10.5264, lng: 7.4388 }
    }
  ]);

  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredVehicles = vehicles.filter(vehicle => 
    filterStatus === 'all' || vehicle.status === filterStatus
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'idle': return 'bg-yellow-100 text-yellow-800';
      case 'maintenance': return 'bg-red-100 text-red-800';
      case 'offline': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Play className="h-4 w-4" />;
      case 'idle': return <Pause className="h-4 w-4" />;
      case 'maintenance': return <AlertTriangle className="h-4 w-4" />;
      case 'offline': return <CheckCircle className="h-4 w-4" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Fleet Tracking</h2>
          <p className="text-gray-600">Real-time monitoring of your vehicle fleet</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <RefreshCw className="h-4 w-4" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Vehicles</p>
              <p className="text-2xl font-bold text-gray-900">{vehicles.length}</p>
            </div>
            <div className="bg-blue-100 p-2 rounded-full">
              <Navigation className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active</p>
              <p className="text-2xl font-bold text-green-600">
                {vehicles.filter(v => v.status === 'active').length}
              </p>
            </div>
            <div className="bg-green-100 p-2 rounded-full">
              <Play className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Idle</p>
              <p className="text-2xl font-bold text-yellow-600">
                {vehicles.filter(v => v.status === 'idle').length}
              </p>
            </div>
            <div className="bg-yellow-100 p-2 rounded-full">
              <Pause className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Maintenance</p>
              <p className="text-2xl font-bold text-red-600">
                {vehicles.filter(v => v.status === 'maintenance').length}
              </p>
            </div>
            <div className="bg-red-100 p-2 rounded-full">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vehicle List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-4 border-b border-gray-200">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Vehicles</h3>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="text-sm border border-gray-300 rounded px-2 py-1"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="idle">Idle</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="offline">Offline</option>
                </select>
              </div>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {filteredVehicles.map((vehicle) => (
                <div
                  key={vehicle.id}
                  onClick={() => setSelectedVehicle(vehicle)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedVehicle?.id === vehicle.id ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{vehicle.id}</span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(vehicle.status)}`}>
                      {getStatusIcon(vehicle.status)}
                      <span className="ml-1 capitalize">{vehicle.status}</span>
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{vehicle.route}</p>
                  <p className="text-xs text-gray-500">{vehicle.location}</p>
                  <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                    <span>{vehicle.passengers}/{vehicle.capacity} passengers</span>
                    <span>{vehicle.lastUpdate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Map and Details */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm">
            {/* Mock Map */}
            <div className="h-64 bg-gray-100 rounded-t-lg flex items-center justify-center border-b">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Interactive Map View</p>
                <p className="text-sm text-gray-400">
                  {selectedVehicle ? `Tracking ${selectedVehicle.id}` : 'Select a vehicle to track'}
                </p>
              </div>
            </div>

            {/* Vehicle Details */}
            {selectedVehicle && (
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Vehicle Details: {selectedVehicle.id}
                  </h3>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedVehicle.status)}`}>
                    {getStatusIcon(selectedVehicle.status)}
                    <span className="ml-1 capitalize">{selectedVehicle.status}</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Route Information</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Route:</span>
                          <span className="font-medium">{selectedVehicle.route}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Driver:</span>
                          <span className="font-medium">{selectedVehicle.driver}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Current Location:</span>
                          <span className="font-medium">{selectedVehicle.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">ETA:</span>
                          <span className="font-medium">{selectedVehicle.eta}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Vehicle Status</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Passengers:</span>
                          <span className="font-medium">{selectedVehicle.passengers}/{selectedVehicle.capacity}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Current Speed:</span>
                          <span className="font-medium">{selectedVehicle.speed} km/h</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Last Update:</span>
                          <span className="font-medium">{selectedVehicle.lastUpdate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Coordinates:</span>
                          <span className="font-medium text-xs">
                            {selectedVehicle.coordinates.lat.toFixed(4)}, {selectedVehicle.coordinates.lng.toFixed(4)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Occupancy Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Occupancy</span>
                    <span>{Math.round((selectedVehicle.passengers / selectedVehicle.capacity) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(selectedVehicle.passengers / selectedVehicle.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 mt-6">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                    <Navigation className="h-4 w-4" />
                    <span>Track Route</span>
                  </button>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>Contact Driver</span>
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>View History</span>
                  </button>
                </div>
              </div>
            )}

            {!selectedVehicle && (
              <div className="p-6 text-center text-gray-500">
                <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                <p>Select a vehicle from the list to view detailed tracking information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
