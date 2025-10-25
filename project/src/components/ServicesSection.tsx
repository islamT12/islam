import { Wifi, Coffee, Dumbbell, Car, Utensils, Wind } from 'lucide-react';
import { HotelService } from '../lib/supabase';

interface ServicesSectionProps {
  services: HotelService[];
}

const iconMap: Record<string, any> = {
  wifi: Wifi,
  coffee: Coffee,
  gym: Dumbbell,
  parking: Car,
  restaurant: Utensils,
  ac: Wind,
};

export default function ServicesSection({ services }: ServicesSectionProps) {
  const getIcon = (iconUrl?: string) => {
    if (iconUrl && iconMap[iconUrl.toLowerCase()]) {
      const Icon = iconMap[iconUrl.toLowerCase()];
      return <Icon className="w-8 h-8" />;
    }
    return <Wifi className="w-8 h-8" />;
  };

  if (services.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Premium Services & Amenities
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience world-class facilities designed for your comfort and convenience
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col items-center p-6 bg-white rounded-xl hover:bg-blue-600 transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="text-blue-600 group-hover:text-white mb-4 transition-colors">
                {getIcon(service.icon_url)}
              </div>
              <h3 className="text-sm font-bold text-gray-900 group-hover:text-white text-center transition-colors">
                {service.title}
              </h3>
              {service.description && (
                <p className="text-xs text-gray-600 group-hover:text-blue-100 text-center mt-2 transition-colors">
                  {service.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
