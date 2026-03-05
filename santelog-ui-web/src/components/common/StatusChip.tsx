import React from 'react';
import { Chip } from '@mui/material';

const statusColors: Record<string, { bg: string; text: string }> = {
  scheduled: { bg: '#E3F2FD', text: '#1565C0' },
  'checked-in': { bg: '#E8F5E9', text: '#2E7D32' },
  'in-progress': { bg: '#FFF3E0', text: '#E65100' },
  completed: { bg: '#F3E5F5', text: '#7B1FA2' },
  cancelled: { bg: '#FFEBEE', text: '#C62828' },
  'no-show': { bg: '#EFEBE9', text: '#4E342E' },
  active: { bg: '#E8F5E9', text: '#2E7D32' },
  expired: { bg: '#EFEBE9', text: '#795548' },
  'refill-requested': { bg: '#FFF3E0', text: '#E65100' },
  'refill-approved': { bg: '#E3F2FD', text: '#1565C0' },
  discontinued: { bg: '#FFEBEE', text: '#C62828' },
  waiting: { bg: '#FFF8E1', text: '#F57F17' },
  'in-room': { bg: '#E3F2FD', text: '#1565C0' },
  'with-doctor': { bg: '#FFF3E0', text: '#E65100' },
  'check-out': { bg: '#F3E5F5', text: '#7B1FA2' },
  sent: { bg: '#E3F2FD', text: '#1565C0' },
  delivered: { bg: '#E8F5E9', text: '#2E7D32' },
  read: { bg: '#F3E5F5', text: '#7B1FA2' },
  pending: { bg: '#FFF3E0', text: '#E65100' },
  paid: { bg: '#E8F5E9', text: '#2E7D32' },
  overdue: { bg: '#FFEBEE', text: '#C62828' },
};

interface StatusChipProps {
  status: string;
  size?: 'small' | 'medium';
}

const StatusChip: React.FC<StatusChipProps> = ({ status, size = 'small' }) => {
  const colors = statusColors[status] || { bg: '#EEEEEE', text: '#616161' };
  const label = status.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <Chip
      label={label}
      size={size}
      sx={{
        bgcolor: colors.bg,
        color: colors.text,
        fontWeight: 600,
        fontSize: size === 'small' ? '0.75rem' : '0.85rem',
      }}
    />
  );
};

export default StatusChip;
