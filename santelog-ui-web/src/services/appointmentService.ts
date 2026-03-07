import { Appointment, AppointmentStatus } from '../models';
import api from './api';

export const getAppointmentsByPatient = async (patientId: string): Promise<Appointment[]> => {
  const { data } = await api.get<Appointment[]>('/appointments', { params: { patientId } });
  return data;
};

export const getAppointmentsByDoctor = async (doctorId: string): Promise<Appointment[]> => {
  const { data } = await api.get<Appointment[]>('/appointments', { params: { doctorId } });
  return data;
};

export const getAppointmentsByDate = async (date: string): Promise<Appointment[]> => {
  const { data } = await api.get<Appointment[]>('/appointments', { params: { date } });
  return data;
};

export const getTodaysAppointments = async (): Promise<Appointment[]> => {
  const { data } = await api.get<Appointment[]>('/appointments/today');
  return data;
};

export const updateAppointmentStatus = async (id: string, status: AppointmentStatus): Promise<Appointment> => {
  const { data } = await api.patch<Appointment>(`/appointments/${id}/status`, { status });
  return data;
};

export const createAppointment = async (apt: Omit<Appointment, 'id'>): Promise<Appointment> => {
  const { data } = await api.post<Appointment>('/appointments', apt);
  return data;
};
