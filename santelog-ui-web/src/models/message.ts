import { MessageStatus } from './common';

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  status: MessageStatus;
  attachments?: string[];
}

export interface MessageThread {
  id: string;
  participantIds: string[];
  subject: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}
