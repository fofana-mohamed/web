import React, { useState, useEffect } from 'react';
import {
  Typography, Box, Grid, TextField, Button, Card, CardContent,
  FormControl, InputLabel, Select, MenuItem, CircularProgress,
  Snackbar, Alert, Paper,
} from '@mui/material';
import { Patient, Appointment, User, ProviderAvailability } from '../../models';
import { getAllPatients } from '../../services/patientService';
import { createAppointment, getAppointmentsByDate } from '../../services/appointmentService';
import { getUsersByRole } from '../../services/userService';
import { getProviderAvailability } from '../../services/calendarService';
import { AppointmentCard } from '../../components/common';

const FrontDeskScheduling: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<User[]>([]);
  const [selectedDate, setSelectedDate] = useState('2026-03-02');
  const [dayAppointments, setDayAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState(false);
  const [availability, setAvailability] = useState<ProviderAvailability[]>([]);
  const [form, setForm] = useState({
    patientId: '',
    doctorId: '',
    date: '2026-03-03',
    startTime: '09:00',
    endTime: '09:30',
    type: 'Follow-up',
    reason: '',
    location: 'Room 201',
  });

  useEffect(() => {
    Promise.all([getAllPatients(), getAppointmentsByDate(selectedDate), getUsersByRole('doctor')]).then(([pats, apts, docs]) => {
      setPatients(pats);
      setDayAppointments(apts);
      setDoctors(docs);
      setLoading(false);
    });
  }, [selectedDate]);

  useEffect(() => {
    if (form.date) {
      getProviderAvailability(form.date).then(setAvailability);
    }
  }, [form.date]);

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    setLoading(true);
    getAppointmentsByDate(date).then((apts) => {
      setDayAppointments(apts);
      setLoading(false);
    });
  };

  const handleCreate = async () => {
    await createAppointment({
      patientId: form.patientId,
      doctorId: form.doctorId,
      date: form.date,
      time: { start: form.startTime, end: form.endTime },
      type: form.type,
      status: 'scheduled',
      reason: form.reason,
      location: form.location,
    });
    setSnackbar(true);
    setForm({ ...form, patientId: '', reason: '' });
    if (form.date === selectedDate) {
      getAppointmentsByDate(selectedDate).then(setDayAppointments);
    }
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Scheduling</Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>New Appointment</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <FormControl fullWidth>
                  <InputLabel>Patient</InputLabel>
                  <Select value={form.patientId} label="Patient" onChange={(e) => setForm({ ...form, patientId: e.target.value })}>
                    {patients.map((p) => (
                      <MenuItem key={p.id} value={p.id}>{p.firstName} {p.lastName}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl fullWidth>
                  <InputLabel>Doctor</InputLabel>
                  <Select value={form.doctorId} label="Doctor" onChange={(e) => setForm({ ...form, doctorId: e.target.value })}>
                    {doctors.map((d) => (
                      <MenuItem key={d.id} value={d.id}>Dr. {d.firstName} {d.lastName}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField label="Date" type="date" fullWidth value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} InputLabelProps={{ shrink: true }} />
                {availability.length > 0 && (
                  <Box sx={{ bgcolor: 'grey.50', borderRadius: 2, p: 1.5 }}>
                    <Typography variant="caption" fontWeight={600} sx={{ mb: 0.5, display: 'block' }}>
                      Provider Availability — {new Date(form.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </Typography>
                    {availability.map((pa) => (
                      <Box
                        key={pa.providerId}
                        onClick={() => setForm({ ...form, doctorId: pa.providerId })}
                        sx={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          p: 1, borderRadius: 1, cursor: 'pointer', mb: 0.5,
                          bgcolor: form.doctorId === pa.providerId ? 'primary.50' : 'background.paper',
                          border: 1, borderColor: form.doctorId === pa.providerId ? 'primary.main' : 'divider',
                          '&:hover': { borderColor: 'primary.light' },
                        }}
                      >
                        <Box>
                          <Typography variant="body2" fontWeight={600}>{pa.providerName}</Typography>
                          <Typography variant="caption" color="text.secondary">{pa.specialty}</Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                          {pa.busySlots.length === 0 ? (
                            <Typography variant="caption" color="success.main">Fully available</Typography>
                          ) : (
                            <Typography variant="caption" color="text.secondary">
                              Busy: {pa.busySlots.map((s) => `${s.start}-${s.end}`).join(', ')}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <TextField label="Start" type="time" fullWidth value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} InputLabelProps={{ shrink: true }} />
                  <TextField label="End" type="time" fullWidth value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} InputLabelProps={{ shrink: true }} />
                </Box>
                <FormControl fullWidth>
                  <InputLabel>Type</InputLabel>
                  <Select value={form.type} label="Type" onChange={(e) => setForm({ ...form, type: e.target.value })}>
                    {['Follow-up', 'Annual Physical', 'New Patient', 'Lab Review', 'Specialist Referral', 'Urgent'].map((t) => (
                      <MenuItem key={t} value={t}>{t}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <TextField label="Reason" fullWidth value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
                <TextField label="Location" fullWidth value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
                <Button variant="contained" onClick={handleCreate} disabled={!form.patientId || !form.doctorId || !form.reason}>
                  Schedule Appointment
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 7 }}>
          <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="h6">Appointments for</Typography>
            <TextField type="date" size="small" value={selectedDate} onChange={(e) => handleDateChange(e.target.value)} InputLabelProps={{ shrink: true }} />
          </Box>
          {dayAppointments.length === 0 ? (
            <Paper sx={{ p: 4, textAlign: 'center' }}>
              <Typography color="text.secondary">No appointments for this date</Typography>
            </Paper>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {dayAppointments.sort((a, b) => a.time.start.localeCompare(b.time.start)).map((apt) => (
                <AppointmentCard key={apt.id} appointment={apt} />
              ))}
            </Box>
          )}
        </Grid>
      </Grid>

      <Snackbar open={snackbar} autoHideDuration={3000} onClose={() => setSnackbar(false)}>
        <Alert severity="success" onClose={() => setSnackbar(false)}>Appointment scheduled!</Alert>
      </Snackbar>
    </Box>
  );
};

export default FrontDeskScheduling;
