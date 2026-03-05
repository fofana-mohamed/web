import React, { useState, useEffect } from 'react';
import { Typography, Box, Tabs, Tab, CircularProgress, Grid } from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { Appointment } from '../../models';
import { getAppointmentsByPatient } from '../../mocks/services/appointmentService';
import { getPatientByUserId } from '../../mocks/services/patientService';
import { getUserById } from '../../mocks/services/userService';
import { AppointmentCard, EmptyState } from '../../components/common';

const PatientAppointments: React.FC = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctorNames, setDoctorNames] = useState<Record<string, string>>({});
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getPatientByUserId(user.id).then(async (pat) => {
      if (!pat) { setLoading(false); return; }
      const apts = await getAppointmentsByPatient(pat.id);
      setAppointments(apts);
      const ids = Array.from(new Set(apts.map((a) => a.doctorId)));
      const names: Record<string, string> = {};
      for (const id of ids) {
        const doc = await getUserById(id);
        names[id] = doc ? `Dr. ${doc.firstName} ${doc.lastName}` : 'Unknown';
      }
      setDoctorNames(names);
      setLoading(false);
    });
  }, [user]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  const upcoming = appointments.filter((a) => ['scheduled', 'checked-in'].includes(a.status))
    .sort((a, b) => `${a.date}${a.time.start}`.localeCompare(`${b.date}${b.time.start}`));
  const past = appointments.filter((a) => ['completed', 'cancelled', 'no-show'].includes(a.status))
    .sort((a, b) => `${b.date}${b.time.start}`.localeCompare(`${a.date}${a.time.start}`));

  const list = tab === 0 ? upcoming : past;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Appointments</Typography>
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label={`Upcoming (${upcoming.length})`} />
        <Tab label={`Past (${past.length})`} />
      </Tabs>
      {list.length === 0 ? (
        <EmptyState message={tab === 0 ? 'No upcoming appointments' : 'No past appointments'} />
      ) : (
        <Grid container spacing={2}>
          {list.map((apt) => (
            <Grid size={{ xs: 12, md: 6 }} key={apt.id}>
              <AppointmentCard appointment={apt} showDoctor={doctorNames[apt.doctorId]} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default PatientAppointments;
