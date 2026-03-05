import { Address } from './common';

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface Insurance {
  provider: string;
  planName: string;
  memberId: string;
  groupNumber: string;
}

export interface Patient {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  phone: string;
  email: string;
  address: Address;
  emergencyContact: EmergencyContact;
  insurance: Insurance;
  primaryDoctorId: string;
  bloodType?: string;
  allergies: string[];
  conditions: string[];
  registeredDate: string;
}
