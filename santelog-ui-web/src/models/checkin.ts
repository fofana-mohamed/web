import { CheckInStatus } from './common';

export interface CheckIn {
  id: string;
  appointmentId: string;
  patientId: string;
  status: CheckInStatus;
  arrivalTime?: string;
  checkInTime?: string;
  roomNumber?: string;
  notes?: string;
}
