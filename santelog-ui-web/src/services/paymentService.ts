import { Invoice } from '../models';
import api from './api';

export const getInvoicesByPatient = async (patientId: string): Promise<Invoice[]> => {
  const { data } = await api.get<Invoice[]>('/invoices', { params: { patientId } });
  return data;
};

export const payInvoice = async (id: string, paymentMethod: string): Promise<Invoice> => {
  const { data } = await api.post<Invoice>(`/invoices/${id}/pay`, { paymentMethod });
  return data;
};

export const getOutstandingBalance = async (patientId: string): Promise<number> => {
  const { data } = await api.get<{ balance: number }>('/invoices/outstanding-balance', { params: { patientId } });
  return data.balance;
};
