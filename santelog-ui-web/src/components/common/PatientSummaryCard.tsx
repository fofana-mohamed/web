import React from 'react';
import { Card, CardContent, Typography, Box, Avatar, Chip, Stack } from '@mui/material';
import { Patient } from '../../models';

interface PatientSummaryCardProps {
  patient: Patient;
  onClick?: () => void;
}

const PatientSummaryCard: React.FC<PatientSummaryCardProps> = ({ patient, onClick }) => {
  const age = new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear();

  return (
    <Card sx={{ cursor: onClick ? 'pointer' : 'default', '&:hover': onClick ? { boxShadow: 4 } : {} }} onClick={onClick}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>
            {patient.firstName[0]}{patient.lastName[0]}
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle1" fontWeight={600}>
              {patient.firstName} {patient.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {age} yrs &middot; {patient.gender} &middot; DOB: {patient.dateOfBirth}
            </Typography>
          </Box>
        </Box>
        {patient.conditions.length > 0 && (
          <Stack direction="row" spacing={0.5} sx={{ mt: 1.5, flexWrap: 'wrap', gap: 0.5 }}>
            {patient.conditions.map((c) => (
              <Chip key={c} label={c} size="small" variant="outlined" />
            ))}
          </Stack>
        )}
      </CardContent>
    </Card>
  );
};

export default PatientSummaryCard;
