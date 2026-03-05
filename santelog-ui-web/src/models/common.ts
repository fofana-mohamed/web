export type Role = 'patient' | 'doctor' | 'frontdesk';

export type AppointmentStatus = 'scheduled' | 'checked-in' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';

export type MessageStatus = 'sent' | 'delivered' | 'read';

export type PrescriptionStatus = 'active' | 'expired' | 'refill-requested' | 'refill-approved' | 'discontinued';

export type CheckInStatus = 'waiting' | 'checked-in' | 'in-room' | 'with-doctor' | 'check-out' | 'completed';

export type PaymentStatus = 'pending' | 'paid' | 'overdue';

export type PaymentType = 'service' | 'no-show-penalty';

export type RecordCategory = 'lab-results' | 'imaging' | 'immunizations' | 'allergies' | 'vitals' | 'procedures';

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface TimeSlot {
  start: string;
  end: string;
}
