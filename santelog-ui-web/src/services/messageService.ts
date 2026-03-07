import { Message, MessageThread } from '../models';
import api from './api';

export const getThreadsForUser = async (userId: string): Promise<MessageThread[]> => {
  const { data } = await api.get<MessageThread[]>('/message-threads', { params: { userId } });
  return data;
};

export const getMessagesByThread = async (threadId: string): Promise<Message[]> => {
  const { data } = await api.get<Message[]>('/messages', { params: { threadId } });
  return data;
};

export const sendMessage = async (msg: Omit<Message, 'id' | 'status'>): Promise<Message> => {
  const { data } = await api.post<Message>('/messages', msg);
  return data;
};

export const getUnreadCount = async (userId: string): Promise<number> => {
  const { data } = await api.get<{ count: number }>('/messages/unread-count', { params: { userId } });
  return data.count;
};
