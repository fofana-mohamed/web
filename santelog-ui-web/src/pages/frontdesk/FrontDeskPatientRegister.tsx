import React, { useState, useEffect } from 'react';
import {
  Typography, Box, Stepper, Step, StepLabel, TextField, Button,
  Card, CardContent, Grid, FormControl, InputLabel, Select, MenuItem,
  Snackbar, Alert,
} from '@mui/material';
import { registerPatient } from '../../services/patientService';
import { getUsersByRole } from '../../services/userService';
import { User } from '../../models';

const steps = ['Personal Info', 'Contact & Address', 'Insurance & Emergency', 'Review & Submit'];

const initialForm = {
  firstName: '', lastName: '', dateOfBirth: '', gender: '',
  phone: '', email: '',
  street: '', city: '', state: '', zip: '',
  ecName: '', ecRelationship: '', ecPhone: '',
  insProvider: '', insPlan: '', insMemberId: '', insGroup: '',
  primaryDoctorId: '',
};

const FrontDeskPatientRegister: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [doctors, setDoctors] = useState<User[]>([]);
  const [snackbar, setSnackbar] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getUsersByRole('doctor').then(setDoctors);
  }, []);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async () => {
    setSubmitting(true);
    await registerPatient({
      userId: `usr-new-${Date.now()}`,
      firstName: form.firstName,
      lastName: form.lastName,
      dateOfBirth: form.dateOfBirth,
      gender: form.gender,
      phone: form.phone,
      email: form.email,
      address: { street: form.street, city: form.city, state: form.state, zip: form.zip },
      emergencyContact: { name: form.ecName, relationship: form.ecRelationship, phone: form.ecPhone },
      insurance: { provider: form.insProvider, planName: form.insPlan, memberId: form.insMemberId, groupNumber: form.insGroup },
      primaryDoctorId: form.primaryDoctorId,
      bloodType: undefined,
      allergies: [],
      conditions: [],
      registeredDate: new Date().toISOString().split('T')[0],
    });
    setSubmitting(false);
    setSnackbar(true);
    setActiveStep(0);
    setForm(initialForm);
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Patient Registration</Typography>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
      </Stepper>

      <Card>
        <CardContent>
          {activeStep === 0 && (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="First Name" value={form.firstName} onChange={set('firstName')} required />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Last Name" value={form.lastName} onChange={set('lastName')} required />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Date of Birth" type="date" value={form.dateOfBirth} onChange={set('dateOfBirth')} InputLabelProps={{ shrink: true }} required />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <FormControl fullWidth>
                  <InputLabel>Gender</InputLabel>
                  <Select value={form.gender} label="Gender" onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                    <MenuItem value="Male">Male</MenuItem>
                    <MenuItem value="Female">Female</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormControl fullWidth>
                  <InputLabel>Primary Doctor</InputLabel>
                  <Select value={form.primaryDoctorId} label="Primary Doctor" onChange={(e) => setForm({ ...form, primaryDoctorId: e.target.value })}>
                    {doctors.map((d) => (
                      <MenuItem key={d.id} value={d.id}>Dr. {d.firstName} {d.lastName}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          )}

          {activeStep === 1 && (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Phone" value={form.phone} onChange={set('phone')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Email" value={form.email} onChange={set('email')} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <TextField fullWidth label="Street Address" value={form.street} onChange={set('street')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="City" value={form.city} onChange={set('city')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="State" value={form.state} onChange={set('state')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="ZIP Code" value={form.zip} onChange={set('zip')} />
              </Grid>
            </Grid>
          )}

          {activeStep === 2 && (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>Insurance</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Insurance Provider" value={form.insProvider} onChange={set('insProvider')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Plan Name" value={form.insPlan} onChange={set('insPlan')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Member ID" value={form.insMemberId} onChange={set('insMemberId')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField fullWidth label="Group Number" value={form.insGroup} onChange={set('insGroup')} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography variant="subtitle1" fontWeight={600} sx={{ mt: 2, mb: 1 }}>Emergency Contact</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Name" value={form.ecName} onChange={set('ecName')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Relationship" value={form.ecRelationship} onChange={set('ecRelationship')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth label="Phone" value={form.ecPhone} onChange={set('ecPhone')} />
              </Grid>
            </Grid>
          )}

          {activeStep === 3 && (
            <Box>
              <Typography variant="h6" sx={{ mb: 2 }}>Review Information</Typography>
              <Grid container spacing={1}>
                {[
                  ['Name', `${form.firstName} ${form.lastName}`],
                  ['Date of Birth', form.dateOfBirth],
                  ['Gender', form.gender],
                  ['Phone', form.phone],
                  ['Email', form.email],
                  ['Address', `${form.street}, ${form.city}, ${form.state} ${form.zip}`],
                  ['Insurance', `${form.insProvider} — ${form.insPlan}`],
                  ['Emergency Contact', `${form.ecName} (${form.ecRelationship}) ${form.ecPhone}`],
                ].map(([label, value]) => (
                  <React.Fragment key={label}>
                    <Grid size={{ xs: 4 }}>
                      <Typography variant="body2" fontWeight={600}>{label}</Typography>
                    </Grid>
                    <Grid size={{ xs: 8 }}>
                      <Typography variant="body2">{value}</Typography>
                    </Grid>
                  </React.Fragment>
                ))}
              </Grid>
            </Box>
          )}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button disabled={activeStep === 0} onClick={() => setActiveStep((s) => s - 1)}>
              Back
            </Button>
            {activeStep < steps.length - 1 ? (
              <Button variant="contained" onClick={() => setActiveStep((s) => s + 1)}>
                Next
              </Button>
            ) : (
              <Button variant="contained" color="primary" onClick={handleSubmit} disabled={submitting || !form.firstName || !form.lastName}>
                {submitting ? 'Registering...' : 'Register Patient'}
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>

      <Snackbar open={snackbar} autoHideDuration={3000} onClose={() => setSnackbar(false)}>
        <Alert severity="success" onClose={() => setSnackbar(false)}>Patient registered successfully!</Alert>
      </Snackbar>
    </Box>
  );
};

export default FrontDeskPatientRegister;
