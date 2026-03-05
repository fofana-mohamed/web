import React, { useState, useEffect } from 'react';
import {
  Typography, Box, Tabs, Tab, CircularProgress, Card, CardContent,
  Grid, Table, TableBody, TableCell, TableRow, Chip, Stack, Divider,
  IconButton, Tooltip,
} from '@mui/material';
import { QrCode2 } from '@mui/icons-material';
import { useParams } from 'react-router-dom';
import { Patient, Appointment, Prescription, MedicalRecord, ClinicalNote } from '../../models';
import { getPatientById } from '../../mocks/services/patientService';
import { getAppointmentsByPatient } from '../../mocks/services/appointmentService';
import { getPrescriptionsByPatient } from '../../mocks/services/prescriptionService';
import { getRecordsByPatient } from '../../mocks/services/medicalRecordService';
import { getNotesByPatient } from '../../mocks/services/clinicalNoteService';
import { StatusChip, PrescriptionQRDialog } from '../../components/common';

const DoctorPatientDetail: React.FC = () => {
  const { patientId } = useParams<{ patientId: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [notes, setNotes] = useState<ClinicalNote[]>([]);
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [qrRx, setQrRx] = useState<Prescription | null>(null);

  useEffect(() => {
    if (!patientId) return;
    Promise.all([
      getPatientById(patientId),
      getAppointmentsByPatient(patientId),
      getPrescriptionsByPatient(patientId),
      getRecordsByPatient(patientId),
      getNotesByPatient(patientId),
    ]).then(([pat, apts, rxs, recs, nts]) => {
      setPatient(pat || null);
      setAppointments(apts);
      setPrescriptions(rxs);
      setRecords(recs);
      setNotes(nts);
      setLoading(false);
    });
  }, [patientId]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;
  if (!patient) return <Typography>Patient not found.</Typography>;

  const age = new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear();

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4">{patient.firstName} {patient.lastName}</Typography>
        <Typography variant="body1" color="text.secondary">
          {age} yrs &middot; {patient.gender} &middot; DOB: {patient.dateOfBirth} &middot; {patient.bloodType || 'N/A'}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
          {patient.allergies.map((a) => <Chip key={a} label={a} color="error" size="small" />)}
          {patient.conditions.map((c) => <Chip key={c} label={c} size="small" variant="outlined" />)}
        </Stack>
      </Box>

      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label="Overview" />
        <Tab label={`Appointments (${appointments.length})`} />
        <Tab label={`Records (${records.length})`} />
        <Tab label={`Medications (${prescriptions.length})`} />
        <Tab label={`Notes (${notes.length})`} />
      </Tabs>

      {tab === 0 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1 }}>Contact</Typography>
                <Typography variant="body2">{patient.phone}</Typography>
                <Typography variant="body2">{patient.email}</Typography>
                <Typography variant="body2">{patient.address.street}, {patient.address.city}, {patient.address.state} {patient.address.zip}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1 }}>Insurance</Typography>
                <Typography variant="body2">{patient.insurance.provider} — {patient.insurance.planName}</Typography>
                <Typography variant="body2">Member: {patient.insurance.memberId}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1 }}>Emergency Contact</Typography>
                <Typography variant="body2">{patient.emergencyContact.name} ({patient.emergencyContact.relationship})</Typography>
                <Typography variant="body2">{patient.emergencyContact.phone}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {tab === 1 && (
        <Box>
          {appointments.sort((a, b) => b.date.localeCompare(a.date)).map((apt) => (
            <Card key={apt.id} sx={{ mb: 2 }}>
              <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography fontWeight={600}>{apt.type}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {apt.date} &middot; {apt.time.start} - {apt.time.end} &middot; {apt.location}
                  </Typography>
                  <Typography variant="body2">{apt.reason}</Typography>
                </Box>
                <StatusChip status={apt.status} />
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {tab === 2 && (
        <Box>
          {records.sort((a, b) => b.date.localeCompare(a.date)).map((rec) => (
            <Card key={rec.id} sx={{ mb: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography fontWeight={600}>{rec.title}</Typography>
                  <Chip label={rec.category.replace('-', ' ')} size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary">{rec.date} &middot; {rec.provider}</Typography>
                <Typography variant="body2" sx={{ mt: 0.5 }}>{rec.summary}</Typography>
                <Table size="small" sx={{ mt: 1 }}>
                  <TableBody>
                    {Object.entries(rec.details).map(([k, v]) => (
                      <TableRow key={k}>
                        <TableCell sx={{ fontWeight: 600, border: 0, py: 0.25, pl: 0, width: '40%' }}>{k}</TableCell>
                        <TableCell sx={{ border: 0, py: 0.25 }}>{v}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {tab === 3 && (
        <Box>
          {prescriptions.map((rx) => (
            <Card key={rx.id} sx={{ mb: 2 }}>
              <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography fontWeight={600}>{rx.medication} {rx.dosage}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {rx.frequency} &middot; {rx.instructions}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {rx.startDate} to {rx.endDate} &middot; Refills: {rx.refillsRemaining}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {(rx.status === 'active' || rx.status === 'refill-approved') && (
                    <Tooltip title="View QR Code">
                      <IconButton size="small" onClick={() => setQrRx(rx)}>
                        <QrCode2 />
                      </IconButton>
                    </Tooltip>
                  )}
                  <StatusChip status={rx.status} />
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      <PrescriptionQRDialog open={!!qrRx} onClose={() => setQrRx(null)} prescription={qrRx} />

      {tab === 4 && (
        <Box>
          {notes.sort((a, b) => b.date.localeCompare(a.date)).map((note) => (
            <Card key={note.id} sx={{ mb: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography fontWeight={600}>{note.title}</Typography>
                  <Chip label={note.signed ? 'Signed' : 'Unsigned'} size="small" color={note.signed ? 'success' : 'warning'} />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{note.date}</Typography>
                <Divider sx={{ my: 1 }} />
                <Typography variant="subtitle2" color="primary">Subjective</Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>{note.content.subjective}</Typography>
                <Typography variant="subtitle2" color="primary">Objective</Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>{note.content.objective}</Typography>
                <Typography variant="subtitle2" color="primary">Assessment</Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>{note.content.assessment}</Typography>
                <Typography variant="subtitle2" color="primary">Plan</Typography>
                <Typography variant="body2">{note.content.plan}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default DoctorPatientDetail;
