import { createClient } from '@supabase/supabase-js';
import type { User, Incident, RightsGuide, TrustedContact } from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database schema types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: User;
        Insert: Omit<User, 'userId' | 'createdAt'>;
        Update: Partial<Omit<User, 'userId' | 'createdAt'>>;
      };
      incidents: {
        Row: Incident;
        Insert: Omit<Incident, 'incidentId'>;
        Update: Partial<Omit<Incident, 'incidentId'>>;
      };
      rights_guides: {
        Row: RightsGuide;
        Insert: Omit<RightsGuide, 'guideId'>;
        Update: Partial<Omit<RightsGuide, 'guideId'>>;
      };
      trusted_contacts: {
        Row: TrustedContact & { userId: string };
        Insert: Omit<TrustedContact, 'id'> & { userId: string };
        Update: Partial<Omit<TrustedContact, 'id'>>;
      };
    };
  };
}

// User operations
export const userService = {
  async create(userData: Database['public']['Tables']['users']['Insert']) {
    const { data, error } = await supabase
      .from('users')
      .insert(userData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getById(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('userId', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(userId: string, updates: Database['public']['Tables']['users']['Update']) {
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('userId', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(userId: string) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('userId', userId);
    
    if (error) throw error;
  }
};

// Incident operations
export const incidentService = {
  async create(incidentData: Database['public']['Tables']['incidents']['Insert']) {
    const { data, error } = await supabase
      .from('incidents')
      .insert(incidentData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getById(incidentId: string) {
    const { data, error } = await supabase
      .from('incidents')
      .select('*')
      .eq('incidentId', incidentId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getByUserId(userId: string) {
    const { data, error } = await supabase
      .from('incidents')
      .select('*')
      .eq('userId', userId)
      .order('timestamp', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async update(incidentId: string, updates: Database['public']['Tables']['incidents']['Update']) {
    const { data, error } = await supabase
      .from('incidents')
      .update(updates)
      .eq('incidentId', incidentId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(incidentId: string) {
    const { error } = await supabase
      .from('incidents')
      .delete()
      .eq('incidentId', incidentId);
    
    if (error) throw error;
  }
};

// Rights guide operations
export const rightsGuideService = {
  async getByState(state: string, language: 'en' | 'es' = 'en') {
    const { data, error } = await supabase
      .from('rights_guides')
      .select('*')
      .eq('state', state)
      .eq('language', language)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getAll(language: 'en' | 'es' = 'en') {
    const { data, error } = await supabase
      .from('rights_guides')
      .select('*')
      .eq('language', language)
      .order('state');
    
    if (error) throw error;
    return data;
  },

  async create(guideData: Database['public']['Tables']['rights_guides']['Insert']) {
    const { data, error } = await supabase
      .from('rights_guides')
      .insert(guideData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(guideId: string, updates: Database['public']['Tables']['rights_guides']['Update']) {
    const { data, error } = await supabase
      .from('rights_guides')
      .update(updates)
      .eq('guideId', guideId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  }
};

// Trusted contacts operations
export const trustedContactService = {
  async create(contactData: Database['public']['Tables']['trusted_contacts']['Insert']) {
    const { data, error } = await supabase
      .from('trusted_contacts')
      .insert(contactData)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getByUserId(userId: string) {
    const { data, error } = await supabase
      .from('trusted_contacts')
      .select('*')
      .eq('userId', userId)
      .order('name');
    
    if (error) throw error;
    return data;
  },

  async update(contactId: string, updates: Database['public']['Tables']['trusted_contacts']['Update']) {
    const { data, error } = await supabase
      .from('trusted_contacts')
      .update(updates)
      .eq('id', contactId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(contactId: string) {
    const { error } = await supabase
      .from('trusted_contacts')
      .delete()
      .eq('id', contactId);
    
    if (error) throw error;
  }
};

// File upload operations
export const storageService = {
  async uploadFile(bucket: string, path: string, file: File) {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(path, file);
    
    if (error) throw error;
    return data;
  },

  async getPublicUrl(bucket: string, path: string) {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(path);
    
    return data.publicUrl;
  },

  async deleteFile(bucket: string, path: string) {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path]);
    
    if (error) throw error;
  }
};

// Real-time subscriptions
export const subscriptionService = {
  subscribeToIncidents(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel('incidents')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'incidents',
          filter: `userId=eq.${userId}`
        },
        callback
      )
      .subscribe();
  },

  subscribeToUser(userId: string, callback: (payload: any) => void) {
    return supabase
      .channel('user')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'users',
          filter: `userId=eq.${userId}`
        },
        callback
      )
      .subscribe();
  }
};
