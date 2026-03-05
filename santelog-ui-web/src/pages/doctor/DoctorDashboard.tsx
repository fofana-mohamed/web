import React, { useState, useEffect } from 'react';
import { Typography, Grid, Card, CardContent, Box, CircularProgress, List, ListItem, ListItemText, ListItemAvatar, Avatar } from '@mui/material';
import { People, EventNote, CheckCircle, Schedule } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { Appointment } from '../../models';
import { getAppointmentsByDoctor } from '../../mocks/services/appointmentService';
import { getPatientById } from '../../mocks/services/patientService';
import { StatusChip } from '../../components/common';

const DoctorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [todayApts, setTodayApts] = useState<Appointment[]>([]);
  const [patientNames, setPatientNames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getAppointmentsByDoctor(user.id).then(async (apts) => {
      const today = apts.filter((a) => a.date === '2026-03-02');
      setTodayApts(today);
      const ids = Array.from(new Set(today.map((a) => a.patientId)));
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

  const scheduled = todayApts.filter((a) => a.status === 'scheduled').length;
  const checkedIn = todayApts.filter((a) => a.status === 'checked-in').length;
  const completed = todayApts.filter((a) => a.status === 'completed').length;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Good morning, Dr. {user?.lastName}!
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <People sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{todayApts.length}</Typography>
              <Typography variant="body2" color="text.secondary">Today's Patients</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Schedule sx={{ fontSize: 40, color: '#E65100', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{scheduled}</Typography>
              <Typography variant="body2" color="text.secondary">Scheduled</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <EventNote sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{checkedIn}</Typography>
              <Typography variant="body2" color="text.secondary">Checked In</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <CheckCircle sx={{ fontSize: 40, color: '#7B1FA2', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{completed}</Typography>
              <Typography variant="body2" color="text.secondary">Completed</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h5" sx={{ mb: 2 }}>Today's Schedule</Typography>
      <Card>
        <List>
          {todayApts
            .sort((a, b) => a.time.start.localeCompare(b.time.start))
            .map((apt, i) => (
            <ListItem key={apt.id} divider={i < todayApts.length - 1}>
              <ListItemAvatar>
                <Avatar sx={{ bgcolor: 'primary.main' }}>
                  {(patientNames[apt.patientId] || '?')[0]}
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={patientNames[apt.patientId]}
                secondary={`${apt.time.start} - ${apt.time.end} · ${apt.type} · ${apt.location}`}
              />
              <StatusChip status={apt.status} />
            </ListItem>
          ))}
        </List>
      </Card>
    </Box>
  );
};

export default DoctorDashboard;
