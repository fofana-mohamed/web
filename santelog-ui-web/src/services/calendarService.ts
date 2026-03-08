import { CalendarEntry, ProviderAvailability } from '../models';
import api from './api';

export const getCalendarEntries = async (params: {
  providerId?: string;
  startDate?: string;
  endDate?: string;
}): Promise<CalendarEntry[]> => {
  const { data } = await api.get<CalendarEntry[]>('/calendar/entries', { params });
  return data;
};

export const createCalendarEntry = async (
  entry: Omit<CalendarEntry, 'id'>
): Promise<CalendarEntry> => {
  const { data } = await api.post<CalendarEntry>('/calendar/entries', entry);
  return data;
};

export const deleteCalendarEntry = async (id: string): Promise<void> => {
  await api.delete(`/calendar/entries/${id}`);
};

export const getProviderAvailability = async (
  date: string
): Promise<ProviderAvailability[]> => {
  const { data } = await api.get<ProviderAvailability[]>('/calendar/availability', {
    params: { date },
  });
  return data;
};
