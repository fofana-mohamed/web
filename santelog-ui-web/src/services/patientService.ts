import { Patient } from '../models';
import api from './api';

export const getPatientByUserId = async (userId: string): Promise<Patient | undefined> => {
  try {
    const { data } = await api.get<Patient>(`/patients/by-user/${userId}`);
    return data;
  } catch {
    return undefined;
  }
};

export const getPatientById = async (id: string): Promise<Patient | undefined> => {
  try {
    const { data } = await api.get<Patient>(`/patients/${id}`);
    return data;
  } catch {
    return undefined;
  }
};

export const getAllPatients = async (): Promise<Patient[]> => {
  const { data } = await api.get<Patient[]>('/patients');
  return data;
};

export const searchPatients = async (query: string): Promise<Patient[]> => {
  const { data } = await api.get<Patient[]>('/patients/search', { params: { query } });
  return data;
};

export const updatePatient = async (id: string, updates: Partial<Patient>): Promise<Patient> => {
  const { data } = await api.put<Patient>(`/patients/${id}`, updates);
  return data;
};

export const registerPatient = async (patient: Omit<Patient, 'id'>): Promise<Patient> => {
  const { data } = await api.post<Patient>('/patients', patient);
  return data;
};
