import React, { useState, useEffect } from 'react';
import {
  Typography, Box, Card, CardContent, Button, TextField, Grid,
  CircularProgress, Chip, Divider, Dialog, DialogTitle, DialogContent,
  DialogActions, MenuItem, Select, FormControl, InputLabel,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { ClinicalNote, Patient } from '../../models';
import { getNotesByDoctor, createNote, signNote } from '../../mocks/services/clinicalNoteService';
import { getAllPatients } from '../../mocks/services/patientService';
import { EmptyState } from '../../components/common';

const DoctorClinicalNotes: React.FC = () => {
  const { user } = useAuth();
  const [notes, setNotes] = useState<ClinicalNote[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [patientNames, setPatientNames] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    patientId: '',
    title: '',
    subjective: '',
    objective: '',
    assessment: '',
    plan: '',
  });

  useEffect(() => {
    if (!user) return;
    Promise.all([getNotesByDoctor(user.id), getAllPatients()]).then(([n, p]) => {
      setNotes(n);
      setPatients(p);
      const names: Record<string, string> = {};
      p.forEach((pat) => { names[pat.id] = `${pat.firstName} ${pat.lastName}`; });
      setPatientNames(names);
      setLoading(false);
    });
  }, [user]);

  const handleCreate = async () => {
    if (!user) return;
    const newNote = await createNote({
      patientId: form.patientId,
      doctorId: user.id,
      date: '2026-03-02',
      type: 'soap',
      title: form.title,
      content: {
        subjective: form.subjective,
        objective: form.objective,
        assessment: form.assessment,
        plan: form.plan,
      },
      signed: false,
    });
    setNotes((prev) => [newNote, ...prev]);
    setDialogOpen(false);
    setForm({ patientId: '', title: '', subjective: '', objective: '', assessment: '', plan: '' });
  };

  const handleSign = async (id: string) => {
    const signed = await signNote(id);
    setNotes((prev) => prev.map((n) => (n.id === id ? signed : n)));
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Clinical Notes</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => setDialogOpen(true)}>
          New Note
        </Button>
      </Box>

      {notes.length === 0 ? (
        <EmptyState message="No clinical notes" />
      ) : (
        notes.sort((a, b) => b.date.localeCompare(a.date)).map((note) => (
          <Card key={note.id} sx={{ mb: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Box>
                  <Typography fontWeight={600}>{note.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {patientNames[note.patientId]} &middot; {note.date}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Chip label={note.signed ? 'Signed' : 'Unsigned'} size="small" color={note.signed ? 'success' : 'warning'} />
                  {!note.signed && (
                    <Button size="small" variant="outlined" onClick={() => handleSign(note.id)}>Sign</Button>
                  )}
                </Box>
              </Box>
              <Divider sx={{ my: 1 }} />
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle2" color="primary">Subjective</Typography>
                  <Typography variant="body2">{note.content.subjective}</Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle2" color="primary">Objective</Typography>
                  <Typography variant="body2">{note.content.objective}</Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle2" color="primary">Assessment</Typography>
                  <Typography variant="body2">{note.content.assessment}</Typography>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Typography variant="subtitle2" color="primary">Plan</Typography>
                  <Typography variant="body2">{note.content.plan}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>New SOAP Note</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>Patient</InputLabel>
              <Select value={form.patientId} label="Patient" onChange={(e) => setForm({ ...form, patientId: e.target.value })}>
                {patients.map((p) => (
                  <MenuItem key={p.id} value={p.id}>{p.firstName} {p.lastName}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField label="Title" fullWidth value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            <TextField label="Subjective" fullWidth multiline rows={3} value={form.subjective} onChange={(e) => setForm({ ...form, subjective: e.target.value })} />
            <TextField label="Objective" fullWidth multiline rows={3} value={form.objective} onChange={(e) => setForm({ ...form, objective: e.target.value })} />
            <TextField label="Assessment" fullWidth multiline rows={3} value={form.assessment} onChange={(e) => setForm({ ...form, assessment: e.target.value })} />
            <TextField label="Plan" fullWidth multiline rows={3} value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value })} />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreate} disabled={!form.patientId || !form.title}>
            Create Note
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DoctorClinicalNotes;
