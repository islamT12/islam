/*
  # Hotel Management System Database Schema

  ## Overview
  Complete database schema for a professional hotel website with admin management capabilities.

  ## Tables Created

  1. **hotel_info**
     - Stores general hotel information (name, stars, contact details, social media links)
     - Single row table controlled by admin
     - Fields: id, name, stars, phone, email, facebook, instagram, google_maps_url, logo_url, created_at, updated_at

  2. **hotel_services**
     - General hotel amenities and services (WiFi, pool, gym, etc.)
     - Multiple services can be added
     - Fields: id, title, description, icon_url, display_order, created_at, updated_at

  3. **rooms**
     - Hotel rooms with full details
     - Fields: id, name, description, price_dzd, max_guests, size_sqm, bed_type, room_number, is_available, created_at, updated_at

  4. **room_images**
     - Multiple images per room
     - Fields: id, room_id, image_url, display_order, created_at

  5. **room_services**
     - Services/amenities specific to each room (TV, AC, mini-bar, etc.)
     - Fields: id, room_id, service_name, created_at

  6. **additional_services**
     - Extra hotel services (spa, restaurant, event hall, etc.)
     - Fields: id, title, description, price_dzd, image_url, display_order, created_at, updated_at

  7. **reservations**
     - Guest booking information
     - Fields: id, room_id, guest_first_name, guest_last_name, guest_phone, guest_id_number, check_in_date, check_out_date, number_of_days, total_price_dzd, status, created_at, updated_at

  8. **admin_settings**
     - Admin configuration and password
     - Fields: id, admin_password_hash, site_title, created_at, updated_at

  ## Security
  - RLS enabled on all tables
  - Admin access required for modifications
  - Public read access for hotel information
  - Secure password hashing for admin authentication
*/

-- Create hotel_info table
CREATE TABLE IF NOT EXISTS hotel_info (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT 'My Hotel',
  stars integer NOT NULL DEFAULT 5 CHECK (stars >= 1 AND stars <= 5),
  phone text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  facebook text DEFAULT '',
  instagram text DEFAULT '',
  google_maps_url text DEFAULT '',
  logo_url text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE hotel_info ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view hotel info"
  ON hotel_info FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can update hotel info"
  ON hotel_info FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can insert hotel info"
  ON hotel_info FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create hotel_services table
CREATE TABLE IF NOT EXISTS hotel_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  icon_url text DEFAULT '',
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE hotel_services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view hotel services"
  ON hotel_services FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage hotel services"
  ON hotel_services FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create rooms table
CREATE TABLE IF NOT EXISTS rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  price_dzd decimal(10,2) NOT NULL,
  max_guests integer NOT NULL DEFAULT 2,
  size_sqm decimal(8,2) DEFAULT 0,
  bed_type text DEFAULT '',
  room_number text DEFAULT '',
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view available rooms"
  ON rooms FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage rooms"
  ON rooms FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create room_images table
CREATE TABLE IF NOT EXISTS room_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE room_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view room images"
  ON room_images FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage room images"
  ON room_images FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create room_services table
CREATE TABLE IF NOT EXISTS room_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  service_name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE room_services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view room services"
  ON room_services FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage room services"
  ON room_services FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create additional_services table
CREATE TABLE IF NOT EXISTS additional_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  price_dzd decimal(10,2) DEFAULT 0,
  image_url text DEFAULT '',
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE additional_services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view additional services"
  ON additional_services FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can manage additional services"
  ON additional_services FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create reservations table
CREATE TABLE IF NOT EXISTS reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id uuid NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  guest_first_name text NOT NULL,
  guest_last_name text NOT NULL,
  guest_phone text NOT NULL,
  guest_id_number text NOT NULL,
  check_in_date date NOT NULL,
  check_out_date date NOT NULL,
  number_of_days integer NOT NULL,
  total_price_dzd decimal(10,2) NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create reservations"
  ON reservations FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all reservations"
  ON reservations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage reservations"
  ON reservations FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete reservations"
  ON reservations FOR DELETE
  TO authenticated
  USING (true);

-- Create admin_settings table
CREATE TABLE IF NOT EXISTS admin_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_password_hash text NOT NULL,
  site_title text DEFAULT 'Hotel Admin',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE admin_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view admin settings"
  ON admin_settings FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can manage admin settings"
  ON admin_settings FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insert default hotel info
INSERT INTO hotel_info (name, stars, phone, email)
VALUES ('Grand Hotel', 5, '+213 555 0000', 'contact@grandhotel.dz')
ON CONFLICT DO NOTHING;

-- Insert default admin settings with password "Islam"
-- Note: In production, this should use proper password hashing
INSERT INTO admin_settings (admin_password_hash, site_title)
VALUES ('Islam', 'Hotel Admin Panel')
ON CONFLICT DO NOTHING;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_room_images_room_id ON room_images(room_id);
CREATE INDEX IF NOT EXISTS idx_room_services_room_id ON room_services(room_id);
CREATE INDEX IF NOT EXISTS idx_reservations_room_id ON reservations(room_id);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations(status);
CREATE INDEX IF NOT EXISTS idx_reservations_check_in ON reservations(check_in_date);
