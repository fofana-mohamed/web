import { Message, MessageThread } from '../../models';

export const messageThreads: MessageThread[] = [
  {
    id: 'thr-1',
    participantIds: ['usr-p1', 'usr-d1'],
    subject: 'Blood Pressure Medication Question',
    lastMessage: 'Thank you, Dr. Wilson. I will adjust accordingly.',
    lastMessageTime: '2026-03-01T14:30:00',
    unreadCount: 0,
  },
  {
    id: 'thr-2',
    participantIds: ['usr-p2', 'usr-d1'],
    subject: 'Lab Results Available',
    lastMessage: 'Your latest HbA1c results are in. Let me know if you have questions.',
    lastMessageTime: '2026-03-01T10:15:00',
    unreadCount: 1,
  },
  {
    id: 'thr-3',
    participantIds: ['usr-p3', 'usr-d2'],
    subject: 'Appointment Preparation',
    lastMessage: 'Please fast for 12 hours before your appointment.',
    lastMessageTime: '2026-02-28T16:00:00',
    unreadCount: 1,
  },
  {
    id: 'thr-4',
    participantIds: ['usr-p1', 'usr-d2'],
    subject: 'Referral Confirmation',
    lastMessage: 'Your cardiology referral has been approved.',
    lastMessageTime: '2026-02-27T09:00:00',
    unreadCount: 0,
  },
];

export const messages: Message[] = [
  // Thread 1
  {
    id: 'msg-1',
    threadId: 'thr-1',
    senderId: 'usr-p1',
    receiverId: 'usr-d1',
    content: 'Dr. Wilson, I have been experiencing some dizziness after taking my blood pressure medication in the morning. Should I be concerned?',
    timestamp: '2026-03-01T10:00:00',
    status: 'read',
  },
  {
    id: 'msg-2',
    threadId: 'thr-1',
    senderId: 'usr-d1',
    receiverId: 'usr-p1',
    content: 'Sarah, dizziness can be a side effect. Try taking it with food and monitor your BP at home. If it persists, we can adjust the dosage at your next visit.',
    timestamp: '2026-03-01T12:15:00',
    status: 'read',
  },
  {
    id: 'msg-3',
    threadId: 'thr-1',
    senderId: 'usr-p1',
    receiverId: 'usr-d1',
    content: 'Thank you, Dr. Wilson. I will adjust accordingly.',
    timestamp: '2026-03-01T14:30:00',
    status: 'read',
  },
  // Thread 2
  {
    id: 'msg-4',
    threadId: 'thr-2',
    senderId: 'usr-d1',
    receiverId: 'usr-p2',
    content: 'Your latest HbA1c results are in. Let me know if you have questions.',
    timestamp: '2026-03-01T10:15:00',
    status: 'delivered',
  },
  // Thread 3
  {
    id: 'msg-5',
    threadId: 'thr-3',
    senderId: 'usr-d2',
    receiverId: 'usr-p3',
    content: 'Please fast for 12 hours before your appointment.',
    timestamp: '2026-02-28T16:00:00',
    status: 'delivered',
  },
  // Thread 4
  {
    id: 'msg-6',
    threadId: 'thr-4',
    senderId: 'usr-d2',
    receiverId: 'usr-p1',
    content: 'Your cardiology referral has been approved. You can schedule your visit at your convenience.',
    timestamp: '2026-02-27T09:00:00',
    status: 'read',
  },
  {
    id: 'msg-7',
    threadId: 'thr-4',
    senderId: 'usr-p1',
    receiverId: 'usr-d2',
    content: 'Thank you, Dr. Garcia. I already have an appointment on March 5th.',
    timestamp: '2026-02-27T11:30:00',
    status: 'read',
  },
];
