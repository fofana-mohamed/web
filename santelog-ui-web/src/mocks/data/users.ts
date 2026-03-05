import { User, DoctorUser, FrontDeskUser } from '../../models';

export const patients: User[] = [
  { id: 'usr-p1', firstName: 'Sarah', lastName: 'Johnson', email: 'sarah.johnson@email.com', role: 'patient', phone: '(555) 123-4567' },
  { id: 'usr-p2', firstName: 'Michael', lastName: 'Chen', email: 'michael.chen@email.com', role: 'patient', phone: '(555) 234-5678' },
  { id: 'usr-p3', firstName: 'Emily', lastName: 'Davis', email: 'emily.davis@email.com', role: 'patient', phone: '(555) 345-6789' },
];

export const doctors: DoctorUser[] = [
  { id: 'usr-d1', firstName: 'James', lastName: 'Wilson', email: 'j.wilson@santelog.com', role: 'doctor', phone: '(555) 901-0001', specialty: 'Internal Medicine', department: 'Primary Care', npi: '1234567890' },
  { id: 'usr-d2', firstName: 'Maria', lastName: 'Garcia', email: 'm.garcia@santelog.com', role: 'doctor', phone: '(555) 901-0002', specialty: 'Cardiology', department: 'Cardiology', npi: '0987654321' },
];

export const frontDeskStaff: FrontDeskUser[] = [
  { id: 'usr-f1', firstName: 'Lisa', lastName: 'Thompson', email: 'l.thompson@santelog.com', role: 'frontdesk', phone: '(555) 901-0010', department: 'Main Reception' },
  { id: 'usr-f2', firstName: 'Robert', lastName: 'Brown', email: 'r.brown@santelog.com', role: 'frontdesk', phone: '(555) 901-0011', department: 'Main Reception' },
];

export const allUsers: User[] = [...patients, ...doctors, ...frontDeskStaff];
