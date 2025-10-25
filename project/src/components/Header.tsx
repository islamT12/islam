import { Star, Phone, Mail, MapPin } from 'lucide-react';
import { HotelInfo } from '../lib/supabase';

interface HeaderProps {
  hotelInfo: HotelInfo | null;
  onAdminClick: () => void;
}

export default function Header({ hotelInfo, onAdminClick }: HeaderProps) {
  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          <div className="flex items-center space-x-4">
            {hotelInfo?.logo_url && (
              <img
                src={hotelInfo.logo_url}
                alt={hotelInfo.name}
                className="h-14 w-14 object-contain"
              />
            )}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">{hotelInfo?.name || 'Hotel'}</h1>
              <div className="flex items-center space-x-1 mt-1">
                {[...Array(hotelInfo?.stars || 5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {hotelInfo?.phone && (
              <a href={`tel:${hotelInfo.phone}`} className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                <Phone className="w-5 h-5" />
                <span className="text-sm font-medium">{hotelInfo.phone}</span>
              </a>
            )}
            {hotelInfo?.email && (
              <a href={`mailto:${hotelInfo.email}`} className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                <Mail className="w-5 h-5" />
                <span className="text-sm font-medium">{hotelInfo.email}</span>
              </a>
            )}
            <button
              onClick={onAdminClick}
              className="px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-200 text-sm font-semibold shadow-md hover:shadow-lg"
            >
              Admin
            </button>
          </div>
        </div>

        <div className="md:hidden pb-4 flex items-center justify-between">
          <div className="flex flex-col space-y-2">
            {hotelInfo?.phone && (
              <a href={`tel:${hotelInfo.phone}`} className="flex items-center space-x-2 text-gray-700">
                <Phone className="w-4 h-4" />
                <span className="text-xs">{hotelInfo.phone}</span>
              </a>
            )}
            {hotelInfo?.email && (
              <a href={`mailto:${hotelInfo.email}`} className="flex items-center space-x-2 text-gray-700">
                <Mail className="w-4 h-4" />
                <span className="text-xs">{hotelInfo.email}</span>
              </a>
            )}
          </div>
          <button
            onClick={onAdminClick}
            className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-medium"
          >
            Admin
          </button>
        </div>
      </div>
    </header>
  );
}
