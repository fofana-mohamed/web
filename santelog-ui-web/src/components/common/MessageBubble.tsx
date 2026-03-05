import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { Message } from '../../models';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  senderName: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwn, senderName }) => {
  const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <Box sx={{ display: 'flex', justifyContent: isOwn ? 'flex-end' : 'flex-start', mb: 1.5 }}>
      <Paper
        sx={{
          p: 1.5,
          maxWidth: '70%',
          bgcolor: isOwn ? 'primary.main' : 'grey.100',
          color: isOwn ? 'white' : 'text.primary',
          borderRadius: 2,
          borderTopRightRadius: isOwn ? 0 : 16,
          borderTopLeftRadius: isOwn ? 16 : 0,
        }}
      >
        {!isOwn && (
          <Typography variant="caption" fontWeight={600} sx={{ display: 'block', mb: 0.5 }}>
            {senderName}
          </Typography>
        )}
        <Typography variant="body2">{message.content}</Typography>
        <Typography variant="caption" sx={{ display: 'block', textAlign: 'right', mt: 0.5, opacity: 0.7 }}>
          {time}
        </Typography>
      </Paper>
    </Box>
  );
};

export default MessageBubble;
