import { supabase } from './supabase';

const ADMIN_SESSION_KEY = 'hotel_admin_session';

export const verifyAdminPassword = async (password: string): Promise<boolean> => {
  try {
    const { data, error } = await supabase
      .from('admin_settings')
      .select('admin_password_hash')
      .limit(1)
      .maybeSingle();

    if (error || !data) {
      return false;
    }

    return data.admin_password_hash === password;
  } catch (error) {
    console.error('Error verifying admin password:', error);
    return false;
  }
};

export const setAdminSession = (): void => {
  sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
};

export const clearAdminSession = (): void => {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
};

export const isAdminLoggedIn = (): boolean => {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
};

export const updateAdminPassword = async (newPassword: string): Promise<boolean> => {
  try {
    const { data: settings } = await supabase
      .from('admin_settings')
      .select('id')
      .limit(1)
      .maybeSingle();

    if (!settings) {
      return false;
    }

    const { error } = await supabase
      .from('admin_settings')
      .update({ admin_password_hash: newPassword, updated_at: new Date().toISOString() })
      .eq('id', settings.id);

    return !error;
  } catch (error) {
    console.error('Error updating admin password:', error);
    return false;
  }
};
