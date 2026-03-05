import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Container,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Paper,
  CircularProgress,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { RoleSelector } from '../components/common';
import { useAuth } from '../context/AuthContext';
import { Role, User } from '../models';
import { getUsersByRole } from '../mocks/services/userService';

const LoginPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedRole) {
      setLoading(true);
      setSelectedUserId('');
      getUsersByRole(selectedRole).then((u) => {
        setUsers(u);
        setLoading(false);
      });
    }
  }, [selectedRole]);

  const handleLogin = () => {
    const user = users.find((u) => u.id === selectedUserId);
    if (user) {
      login(user);
      navigate(`/${user.role}/dashboard`);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="md">
        <Paper sx={{ p: 5, textAlign: 'center' }}>
          <Typography variant="h3" color="primary" gutterBottom fontWeight={700}>
            SanteLog
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
            Medical Practice Management
          </Typography>

          <Typography variant="subtitle1" sx={{ mb: 2 }}>
            Select your role to continue
          </Typography>

          <RoleSelector onSelect={setSelectedRole} selectedRole={selectedRole} />

          {selectedRole && (
            <Box sx={{ mt: 4, maxWidth: 360, mx: 'auto' }}>
              {loading ? (
                <CircularProgress size={24} />
              ) : (
                <>
                  <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel>Select User</InputLabel>
                    <Select
                      value={selectedUserId}
                      label="Select User"
                      onChange={(e) => setSelectedUserId(e.target.value)}
                    >
                      {users.map((u) => (
                        <MenuItem key={u.id} value={u.id}>
                          {u.firstName} {u.lastName}
                          {(u as any).specialty ? ` — ${(u as any).specialty}` : ''}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <Button
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={!selectedUserId}
                    onClick={handleLogin}
                  >
                    Sign In
                  </Button>
                </>
              )}
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginPage;
