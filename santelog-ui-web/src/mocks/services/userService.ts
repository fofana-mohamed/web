import { User, Role } from '../../models';
import { allUsers } from '../data';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const getUsersByRole = async (role: Role): Promise<User[]> => {
  await delay();
  return allUsers.filter((u) => u.role === role);
};

export const getUserById = async (id: string): Promise<User | undefined> => {
  await delay();
  return allUsers.find((u) => u.id === id);
};
