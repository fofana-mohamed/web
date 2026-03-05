import React, { useState, useEffect } from 'react';
import {
  Typography, Box, TextField, CircularProgress, Grid, InputAdornment,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { Patient } from '../../models';
import { getAllPatients } from '../../mocks/services/patientService';
import { PatientSummaryCard, EmptyState } from '../../components/common';

const DoctorPatientList: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getAllPatients().then((p) => {
      setPatients(p);
      setLoading(false);
    });
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  const q = search.toLowerCase();
  const filtered = patients.filter(
    (p) => p.firstName.toLowerCase().includes(q) || p.lastName.toLowerCase().includes(q) || p.email.toLowerCase().includes(q)
  );

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Patients</Typography>
      <TextField
        fullWidth
        placeholder="Search patients by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
        }}
      />
      {filtered.length === 0 ? (
        <EmptyState message="No patients found" />
      ) : (
        <Grid container spacing={2}>
          {filtered.map((p) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={p.id}>
              <PatientSummaryCard patient={p} onClick={() => navigate(`/doctor/patients/${p.id}`)} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default DoctorPatientList;
