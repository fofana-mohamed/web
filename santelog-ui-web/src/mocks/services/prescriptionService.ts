import { Prescription } from '../../models';
import { prescriptions } from '../data';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const getPrescriptionsByPatient = async (patientId: string): Promise<Prescription[]> => {
  await delay();
  return prescriptions.filter((p) => p.patientId === patientId);
};

export const requestRefill = async (id: string): Promise<Prescription> => {
  await delay(500);
  const rx = prescriptions.find((p) => p.id === id);
  if (!rx) throw new Error('Prescription not found');
  rx.status = 'refill-requested';
  return { ...rx };
};

export const approveRefill = async (id: string): Promise<Prescription> => {
  await delay(500);
  const rx = prescriptions.find((p) => p.id === id);
  if (!rx) throw new Error('Prescription not found');
  rx.status = 'refill-approved';
  rx.refillsRemaining = Math.max(0, rx.refillsRemaining - 1);
  return { ...rx };
};
