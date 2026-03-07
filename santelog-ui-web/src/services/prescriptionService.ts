import { Prescription } from '../models';
import api from './api';

export const getPrescriptionsByPatient = async (patientId: string): Promise<Prescription[]> => {
  const { data } = await api.get<Prescription[]>('/prescriptions', { params: { patientId } });
  return data;
};

export const requestRefill = async (id: string): Promise<Prescription> => {
  const { data } = await api.post<Prescription>(`/prescriptions/${id}/refill-request`);
  return data;
};

export const approveRefill = async (id: string): Promise<Prescription> => {
  const { data } = await api.post<Prescription>(`/prescriptions/${id}/refill-approve`);
  return data;
};
