import { AdditionalService } from '../lib/supabase';

interface AdditionalServicesSectionProps {
  services: AdditionalService[];
}

export default function AdditionalServicesSection({ services }: AdditionalServicesSectionProps) {
  if (services.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Additional Services
          </h2>
          <p className="text-lg text-gray-600">
            Enhance your stay with our premium services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              {service.image_url && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.image_url}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                {service.price_dzd && service.price_dzd > 0 && (
                  <div className="pt-4 border-t border-gray-200">
                    <span className="text-2xl font-bold text-blue-600">
                      {service.price_dzd.toLocaleString()} DZD
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
