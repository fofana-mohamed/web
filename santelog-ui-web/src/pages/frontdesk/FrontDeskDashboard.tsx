import React, { useState, useEffect } from 'react';
import { Typography, Grid, Card, CardContent, Box, CircularProgress } from '@mui/material';
import { HowToReg, Schedule, People, CheckCircle } from '@mui/icons-material';
import { Appointment, CheckIn } from '../../models';
import { getTodaysAppointments } from '../../mocks/services/appointmentService';
import { getTodaysCheckins } from '../../mocks/services/checkinService';
import { getAllPatients } from '../../mocks/services/patientService';

const FrontDeskDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [checkins, setCheckins] = useState<CheckIn[]>([]);
  const [totalPatients, setTotalPatients] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getTodaysAppointments(),
      getTodaysCheckins(),
      getAllPatients(),
    ]).then(([apts, cis, pats]) => {
      setAppointments(apts);
      setCheckins(cis);
      setTotalPatients(pats.length);
      setLoading(false);
    });
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  const waiting = checkins.filter((c) => c.status === 'waiting').length;
  const checkedIn = checkins.filter((c) => c.status === 'checked-in').length;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Front Desk Dashboard</Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Schedule sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{appointments.length}</Typography>
              <Typography variant="body2" color="text.secondary">Today's Appointments</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <HowToReg sx={{ fontSize: 40, color: '#F57F17', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{waiting}</Typography>
              <Typography variant="body2" color="text.secondary">Waiting</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <CheckCircle sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{checkedIn}</Typography>
              <Typography variant="body2" color="text.secondary">Checked In</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <People sx={{ fontSize: 40, color: '#7B1FA2', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{totalPatients}</Typography>
              <Typography variant="body2" color="text.secondary">Registered Patients</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default FrontDeskDashboard;
