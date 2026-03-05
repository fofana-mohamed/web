import React from 'react';
import { Box, Typography } from '@mui/material';
import { InboxOutlined } from '@mui/icons-material';

interface EmptyStateProps {
  message: string;
  icon?: React.ReactElement;
}

const EmptyState: React.FC<EmptyStateProps> = ({ message, icon }) => (
  <Box sx={{ textAlign: 'center', py: 8, color: 'text.secondary' }}>
    {icon || <InboxOutlined sx={{ fontSize: 64, mb: 2, opacity: 0.4 }} />}
    <Typography variant="h6" color="text.secondary">{message}</Typography>
  </Box>
);

export default EmptyState;
