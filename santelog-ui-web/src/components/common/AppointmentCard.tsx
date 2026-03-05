import React from 'react';
import { Card, CardContent, Typography, Box, Stack } from '@mui/material';
import { AccessTime, LocationOn, Person } from '@mui/icons-material';
import { Appointment } from '../../models';
import StatusChip from './StatusChip';

interface AppointmentCardProps {
  appointment: Appointment;
  showPatient?: string;
  showDoctor?: string;
  onClick?: () => void;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, showPatient, showDoctor, onClick }) => {
  return (
    <Card sx={{ cursor: onClick ? 'pointer' : 'default', '&:hover': onClick ? { boxShadow: 4 } : {} }} onClick={onClick}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography variant="subtitle1" fontWeight={600}>
            {appointment.type}
          </Typography>
          <StatusChip status={appointment.status} />
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {appointment.reason}
        </Typography>
        <Stack spacing={0.5}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTime sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {appointment.date} &middot; {appointment.time.start} - {appointment.time.end}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">{appointment.location}</Typography>
          </Box>
          {showDoctor && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">{showDoctor}</Typography>
            </Box>
          )}
          {showPatient && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Person sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">{showPatient}</Typography>
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AppointmentCard;
