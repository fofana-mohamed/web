import React, { useState, useEffect } from 'react';
import {
  Typography, Box, Grid, TextField, Button, Card, CardContent,
  CircularProgress, Snackbar, Alert, Chip, Stack,
} from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { Patient } from '../../models';
import { getPatientByUserId, updatePatient } from '../../mocks/services/patientService';

const PatientProfile: React.FC = () => {
  const { user } = useAuth();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [snackbar, setSnackbar] = useState(false);
  const [form, setForm] = useState({ phone: '', email: '', street: '', city: '', state: '', zip: '' });

  useEffect(() => {
    if (!user) return;
    getPatientByUserId(user.id).then((pat) => {
      if (pat) {
        setPatient(pat);
        setForm({
          phone: pat.phone,
          email: pat.email,
          street: pat.address.street,
          city: pat.address.city,
          state: pat.address.state,
          zip: pat.address.zip,
        });
      }
      setLoading(false);
    });
  }, [user]);

  const handleSave = async () => {
    if (!patient) return;
    setSaving(true);
    await updatePatient(patient.id, {
      phone: form.phone,
      email: form.email,
      address: { street: form.street, city: form.city, state: form.state, zip: form.zip },
    });
    setSaving(false);
    setSnackbar(true);
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
  if (!patient) return <Typography>Patient profile not found.</Typography>;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>My Profile</Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>Personal Information</Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="First Name" value={patient.firstName} disabled />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Last Name" value={patient.lastName} disabled />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Date of Birth" value={patient.dateOfBirth} disabled />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Gender" value={patient.gender} disabled />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </Grid>
              </Grid>

              <Typography variant="h6" sx={{ mt: 3, mb: 2 }}>Address</Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <TextField fullWidth label="Street" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField fullWidth label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField fullWidth label="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField fullWidth label="ZIP" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} />
                </Grid>
              </Grid>

              <Box sx={{ mt: 3, textAlign: 'right' }}>
                <Button variant="contained" onClick={handleSave} disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>Insurance</Typography>
              <Typography variant="body2"><b>Provider:</b> {patient.insurance.provider}</Typography>
              <Typography variant="body2"><b>Plan:</b> {patient.insurance.planName}</Typography>
              <Typography variant="body2"><b>Member ID:</b> {patient.insurance.memberId}</Typography>
            </CardContent>
          </Card>
          <Card sx={{ mb: 2 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>Emergency Contact</Typography>
              <Typography variant="body2"><b>{patient.emergencyContact.name}</b></Typography>
              <Typography variant="body2">{patient.emergencyContact.relationship}</Typography>
              <Typography variant="body2">{patient.emergencyContact.phone}</Typography>
            </CardContent>
          </Card>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>Allergies</Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {patient.allergies.length > 0
                  ? patient.allergies.map((a) => <Chip key={a} label={a} color="error" size="small" variant="outlined" />)
                  : <Typography variant="body2" color="text.secondary">No known allergies</Typography>}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Snackbar open={snackbar} autoHideDuration={3000} onClose={() => setSnackbar(false)}>
        <Alert severity="success" onClose={() => setSnackbar(false)}>Profile updated successfully!</Alert>
      </Snackbar>
    </Box>
  );
};

export default PatientProfile;
