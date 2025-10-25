import { useState } from 'react';
import { Users, Maximize, Bed, Check } from 'lucide-react';
import { Room, RoomImage, RoomService } from '../lib/supabase';
import BookingModal from './BookingModal';

interface RoomWithDetails extends Room {
  images: RoomImage[];
  services: RoomService[];
}

interface RoomsSectionProps {
  rooms: RoomWithDetails[];
  onBookingSuccess: () => void;
}

export default function RoomsSection({ rooms, onBookingSuccess }: RoomsSectionProps) {
  const [selectedRoom, setSelectedRoom] = useState<RoomWithDetails | null>(null);

  if (rooms.length === 0) {
    return null;
  }

  return (
    <>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Luxury Accommodations
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our elegantly designed rooms crafted for ultimate comfort
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <div
                key={room.id}
                className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={
                      room.images[0]?.image_url ||
                      'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800'
                    }
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  {!room.is_available && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Not Available
                    </div>
                  )}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-1">{room.name}</h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-4 line-clamp-2">{room.description}</p>

                  <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{room.max_guests} Guests</span>
                    </div>
                    {room.size_sqm && (
                      <div className="flex items-center space-x-1">
                        <Maximize className="w-4 h-4" />
                        <span>{room.size_sqm} m²</span>
                      </div>
                    )}
                    {room.bed_type && (
                      <div className="flex items-center space-x-1">
                        <Bed className="w-4 h-4" />
                        <span>{room.bed_type}</span>
                      </div>
                    )}
                  </div>

                  {room.services.length > 0 && (
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-700 mb-2">Amenities:</p>
                      <div className="flex flex-wrap gap-2">
                        {room.services.slice(0, 3).map((service) => (
                          <span
                            key={service.id}
                            className="inline-flex items-center space-x-1 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded"
                          >
                            <Check className="w-3 h-3" />
                            <span>{service.service_name}</span>
                          </span>
                        ))}
                        {room.services.length > 3 && (
                          <span className="text-xs text-gray-500">
                            +{room.services.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div>
                      <span className="text-2xl font-bold text-blue-600">
                        {room.price_dzd.toLocaleString()} DZD
                      </span>
                      <span className="text-sm text-gray-600"> / night</span>
                    </div>
                    <button
                      onClick={() => setSelectedRoom(room)}
                      disabled={!room.is_available}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedRoom && (
        <BookingModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onSuccess={() => {
            setSelectedRoom(null);
            onBookingSuccess();
          }}
        />
      )}
    </>
  );
}
