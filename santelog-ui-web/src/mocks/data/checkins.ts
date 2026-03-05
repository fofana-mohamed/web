import { CheckIn } from '../../models';

export const checkins: CheckIn[] = [
  {
    id: 'ci-1',
    appointmentId: 'apt-1',
    patientId: 'pat-1',
    status: 'waiting',
    arrivalTime: undefined,
    checkInTime: undefined,
    roomNumber: undefined,
    notes: undefined,
  },
  {
    id: 'ci-2',
    appointmentId: 'apt-2',
    patientId: 'pat-2',
    status: 'checked-in',
    arrivalTime: '2026-03-02T09:45:00',
    checkInTime: '2026-03-02T09:50:00',
    roomNumber: '203',
    notes: 'Insurance card on file verified.',
  },
  {
    id: 'ci-3',
    appointmentId: 'apt-3',
    patientId: 'pat-3',
    status: 'waiting',
    arrivalTime: undefined,
    checkInTime: undefined,
    roomNumber: undefined,
    notes: 'New patient — needs intake forms.',
  },
];
