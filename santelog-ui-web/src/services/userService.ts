import { User, Role } from '../models';
import api from './api';

export const getUsersByRole = async (role: Role): Promise<User[]> => {
  const { data } = await api.get<User[]>('/users', { params: { role } });
  return data;
};

export const getUserById = async (id: string): Promise<User | undefined> => {
  try {
    const { data } = await api.get<User>(`/users/${id}`);
    return data;
  } catch {
    return undefined;
  }
};
