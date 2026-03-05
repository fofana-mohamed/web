import { Appointment, AppointmentStatus } from '../../models';
import { appointments } from '../data';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const getAppointmentsByPatient = async (patientId: string): Promise<Appointment[]> => {
  await delay();
  return appointments.filter((a) => a.patientId === patientId);
};

export const getAppointmentsByDoctor = async (doctorId: string): Promise<Appointment[]> => {
  await delay();
  return appointments.filter((a) => a.doctorId === doctorId);
};

export const getAppointmentsByDate = async (date: string): Promise<Appointment[]> => {
  await delay();
  return appointments.filter((a) => a.date === date);
};

export const getTodaysAppointments = async (): Promise<Appointment[]> => {
  await delay();
  const today = '2026-03-02';
  return appointments.filter((a) => a.date === today);
};

export const updateAppointmentStatus = async (id: string, status: AppointmentStatus): Promise<Appointment> => {
  await delay();
  const apt = appointments.find((a) => a.id === id);
  if (!apt) throw new Error('Appointment not found');
  apt.status = status;
  return { ...apt };
};

export const createAppointment = async (apt: Omit<Appointment, 'id'>): Promise<Appointment> => {
  await delay(500);
  const newApt: Appointment = { ...apt, id: `apt-${Date.now()}` };
  appointments.push(newApt);
  return newApt;
};
