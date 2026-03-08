import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import { AuthProvider } from './context/AuthContext';
import { AppShell, ProtectedRoute } from './components/layout';
import { ErrorBoundary } from './components/common';
import LoginPage from './pages/LoginPage';
import NotFoundPage from './pages/NotFoundPage';
import { PatientDashboard, PatientAppointments, PatientMessages, PatientMedicalRecords, PatientPrescriptions, PatientPayments, PatientProfile } from './pages/patient';
import { DoctorDashboard, DoctorSchedule, DoctorPatientList, DoctorPatientDetail, DoctorClinicalNotes, DoctorMessages, DoctorCalendar } from './pages/doctor';
import { FrontDeskDashboard, FrontDeskCheckIn, FrontDeskScheduling, FrontDeskPatientLookup, FrontDeskPatientRegister, FrontDeskCalendar } from './pages/frontdesk';

const App: React.FC = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <ErrorBoundary>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          {/* Patient routes */}
          <Route path="/patient" element={<ProtectedRoute allowedRoles={['patient']}><AppShell /></ProtectedRoute>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<PatientDashboard />} />
            <Route path="appointments" element={<PatientAppointments />} />
            <Route path="messages" element={<PatientMessages />} />
            <Route path="records" element={<PatientMedicalRecords />} />
            <Route path="prescriptions" element={<PatientPrescriptions />} />
            <Route path="payments" element={<PatientPayments />} />
            <Route path="profile" element={<PatientProfile />} />
          </Route>

          {/* Doctor routes */}
          <Route path="/doctor" element={<ProtectedRoute allowedRoles={['doctor']}><AppShell /></ProtectedRoute>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DoctorDashboard />} />
            <Route path="schedule" element={<DoctorSchedule />} />
            <Route path="calendar" element={<DoctorCalendar />} />
            <Route path="patients" element={<DoctorPatientList />} />
            <Route path="patients/:patientId" element={<DoctorPatientDetail />} />
            <Route path="notes" element={<DoctorClinicalNotes />} />
            <Route path="messages" element={<DoctorMessages />} />
          </Route>

          {/* Front Desk routes */}
          <Route path="/frontdesk" element={<ProtectedRoute allowedRoles={['frontdesk']}><AppShell /></ProtectedRoute>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<FrontDeskDashboard />} />
            <Route path="checkin" element={<FrontDeskCheckIn />} />
            <Route path="scheduling" element={<FrontDeskScheduling />} />
            <Route path="calendar" element={<FrontDeskCalendar />} />
            <Route path="lookup" element={<FrontDeskPatientLookup />} />
            <Route path="register" element={<FrontDeskPatientRegister />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </ErrorBoundary>
  </ThemeProvider>
);

export default App;
