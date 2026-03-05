import React, { useState, useEffect } from 'react';
import {
  Typography, Box, ToggleButtonGroup, ToggleButton, CircularProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
} from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { Appointment } from '../../models';
import { getAppointmentsByDoctor } from '../../mocks/services/appointmentService';
import { getPatientById } from '../../mocks/services/patientService';
import { StatusChip, EmptyState } from '../../components/common';

const DoctorSchedule: React.FC = () => {
  const { user } = useAuth();
  const [view, setView] = useState<'day' | 'week'>('day');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patientNames, setPatientNames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getAppointmentsByDoctor(user.id).then(async (apts) => {
      setAppointments(apts);
      const ids = Array.from(new Set(apts.map((a) => a.patientId)));
      const names: Record<string, string> = {};
      for (const id of ids) {
        const pat = await getPatientById(id);
        names[id] = pat ? `${pat.firstName} ${pat.lastName}` : 'Unknown';
      }
      setPatientNames(names);
      setLoading(false);
    });
  }, [user]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  const today = '2026-03-02';
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date('2026-03-02');
    d.setDate(d.getDate() + i);
    return d.toISOString().split('T')[0];
  });

  const filtered = view === 'day'
    ? appointments.filter((a) => a.date === today)
    : appointments.filter((a) => weekDates.includes(a.date));

  const sorted = filtered.sort((a, b) => `${a.date}${a.time.start}`.localeCompare(`${b.date}${b.time.start}`));

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Schedule</Typography>
        <ToggleButtonGroup value={view} exclusive onChange={(_, v) => v && setView(v)} size="small">
          <ToggleButton value="day">Today</ToggleButton>
          <ToggleButton value="week">This Week</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      {sorted.length === 0 ? (
        <EmptyState message="No appointments scheduled" />
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                {view === 'week' && <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>}
                <TableCell sx={{ fontWeight: 700 }}>Time</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Patient</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Reason</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Room</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {sorted.map((apt) => (
                <TableRow key={apt.id} hover>
                  {view === 'week' && <TableCell>{apt.date}</TableCell>}
                  <TableCell>{apt.time.start} - {apt.time.end}</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>{patientNames[apt.patientId]}</TableCell>
                  <TableCell>{apt.type}</TableCell>
                  <TableCell>{apt.reason}</TableCell>
                  <TableCell>{apt.location}</TableCell>
                  <TableCell><StatusChip status={apt.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default DoctorSchedule;
