import { Patient } from '../../models';
import { patientRecords } from '../data';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const getPatientByUserId = async (userId: string): Promise<Patient | undefined> => {
  await delay();
  return patientRecords.find((p) => p.userId === userId);
};

export const getPatientById = async (id: string): Promise<Patient | undefined> => {
  await delay();
  return patientRecords.find((p) => p.id === id);
};

export const getAllPatients = async (): Promise<Patient[]> => {
  await delay();
  return [...patientRecords];
};

export const searchPatients = async (query: string): Promise<Patient[]> => {
  await delay();
  const q = query.toLowerCase();
  return patientRecords.filter(
    (p) =>
      p.firstName.toLowerCase().includes(q) ||
      p.lastName.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      p.phone.includes(q)
  );
};

export const updatePatient = async (id: string, updates: Partial<Patient>): Promise<Patient> => {
  await delay();
  const idx = patientRecords.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error('Patient not found');
  Object.assign(patientRecords[idx], updates);
  return { ...patientRecords[idx] };
};

export const registerPatient = async (patient: Omit<Patient, 'id'>): Promise<Patient> => {
  await delay(500);
  const newPatient: Patient = { ...patient, id: `pat-${Date.now()}` };
  patientRecords.push(newPatient);
  return newPatient;
};
