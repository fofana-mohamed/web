import { AppointmentStatus, TimeSlot } from './common';

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: TimeSlot;
  type: string;
  status: AppointmentStatus;
  reason: string;
  notes?: string;
  location: string;
}
