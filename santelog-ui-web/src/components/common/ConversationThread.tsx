import React, { useState, useEffect } from 'react';
import { Box, TextField, IconButton, Typography, CircularProgress } from '@mui/material';
import { Send } from '@mui/icons-material';
import { Message } from '../../models';
import { getMessagesByThread, sendMessage } from '../../mocks/services/messageService';
import { getUserById } from '../../mocks/services/userService';
import MessageBubble from './MessageBubble';

interface ConversationThreadProps {
  threadId: string;
  currentUserId: string;
}

const ConversationThread: React.FC<ConversationThreadProps> = ({ threadId, currentUserId }) => {
  const [msgs, setMsgs] = useState<Message[]>([]);
  const [names, setNames] = useState<Record<string, string>>({});
  const [newMsg, setNewMsg] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getMessagesByThread(threadId).then(async (m) => {
      setMsgs(m);
      const ids = Array.from(new Set(m.map((msg) => msg.senderId)));
      const nameMap: Record<string, string> = {};
      for (const id of ids) {
        const u = await getUserById(id);
        nameMap[id] = u ? `${u.firstName} ${u.lastName}` : 'Unknown';
      }
      setNames(nameMap);
      setLoading(false);
    });
  }, [threadId]);

  const handleSend = async () => {
    if (!newMsg.trim()) return;
    const otherSender = msgs.find((m) => m.senderId !== currentUserId)?.senderId || '';
    const sent = await sendMessage({
      threadId,
      senderId: currentUserId,
      receiverId: otherSender,
      content: newMsg.trim(),
      timestamp: new Date().toISOString(),
    });
    setMsgs((prev) => [...prev, sent]);
    setNames((prev) => ({ ...prev, [currentUserId]: prev[currentUserId] || 'You' }));
    setNewMsg('');
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2 }}>
        {msgs.length === 0 ? (
          <Typography color="text.secondary" textAlign="center">No messages yet.</Typography>
        ) : (
          msgs.map((m) => (
            <MessageBubble
              key={m.id}
              message={m}
              isOwn={m.senderId === currentUserId}
              senderName={names[m.senderId] || 'Unknown'}
            />
          ))
        )}
      </Box>
      <Box sx={{ display: 'flex', gap: 1, p: 2, borderTop: 1, borderColor: 'divider' }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Type a message..."
          value={newMsg}
          onChange={(e) => setNewMsg(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
        />
        <IconButton color="primary" onClick={handleSend} disabled={!newMsg.trim()}>
          <Send />
        </IconButton>
      </Box>
    </Box>
  );
};

export default ConversationThread;
