import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface HotelInfo {
  id: string;
  name: string;
  stars: number;
  phone: string;
  email: string;
  facebook?: string;
  instagram?: string;
  google_maps_url?: string;
  logo_url?: string;
  created_at: string;
  updated_at: string;
}

export interface HotelService {
  id: string;
  title: string;
  description?: string;
  icon_url?: string;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Room {
  id: string;
  name: string;
  description?: string;
  price_dzd: number;
  max_guests: number;
  size_sqm?: number;
  bed_type?: string;
  room_number?: string;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface RoomImage {
  id: string;
  room_id: string;
  image_url: string;
  display_order: number;
  created_at: string;
}

export interface RoomService {
  id: string;
  room_id: string;
  service_name: string;
  created_at: string;
}

export interface AdditionalService {
  id: string;
  title: string;
  description?: string;
  price_dzd?: number;
  image_url?: string;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface Reservation {
  id: string;
  room_id: string;
  guest_first_name: string;
  guest_last_name: string;
  guest_phone: string;
  guest_id_number: string;
  check_in_date: string;
  check_out_date: string;
  number_of_days: number;
  total_price_dzd: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  created_at: string;
  updated_at: string;
}

export interface AdminSettings {
  id: string;
  admin_password_hash: string;
  site_title: string;
  created_at: string;
  updated_at: string;
}
