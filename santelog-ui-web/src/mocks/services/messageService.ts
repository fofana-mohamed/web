import { Message, MessageThread } from '../../models';
import { messageThreads, messages } from '../data';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const getThreadsForUser = async (userId: string): Promise<MessageThread[]> => {
  await delay();
  return messageThreads.filter((t) => t.participantIds.includes(userId));
};

export const getMessagesByThread = async (threadId: string): Promise<Message[]> => {
  await delay();
  return messages.filter((m) => m.threadId === threadId).sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
};

export const sendMessage = async (msg: Omit<Message, 'id' | 'status'>): Promise<Message> => {
  await delay();
  const newMsg: Message = { ...msg, id: `msg-${Date.now()}`, status: 'sent' };
  messages.push(newMsg);
  const thread = messageThreads.find((t) => t.id === msg.threadId);
  if (thread) {
    thread.lastMessage = msg.content;
    thread.lastMessageTime = msg.timestamp;
  }
  return newMsg;
};

export const getUnreadCount = async (userId: string): Promise<number> => {
  await delay(100);
  return messageThreads
    .filter((t) => t.participantIds.includes(userId))
    .reduce((sum, t) => sum + t.unreadCount, 0);
};
