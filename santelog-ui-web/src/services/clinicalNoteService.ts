import { ClinicalNote } from '../models';
import api from './api';

export const getNotesByDoctor = async (doctorId: string): Promise<ClinicalNote[]> => {
  const { data } = await api.get<ClinicalNote[]>('/clinical-notes', { params: { doctorId } });
  return data;
};

export const getNotesByPatient = async (patientId: string): Promise<ClinicalNote[]> => {
  const { data } = await api.get<ClinicalNote[]>('/clinical-notes', { params: { patientId } });
  return data;
};

export const createNote = async (note: Omit<ClinicalNote, 'id'>): Promise<ClinicalNote> => {
  const { data } = await api.post<ClinicalNote>('/clinical-notes', note);
  return data;
};

export const signNote = async (id: string): Promise<ClinicalNote> => {
  const { data } = await api.post<ClinicalNote>(`/clinical-notes/${id}/sign`);
  return data;
};
