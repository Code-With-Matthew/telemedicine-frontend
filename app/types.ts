// Definisi bentuk data Dokter sesuai response API Laravel
export interface Doctor {
  id: number;
  user: {
    name: string;
  };
  specialization: string;
  experience_years: number;
  consultation_fee: string;
}

export interface Patient {
  id: number;
  user: {
    name: string;
  };
  gender: string;
}

export interface Appointment {
  id: number;
  appointment_date: string;
  notes: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  doctor?: {
    user: { name: string };
    specialization: string;
  };
  patient?: {
    user: { name: string };
    gender: string;
  };
}

export interface Medicine {
  id: number;
  product_name: string;
  info: {
    category: string;
    price_formatted: string;
    stock_left: number;
  };
  description: string;
}