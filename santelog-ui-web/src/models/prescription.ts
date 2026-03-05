import { PrescriptionStatus } from './common';

export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  medication: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate: string;
  refillsRemaining: number;
  status: PrescriptionStatus;
  pharmacy: string;
  instructions: string;
}
