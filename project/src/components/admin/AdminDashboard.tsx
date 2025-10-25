import { useState } from 'react';
import { X, Building, Briefcase, Bed, Calendar, Settings, LogOut } from 'lucide-react';
import { clearAdminSession } from '../../lib/auth';
import HotelInfoManager from './HotelInfoManager';
import ServicesManager from './ServicesManager';
import RoomsManager from './RoomsManager';
import ReservationsManager from './ReservationsManager';
import SettingsManager from './SettingsManager';

interface AdminDashboardProps {
  onClose: () => void;
}

type ActiveTab = 'info' | 'services' | 'rooms' | 'reservations' | 'settings';

export default function AdminDashboard({ onClose }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('info');

  const handleLogout = () => {
    clearAdminSession();
    onClose();
  };

  const tabs = [
    { id: 'info' as ActiveTab, label: 'Hotel Info', icon: Building },
    { id: 'services' as ActiveTab, label: 'Services', icon: Briefcase },
    { id: 'rooms' as ActiveTab, label: 'Rooms', icon: Bed },
    { id: 'reservations' as ActiveTab, label: 'Reservations', icon: Calendar },
    { id: 'settings' as ActiveTab, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-hidden flex flex-col">
      <div className="bg-blue-600 text-white px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Hotel Admin Panel</h1>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-blue-700 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <nav className="w-64 bg-gray-50 border-r border-gray-200 overflow-y-auto">
          <div className="p-4 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <main className="flex-1 overflow-y-auto bg-gray-100">
          <div className="p-6">
            {activeTab === 'info' && <HotelInfoManager />}
            {activeTab === 'services' && <ServicesManager />}
            {activeTab === 'rooms' && <RoomsManager />}
            {activeTab === 'reservations' && <ReservationsManager />}
            {activeTab === 'settings' && <SettingsManager />}
          </div>
        </main>
      </div>
    </div>
  );
}
