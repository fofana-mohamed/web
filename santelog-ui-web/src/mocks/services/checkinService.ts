import { CheckIn, CheckInStatus } from '../../models';
import { checkins } from '../data';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const getTodaysCheckins = async (): Promise<CheckIn[]> => {
  await delay();
  return [...checkins];
};

export const updateCheckinStatus = async (id: string, status: CheckInStatus, extras?: Partial<CheckIn>): Promise<CheckIn> => {
  await delay();
  const ci = checkins.find((c) => c.id === id);
  if (!ci) throw new Error('Check-in not found');
  ci.status = status;
  if (extras) Object.assign(ci, extras);
  return { ...ci };
};

export const createCheckin = async (checkin: Omit<CheckIn, 'id'>): Promise<CheckIn> => {
  await delay();
  const newCi: CheckIn = { ...checkin, id: `ci-${Date.now()}` };
  checkins.push(newCi);
  return newCi;
};
