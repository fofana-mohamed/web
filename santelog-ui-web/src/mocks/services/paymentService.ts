import { Invoice } from '../../models';
import { invoices } from '../data';

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export const getInvoicesByPatient = async (patientId: string): Promise<Invoice[]> => {
  await delay();
  return invoices.filter((inv) => inv.patientId === patientId);
};

export const payInvoice = async (id: string, paymentMethod: string): Promise<Invoice> => {
  await delay();
  const invoice = invoices.find((inv) => inv.id === id);
  if (!invoice) throw new Error('Invoice not found');
  invoice.status = 'paid';
  invoice.paidDate = '2026-03-02';
  invoice.paymentMethod = paymentMethod;
  return { ...invoice };
};

export const getOutstandingBalance = async (patientId: string): Promise<number> => {
  await delay();
  return invoices
    .filter((inv) => inv.patientId === patientId && inv.status !== 'paid')
    .reduce((sum, inv) => sum + inv.amount, 0);
};
