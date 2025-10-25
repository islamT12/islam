import { MapPin, Facebook, Instagram } from 'lucide-react';
import { HotelInfo } from '../lib/supabase';

interface HeroSectionProps {
  hotelInfo: HotelInfo | null;
}

export default function HeroSection({ hotelInfo }: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-blue-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Welcome to {hotelInfo?.name || 'Our Hotel'}
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              Experience luxury and comfort in the heart of Algeria. Your perfect stay awaits.
            </p>

            <div className="flex flex-col space-y-3 mb-6">
              {hotelInfo?.google_maps_url && (
                <a
                  href={hotelInfo.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
                >
                  <MapPin className="w-5 h-5" />
                  <span>View on Google Maps</span>
                </a>
              )}

              <div className="flex items-center space-x-4">
                {hotelInfo?.facebook && (
                  <a
                    href={hotelInfo.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
                  >
                    <Facebook className="w-5 h-5" />
                    <span>Facebook</span>
                  </a>
                )}
                {hotelInfo?.instagram && (
                  <a
                    href={hotelInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
                  >
                    <Instagram className="w-5 h-5" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Hotel exterior"
              className="rounded-lg shadow-lg w-full h-48 object-cover"
            />
            <img
              src="https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Hotel lobby"
              className="rounded-lg shadow-lg w-full h-48 object-cover mt-8"
            />
            <img
              src="https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Hotel room"
              className="rounded-lg shadow-lg w-full h-48 object-cover -mt-8"
            />
            <img
              src="https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Hotel restaurant"
              className="rounded-lg shadow-lg w-full h-48 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
