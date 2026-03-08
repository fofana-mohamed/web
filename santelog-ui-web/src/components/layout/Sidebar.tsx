import React from 'react';
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
} from '@mui/material';
import {
  Dashboard,
  CalendarMonth,
  Message,
  FolderShared,
  Medication,
  Person,
  Schedule,
  People,
  NoteAlt,
  HowToReg,
  Search,
  PersonAdd,
  EventNote,
  Payment,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Role } from '../../models';

const DRAWER_WIDTH = 240;

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactElement;
}

const navByRole: Record<Role, NavItem[]> = {
  patient: [
    { label: 'Dashboard', path: '/patient/dashboard', icon: <Dashboard /> },
    { label: 'Appointments', path: '/patient/appointments', icon: <CalendarMonth /> },
    { label: 'Messages', path: '/patient/messages', icon: <Message /> },
    { label: 'Medical Records', path: '/patient/records', icon: <FolderShared /> },
    { label: 'Prescriptions', path: '/patient/prescriptions', icon: <Medication /> },
    { label: 'Payments', path: '/patient/payments', icon: <Payment /> },
    { label: 'Profile', path: '/patient/profile', icon: <Person /> },
  ],
  doctor: [
    { label: 'Dashboard', path: '/doctor/dashboard', icon: <Dashboard /> },
    { label: 'Schedule', path: '/doctor/schedule', icon: <Schedule /> },
    { label: 'Calendar', path: '/doctor/calendar', icon: <CalendarMonth /> },
    { label: 'Patients', path: '/doctor/patients', icon: <People /> },
    { label: 'Clinical Notes', path: '/doctor/notes', icon: <NoteAlt /> },
    { label: 'Messages', path: '/doctor/messages', icon: <Message /> },
  ],
  frontdesk: [
    { label: 'Dashboard', path: '/frontdesk/dashboard', icon: <Dashboard /> },
    { label: 'Check-In', path: '/frontdesk/checkin', icon: <HowToReg /> },
    { label: 'Scheduling', path: '/frontdesk/scheduling', icon: <EventNote /> },
    { label: 'Calendar', path: '/frontdesk/calendar', icon: <CalendarMonth /> },
    { label: 'Patient Lookup', path: '/frontdesk/lookup', icon: <Search /> },
    { label: 'Registration', path: '/frontdesk/register', icon: <PersonAdd /> },
  ],
};

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return null;

  const items = navByRole[user.role] || [];

  return (
    <Drawer
      variant="persistent"
      open={open}
      sx={{
        width: open ? DRAWER_WIDTH : 0,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
        },
      }}
    >
      <Toolbar />
      <Box sx={{ overflow: 'auto', mt: 1 }}>
        <List>
          {items.map((item) => (
            <ListItemButton
              key={item.path}
              selected={location.pathname === item.path}
              onClick={() => { navigate(item.path); onClose(); }}
              sx={{ mx: 1, borderRadius: 2, mb: 0.5 }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export { DRAWER_WIDTH };
export default Sidebar;
