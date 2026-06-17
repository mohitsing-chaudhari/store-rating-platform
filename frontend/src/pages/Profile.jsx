import React, { useState } from 'react';
import { 
  Typography, Paper, Box, TextField, Button, Alert, 
  Divider, Dialog, DialogTitle, DialogContent, DialogActions,
  Avatar, Stack
} from '@mui/material';
import { User, Lock, Mail, Shield, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Profile = () => {
  const { user } = useAuth();
  const [success, setSuccess] = useState('');

  // Password Change State
  const [passDialogOpen, setPassOpen] = useState(false);
  const [passData, setPassData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passError, setPassError] = useState('');
  const [passLoading, setPassLoading] = useState(false);

  const handleChangePassword = async () => {
    setPassError('');
    if (passData.newPassword !== passData.confirmPassword) {
      return setPassError('New passwords do not match');
    }

    setPassLoading(true);
    try {
      await api.put('/auth/change-password', {
        currentPassword: passData.currentPassword,
        newPassword: passData.newPassword
      });
      setSuccess('Password changed successfully');
      setPassOpen(false);
      setPassData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setPassError(err.response?.data?.error || 'Failed to change password');
    } finally {
      setPassLoading(false);
    }
  };

  const infoFields = [
    { label: 'Full Name', value: user?.name, icon: <User size={20} /> },
    { label: 'Email Address', value: user?.email, icon: <Mail size={20} /> },
    { label: 'Account Role', value: user?.role, icon: <Shield size={20} /> },
    { label: 'Primary Address', value: user?.address || 'Not provided', icon: <MapPin size={20} /> },
  ];

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', py: { xs: 2, md: 4 } }}>
      <Typography 
        variant="h4" 
        sx={{ 
          fontWeight: 900, 
          mb: 4, 
          color: 'text.primary',
          fontSize: { xs: '1.75rem', md: '2.125rem' }
        }}
      >
        Profile Settings
      </Typography>
      
      {success && <Alert severity="success" sx={{ mb: 4, borderRadius: '16px', fontWeight: 600 }}>{success}</Alert>}

      <Stack spacing={3}>
        <Paper 
          elevation={0} 
          sx={{ 
            p: { xs: 3, md: 4 }, 
            borderRadius: '32px', 
            border: '1px solid', 
            borderColor: 'divider',
            background: 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'center', sm: 'flex-start' }, mb: 4, gap: 3, textAlign: { xs: 'center', sm: 'left' } }}>
            <Avatar 
              sx={{ 
                width: { xs: 80, md: 100 }, 
                height: { xs: 80, md: 100 }, 
                bgcolor: 'primary.main',
                fontSize: { xs: '2rem', md: '2.5rem' },
                fontWeight: 800,
                boxShadow: '0 8px 24px rgba(118, 75, 162, 0.25)'
              }}
            >
              {user?.name?.charAt(0)}
            </Avatar>
            <Box sx={{ pt: { sm: 1 } }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>{user?.name}</Typography>
              <Typography sx={{ color: 'text.primary', opacity: 0.7, fontWeight: 600 }}>{user?.role} Account</Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 4 }} />

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: { xs: 2, md: 3 } }}>
            {infoFields.map((field) => (
              <Box key={field.label}>
                <Typography 
                  variant="caption" 
                  sx={{ color: 'text.primary', fontWeight: 800, textTransform: 'uppercase', ml: 0.5, letterSpacing: '0.05em' }}
                >
                  {field.label}
                </Typography>
                <Box 
                  sx={{ 
                    mt: 0.75, 
                    p: 2, 
                    bgcolor: '#f8f9fa', 
                    borderRadius: '16px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1.5,
                    border: '1px solid transparent',
                    transition: 'all 0.2s',
                    '&:hover': { bgcolor: '#ffffff', borderColor: 'divider', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }
                  }}
                >
                  <Box sx={{ color: 'primary.main', display: 'flex' }}>{field.icon}</Box>
                  <Typography sx={{ fontWeight: 600, color: 'text.primary', wordBreak: 'break-word' }}>{field.value}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Paper>

        <Paper 
          elevation={0} 
          sx={{ 
            p: { xs: 3, md: 4 }, 
            borderRadius: '32px', 
            border: '2px solid', 
            borderColor: 'divider',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 3,
            textAlign: { xs: 'center', sm: 'left' }
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: 'center', gap: 2.5 }}>
            <Box 
              sx={{ 
                p: 2, 
                bgcolor: 'error.light', 
                color: 'error.main', 
                borderRadius: '18px',
                display: 'flex',
                boxShadow: '0 4px 12px rgba(211, 47, 47, 0.1)'
              }}
            >
              <Lock size={28} />
            </Box>
            <Box>
              <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>Security & Password</Typography>
              <Typography variant="body2" sx={{ color: 'text.primary', opacity: 0.7, fontWeight: 500 }}>
                Maintain your account safety by updating your password regularly
              </Typography>
            </Box>
          </Box>
          <Button 
            variant="contained" 
            color="primary"
            onClick={() => setPassOpen(true)}
            sx={{ 
              px: 3, 
              py: 1.2, 
              borderRadius: '12px',
              fontWeight: 700,
              width: { xs: '100%', sm: 'auto' },
              boxShadow: '0 4px 12px rgba(118, 75, 162, 0.2)',
              textTransform: 'none',
              fontSize: '0.95rem'
            }}
          >
            Change Password
          </Button>
        </Paper>
      </Stack>

      {/* Password Change Dialog */}
      <Dialog 
        open={passDialogOpen} 
        onClose={() => setPassOpen(false)}
        PaperProps={{
          sx: { borderRadius: '24px', p: 1, maxWidth: '400px', width: '100%' }
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, textAlign: 'center', pt: 3, color: '#000000' }}>
          Update Password
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 1 }}>
            {passError && <Alert severity="error" sx={{ mb: 2, borderRadius: '12px' }}>{passError}</Alert>}
            <TextField
              fullWidth
              label="Current Password"
              type="password"
              margin="normal"
              value={passData.currentPassword}
              onChange={(e) => setPassData({ ...passData, currentPassword: e.target.value })}
              sx={{ 
                '& .MuiOutlinedInput-root': { borderRadius: '12px' },
                '& .MuiInputLabel-root': { color: '#000000', fontWeight: 600 },
                '& .MuiOutlinedInput-input': { color: '#000000' }
              }}
            />
            <TextField
              fullWidth
              label="New Password"
              type="password"
              margin="normal"
              value={passData.newPassword}
              onChange={(e) => setPassData({ ...passData, newPassword: e.target.value })}
              sx={{ 
                '& .MuiOutlinedInput-root': { borderRadius: '12px' },
                '& .MuiInputLabel-root': { color: '#000000', fontWeight: 600 },
                '& .MuiOutlinedInput-input': { color: '#000000' }
              }}
            />
            <TextField
              fullWidth
              label="Confirm New Password"
              type="password"
              margin="normal"
              value={passData.confirmPassword}
              onChange={(e) => setPassData({ ...passData, confirmPassword: e.target.value })}
              sx={{ 
                '& .MuiOutlinedInput-root': { borderRadius: '12px' },
                '& .MuiInputLabel-root': { color: '#000000', fontWeight: 600 },
                '& .MuiOutlinedInput-input': { color: '#000000' }
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 1 }}>
          <Button 
            onClick={() => setPassOpen(false)}
            sx={{ fontWeight: 700, color: '#000000' }}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            fullWidth
            onClick={handleChangePassword}
            disabled={passLoading || !passData.currentPassword || !passData.newPassword}
            sx={{ 
              borderRadius: '12px', 
              py: 1.2, 
              fontWeight: 700,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            {passLoading ? "Updating..." : "Save Password"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Profile;
