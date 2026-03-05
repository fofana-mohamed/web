import React, { useState, useEffect } from 'react';
import { Typography, Grid, Card, CardContent, Box, CircularProgress, Button } from '@mui/material';
import { CalendarMonth, Message, Medication, FolderShared, Payment } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Appointment, Patient } from '../../models';
import { getAppointmentsByPatient } from '../../mocks/services/appointmentService';
import { getPatientByUserId } from '../../mocks/services/patientService';
import { getUnreadCount } from '../../mocks/services/messageService';
import { getOutstandingBalance } from '../../mocks/services/paymentService';
import { AppointmentCard } from '../../components/common';

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [unread, setUnread] = useState(0);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      getPatientByUserId(user.id),
      getUnreadCount(user.id),
    ]).then(([pat, count]) => {
      setPatient(pat || null);
      setUnread(count);
      if (pat) {
        Promise.all([
          getAppointmentsByPatient(pat.id),
          getOutstandingBalance(pat.id),
        ]).then(([apts, bal]) => {
          setAppointments(apts);
          setBalance(bal);
          setLoading(false);
        });
      } else {
        setLoading(false);
      }
    });
  }, [user]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  const upcoming = appointments
    .filter((a) => a.status === 'scheduled' || a.status === 'checked-in')
    .sort((a, b) => `${a.date}${a.time.start}`.localeCompare(`${b.date}${b.time.start}`));

  const nextAppt = upcoming[0];

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Welcome back, {user?.firstName}!
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ cursor: 'pointer' }} onClick={() => navigate('/patient/appointments')}>
            <CardContent sx={{ textAlign: 'center' }}>
              <CalendarMonth sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{upcoming.length}</Typography>
              <Typography variant="body2" color="text.secondary">Upcoming Appointments</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ cursor: 'pointer' }} onClick={() => navigate('/patient/messages')}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Message sx={{ fontSize: 40, color: unread > 0 ? 'error.main' : 'primary.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{unread}</Typography>
              <Typography variant="body2" color="text.secondary">Unread Messages</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ cursor: 'pointer' }} onClick={() => navigate('/patient/prescriptions')}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Medication sx={{ fontSize: 40, color: 'secondary.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{patient?.conditions.length || 0}</Typography>
              <Typography variant="body2" color="text.secondary">Active Conditions</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ cursor: 'pointer' }} onClick={() => navigate('/patient/records')}>
            <CardContent sx={{ textAlign: 'center' }}>
              <FolderShared sx={{ fontSize: 40, color: 'info.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>View</Typography>
              <Typography variant="body2" color="text.secondary">Medical Records</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ cursor: 'pointer' }} onClick={() => navigate('/patient/payments')}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Payment sx={{ fontSize: 40, color: balance > 0 ? 'error.main' : 'success.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>${balance.toFixed(2)}</Typography>
              <Typography variant="body2" color="text.secondary">Outstanding Balance</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h5" sx={{ mb: 2 }}>Next Appointment</Typography>
      {nextAppt ? (
        <Box sx={{ maxWidth: 500 }}>
          <AppointmentCard appointment={nextAppt} />
        </Box>
      ) : (
        <Card>
          <CardContent>
            <Typography color="text.secondary">No upcoming appointments.</Typography>
            <Button variant="outlined" sx={{ mt: 1 }}>Schedule an Appointment</Button>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default PatientDashboard;
