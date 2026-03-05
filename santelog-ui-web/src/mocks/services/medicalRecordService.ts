import { MedicalRecord } from '../../models';
import { medicalRecords } from '../data';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const getRecordsByPatient = async (patientId: string): Promise<MedicalRecord[]> => {
  await delay();
  return medicalRecords.filter((r) => r.patientId === patientId);
};

export const getRecordsByCategory = async (patientId: string, category: string): Promise<MedicalRecord[]> => {
  await delay();
  return medicalRecords.filter((r) => r.patientId === patientId && r.category === category);
};
