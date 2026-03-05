import { Role } from './common';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
}

export interface DoctorUser extends User {
  role: 'doctor';
  specialty: string;
  department: string;
  npi: string;
}

export interface FrontDeskUser extends User {
  role: 'frontdesk';
  department: string;
}
