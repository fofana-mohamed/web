import React, { useState, useEffect } from 'react';
import {
  Typography, Box, List, ListItemButton, ListItemText, ListItemAvatar, Avatar,
  Badge, Paper, CircularProgress, Divider,
} from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { MessageThread } from '../../models';
import { getThreadsForUser } from '../../mocks/services/messageService';
import { getUserById } from '../../mocks/services/userService';
import { ConversationThread, EmptyState } from '../../components/common';

const PatientMessages: React.FC = () => {
  const { user } = useAuth();
  const [threads, setThreads] = useState<MessageThread[]>([]);
  const [participantNames, setParticipantNames] = useState<Record<string, string>>({});
  const [selectedThread, setSelectedThread] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getThreadsForUser(user.id).then(async (t) => {
      setThreads(t);
      const otherIds = Array.from(new Set(t.flatMap((th) => th.participantIds.filter((id) => id !== user.id))));
      const names: Record<string, string> = {};
      for (const id of otherIds) {
        const u = await getUserById(id);
        names[id] = u ? `${u.firstName} ${u.lastName}` : 'Unknown';
      }
      setParticipantNames(names);
      setLoading(false);
    });
  }, [user]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  if (threads.length === 0) return <EmptyState message="No messages" />;

  const getOtherName = (thread: MessageThread) => {
    const otherId = thread.participantIds.find((id) => id !== user?.id) || '';
    return participantNames[otherId] || 'Unknown';
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Messages</Typography>
      <Box sx={{ display: 'flex', gap: 2, height: 'calc(100vh - 200px)' }}>
        <Paper sx={{ width: 360, flexShrink: 0, overflow: 'auto' }}>
          <List disablePadding>
            {threads.map((t, i) => (
              <React.Fragment key={t.id}>
                <ListItemButton selected={selectedThread === t.id} onClick={() => setSelectedThread(t.id)}>
                  <ListItemAvatar>
                    <Badge badgeContent={t.unreadCount} color="error">
                      <Avatar sx={{ bgcolor: 'primary.main' }}>{getOtherName(t)[0]}</Avatar>
                    </Badge>
                  </ListItemAvatar>
                  <ListItemText
                    primary={t.subject}
                    secondary={t.lastMessage}
                    primaryTypographyProps={{ fontWeight: t.unreadCount > 0 ? 700 : 400, noWrap: true }}
                    secondaryTypographyProps={{ noWrap: true }}
                  />
                </ListItemButton>
                {i < threads.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        </Paper>
        <Paper sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          {selectedThread ? (
            <ConversationThread threadId={selectedThread} currentUserId={user?.id || ''} />
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexGrow: 1 }}>
              <Typography color="text.secondary">Select a conversation</Typography>
            </Box>
          )}
        </Paper>
      </Box>
    </Box>
  );
};

export default PatientMessages;
