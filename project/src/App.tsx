import { useState, useEffect } from 'react';
import { supabase, HotelInfo, HotelService, HotelPhoto, Room, RoomImage, RoomService, AdditionalService } from './lib/supabase';
import { isAdminLoggedIn } from './lib/auth';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import RoomsSection from './components/RoomsSection';
import AdditionalServicesSection from './components/AdditionalServicesSection';
import Footer from './components/Footer';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';

interface RoomWithDetails extends Room {
  images: RoomImage[];
  services: RoomService[];
}

function App() {
  const [hotelInfo, setHotelInfo] = useState<HotelInfo | null>(null);
  const [hotelPhotos, setHotelPhotos] = useState<HotelPhoto[]>([]);
  const [hotelServices, setHotelServices] = useState<HotelService[]>([]);
  const [rooms, setRooms] = useState<RoomWithDetails[]>([]);
  const [additionalServices, setAdditionalServices] = useState<AdditionalService[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [hotelInfoData, photosData, servicesData, roomsData, additionalServicesData] = await Promise.all([
        supabase.from('hotel_info').select('*').limit(1).maybeSingle(),
        supabase.from('hotel_photos').select('*').order('display_order', { ascending: true }),
        supabase.from('hotel_services').select('*').order('display_order', { ascending: true }),
        supabase.from('rooms').select('*').order('created_at', { ascending: false }),
        supabase.from('additional_services').select('*').order('display_order', { ascending: true }),
      ]);

      if (hotelInfoData.data) {
        setHotelInfo(hotelInfoData.data);
      }

      setHotelPhotos(photosData.data || []);
      setHotelServices(servicesData.data || []);
      setAdditionalServices(additionalServicesData.data || []);

      const roomsWithDetails = await Promise.all(
        (roomsData.data || []).map(async (room) => {
          const [imagesData, servicesData] = await Promise.all([
            supabase.from('room_images').select('*').eq('room_id', room.id).order('display_order', { ascending: true }),
            supabase.from('room_services').select('*').eq('room_id', room.id),
          ]);

          return {
            ...room,
            images: imagesData.data || [],
            services: servicesData.data || [],
          };
        })
      );

      setRooms(roomsWithDetails);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminClick = () => {
    if (isAdminLoggedIn()) {
      setShowAdminDashboard(true);
    } else {
      setShowAdminLogin(true);
    }
  };

  const handleAdminLogin = () => {
    setShowAdminLogin(false);
    setShowAdminDashboard(true);
  };

  const handleAdminClose = () => {
    setShowAdminDashboard(false);
    loadData();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header hotelInfo={hotelInfo} onAdminClick={handleAdminClick} />
      <HeroSection hotelInfo={hotelInfo} photos={hotelPhotos} />
      <ServicesSection services={hotelServices} />
      <RoomsSection rooms={rooms} onBookingSuccess={loadData} />
      <AdditionalServicesSection services={additionalServices} />
      <Footer />

      {showAdminLogin && (
        <AdminLogin
          onLogin={handleAdminLogin}
          onClose={() => setShowAdminLogin(false)}
        />
      )}

      {showAdminDashboard && <AdminDashboard onClose={handleAdminClose} />}
    </div>
  );
}

export default App;
