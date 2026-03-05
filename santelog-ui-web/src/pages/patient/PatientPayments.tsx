import React, { useState, useEffect } from 'react';
import {
  Typography, Box, Card, CardContent, Grid, Tabs, Tab,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Button, Chip, CircularProgress,
} from '@mui/material';
import { Payment, Receipt, CheckCircle } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { Invoice } from '../../models';
import { getInvoicesByPatient, getOutstandingBalance, payInvoice } from '../../mocks/services/paymentService';
import { getPatientByUserId } from '../../mocks/services/patientService';
import { StatusChip, PaymentConfirmDialog } from '../../components/common';

const PatientPayments: React.FC = () => {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(0);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const loadData = async () => {
    if (!user) return;
    const patient = await getPatientByUserId(user.id);
    if (!patient) return;
    const [invs, bal] = await Promise.all([
      getInvoicesByPatient(patient.id),
      getOutstandingBalance(patient.id),
    ]);
    setInvoices(invs);
    setBalance(bal);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [user]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePay = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setDialogOpen(true);
  };

  const handleConfirmPay = async (invoiceId: string, paymentMethod: string) => {
    await payInvoice(invoiceId, paymentMethod);
    await loadData();
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>;

  const outstanding = invoices.filter((inv) => inv.status !== 'paid');
  const paid = invoices.filter((inv) => inv.status === 'paid');
  const displayed = tab === 0 ? outstanding : paid;

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>Payments</Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Payment sx={{ fontSize: 40, color: 'error.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>${balance.toFixed(2)}</Typography>
              <Typography variant="body2" color="text.secondary">Outstanding Balance</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Receipt sx={{ fontSize: 40, color: 'warning.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{outstanding.length}</Typography>
              <Typography variant="body2" color="text.secondary">Unpaid Invoices</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <CheckCircle sx={{ fontSize: 40, color: 'success.main', mb: 1 }} />
              <Typography variant="h4" fontWeight={700}>{paid.length}</Typography>
              <Typography variant="body2" color="text.secondary">Paid Invoices</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab label={`Outstanding (${outstanding.length})`} />
        <Tab label={`Paid (${paid.length})`} />
      </Tabs>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Description</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Date</TableCell>
              <TableCell align="right">Amount</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {displayed.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Typography color="text.secondary" sx={{ py: 3 }}>
                    {tab === 0 ? 'No outstanding invoices' : 'No paid invoices'}
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              displayed.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell>{inv.description}</TableCell>
                  <TableCell>
                    <Chip
                      label={inv.type === 'service' ? 'Service' : 'No-Show Penalty'}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>{inv.date}</TableCell>
                  <TableCell align="right">${inv.amount.toFixed(2)}</TableCell>
                  <TableCell><StatusChip status={inv.status} /></TableCell>
                  <TableCell>
                    {inv.status === 'paid' ? (
                      <Typography variant="body2" color="text.secondary">
                        {inv.paymentMethod} - {inv.paidDate}
                      </Typography>
                    ) : (
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handlePay(inv)}
                      >
                        Pay Now
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <PaymentConfirmDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        invoice={selectedInvoice}
        onConfirm={handleConfirmPay}
      />
    </Box>
  );
};

export default PatientPayments;
