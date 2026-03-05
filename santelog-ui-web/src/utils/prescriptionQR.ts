import { Prescription } from '../models';

export function buildPrescriptionQRPayload(rx: Prescription): string {
  return JSON.stringify({
    rxId: rx.id,
    medication: rx.medication,
    dosage: rx.dosage,
    frequency: rx.frequency,
    pharmacy: rx.pharmacy,
    refills: rx.refillsRemaining,
    status: rx.status,
    patientId: rx.patientId,
    doctorId: rx.doctorId,
    startDate: rx.startDate,
    endDate: rx.endDate,
  });
}
