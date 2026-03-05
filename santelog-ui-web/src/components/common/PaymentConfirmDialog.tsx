import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button,
  Typography, Box, FormControl, InputLabel, Select, MenuItem,
  CircularProgress,
} from '@mui/material';
import { Invoice } from '../../models';

const paymentMethods = ['Credit Card', 'Debit Card', 'Insurance', 'HSA/FSA', 'Bank Transfer'];

interface PaymentConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  invoice: Invoice | null;
  onConfirm: (invoiceId: string, paymentMethod: string) => Promise<void>;
}

const PaymentConfirmDialog: React.FC<PaymentConfirmDialogProps> = ({ open, onClose, invoice, onConfirm }) => {
  const [method, setMethod] = useState('');
  const [loading, setLoading] = useState(false);

  if (!invoice) return null;

  const handlePay = async () => {
    if (!method) return;
    setLoading(true);
    try {
      await onConfirm(invoice.id, method);
      setMethod('');
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;
    setMethod('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
      <DialogTitle>Confirm Payment</DialogTitle>
      <DialogContent>
        <Box sx={{ mb: 2, mt: 1 }}>
          <Typography variant="subtitle1" fontWeight={600}>{invoice.description}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Date: {invoice.date}
          </Typography>
          <Typography variant="h5" fontWeight={700} sx={{ mt: 2 }}>
            ${invoice.amount.toFixed(2)}
          </Typography>
        </Box>
        <FormControl fullWidth sx={{ mt: 1 }}>
          <InputLabel>Payment Method</InputLabel>
          <Select
            value={method}
            label="Payment Method"
            onChange={(e) => setMethod(e.target.value)}
            disabled={loading}
          >
            {paymentMethods.map((m) => (
              <MenuItem key={m} value={m}>{m}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handlePay}
          disabled={!method || loading}
          startIcon={loading ? <CircularProgress size={18} /> : undefined}
        >
          {loading ? 'Processing...' : 'Pay Now'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PaymentConfirmDialog;
