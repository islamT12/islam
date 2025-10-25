/*
  # Fix Admin Settings RLS Policies

  ## Changes
  - Drop existing restrictive RLS policies on admin_settings
  - Add policy to allow anonymous users to read admin_password_hash for login verification
  - Keep authenticated-only policies for updates

  ## Security Notes
  - Password verification requires public read access
  - Updates still require authentication
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Authenticated users can view admin settings" ON admin_settings;
DROP POLICY IF EXISTS "Authenticated users can manage admin settings" ON admin_settings;

-- Allow anyone to read admin settings for password verification
CREATE POLICY "Anyone can read admin settings for login"
  ON admin_settings FOR SELECT
  TO public
  USING (true);

-- Only authenticated users can update
CREATE POLICY "Authenticated users can update admin settings"
  ON admin_settings FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Update the default password to match case-sensitive "Islam"
UPDATE admin_settings SET admin_password_hash = 'Islam' WHERE admin_password_hash = 'islam';
