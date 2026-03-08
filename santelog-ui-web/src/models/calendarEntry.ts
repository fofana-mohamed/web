import { TimeSlot } from './common';

export type CalendarEntryType = 'appointment' | 'block' | 'meeting' | 'personal' | 'break';

export interface CalendarEntry {
  id: string;
  providerId: string;
  date: string;
  startTime: string;
  endTime: string;
  entryType: CalendarEntryType;
  title: string;
  description?: string;
  appointmentId?: string;
}

export interface ProviderAvailability {
  providerId: string;
  providerName: string;
  specialty: string;
  date: string;
  busySlots: TimeSlot[];
}
