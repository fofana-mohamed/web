import React from 'react';
import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Avatar,
  Box,
} from '@mui/material';
import { Person, LocalHospital, AdminPanelSettings } from '@mui/icons-material';
import { Role } from '../../models';

interface RoleSelectorProps {
  onSelect: (role: Role) => void;
  selectedRole: Role | null;
}

const roles: { role: Role; label: string; icon: React.ReactElement; color: string; desc: string }[] = [
  { role: 'patient', label: 'Patient', icon: <Person sx={{ fontSize: 40 }} />, color: '#1565C0', desc: 'View appointments, records & messages' },
  { role: 'doctor', label: 'Doctor', icon: <LocalHospital sx={{ fontSize: 40 }} />, color: '#2E7D32', desc: 'Manage schedule, notes & patients' },
  { role: 'frontdesk', label: 'Front Desk', icon: <AdminPanelSettings sx={{ fontSize: 40 }} />, color: '#E65100', desc: 'Check-in, scheduling & registration' },
];

const RoleSelector: React.FC<RoleSelectorProps> = ({ onSelect, selectedRole }) => {
  return (
    <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
      {roles.map((r) => (
        <Card
          key={r.role}
          sx={{
            width: 200,
            border: selectedRole === r.role ? `3px solid ${r.color}` : '3px solid transparent',
            transition: 'all 0.2s',
          }}
        >
          <CardActionArea onClick={() => onSelect(r.role)} sx={{ p: 2 }}>
            <CardContent sx={{ textAlign: 'center', p: 1 }}>
              <Avatar sx={{ bgcolor: r.color, width: 64, height: 64, mx: 'auto', mb: 2 }}>
                {r.icon}
              </Avatar>
              <Typography variant="h6">{r.label}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {r.desc}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      ))}
    </Box>
  );
};

export default RoleSelector;
