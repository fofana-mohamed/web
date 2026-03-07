import { MedicalRecord } from '../models';
import api from './api';

export const getRecordsByPatient = async (patientId: string): Promise<MedicalRecord[]> => {
  const { data } = await api.get<MedicalRecord[]>('/medical-records', { params: { patientId } });
  return data;
};

export const getRecordsByCategory = async (patientId: string, category: string): Promise<MedicalRecord[]> => {
  const { data } = await api.get<MedicalRecord[]>('/medical-records', { params: { patientId, category } });
  return data;
};
