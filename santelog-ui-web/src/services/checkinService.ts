import { CheckIn, CheckInStatus } from '../models';
import api from './api';

export const getTodaysCheckins = async (): Promise<CheckIn[]> => {
  const { data } = await api.get<CheckIn[]>('/checkins/today');
  return data;
};

export const updateCheckinStatus = async (id: string, status: CheckInStatus, extras?: Partial<CheckIn>): Promise<CheckIn> => {
  const { data } = await api.patch<CheckIn>(`/checkins/${id}/status`, { status, ...extras });
  return data;
};

export const createCheckin = async (checkin: Omit<CheckIn, 'id'>): Promise<CheckIn> => {
  const { data } = await api.post<CheckIn>('/checkins', checkin);
  return data;
};
