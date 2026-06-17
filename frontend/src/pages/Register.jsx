import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  TextField, Button, Typography, Container, Box, Alert, 
  Paper, InputAdornment, IconButton, Fade, CircularProgress,
  Grid
} from '@mui/material';
import { User, Mail, Lock, UserPlus, Eye, EyeOff, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setGeneralError('');
    setLoading(true);

    try {
      await api.post('/auth/register', formData);
      navigate('/login', { state: { message: 'Registration successful. Please login.' } });
    } catch (err) {
      if (err.response?.data?.errors) {
        const fieldErrors = {};
        err.response.data.errors.forEach(error => {
          fieldErrors[error.path] = error.msg;
        });
        setErrors(fieldErrors);
      } else {
        setGeneralError(err.response?.data?.error || 'Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const fieldStyles = {
    '& .MuiOutlinedInput-root': {
      borderRadius: '14px',
      backgroundColor: '#ffffff',
      transition: 'all 0.2s ease-in-out',
      '&:hover': {
        backgroundColor: '#fcfcfc',
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: 'primary.main',
        }
      },
      '&.Mui-focused': {
        '& .MuiOutlinedInput-notchedOutline': {
          borderWidth: '2px',
        }
      }
    },
    '& .MuiInputLabel-root': { 
      color: '#000000', 
      fontWeight: 500,
      '&.Mui-focused': { fontWeight: 700 }
    },
    '& .MuiOutlinedInput-input': { 
      color: '#000000',
      fontWeight: 500
    }
  };

  return (
    <Container maxWidth="md" sx={{ px: { xs: 2, sm: 0 }, py: 6, display: 'flex', justifyContent: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: '650px' }}
      >
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, sm: 6 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: '32px',
            border: '1px solid rgba(255, 255, 255, 0.8)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
          }}
        >
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 2.5,
              color: 'white',
              boxShadow: '0 8px 16px rgba(118, 75, 162, 0.25)',
            }}
          >
            <UserPlus size={28} />
          </Box>

          <Typography 
            variant="h4" 
            sx={{ 
              fontWeight: 900, 
              mb: 1,
              letterSpacing: '-0.03em',
              color: '#000000',
              textAlign: 'center'
            }}
          >
            Create Your Account
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              mb: 5, 
              textAlign: 'center', 
              color: '#000000', 
              fontWeight: 500,
              opacity: 0.7
            }}
          >
            Enter your details to join the Store-Rating community
          </Typography>

          {generalError && (
            <Fade in={!!generalError}>
              <Alert 
                severity="error" 
                sx={{ 
                  mb: 4, 
                  width: '100%', 
                  borderRadius: '16px',
                  fontWeight: 600
                }}
              >
                {generalError}
              </Alert>
            </Fade>
          )}

          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={!!errors.name}
                  helperText={errors.name}
                  placeholder="John Doe"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <User size={19} color="#000000" />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldStyles}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  placeholder="john@example.com"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Mail size={19} color="#000000" />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldStyles}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Physical Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  error={!!errors.address}
                  helperText={errors.address}
                  placeholder="123 Main St, City, Country"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <MapPin size={19} color="#000000" />
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldStyles}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Secure Password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  error={!!errors.password}
                  helperText={errors.password}
                  placeholder="••••••••"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock size={19} color="#000000" />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          size="small"
                        >
                          {showPassword ? <EyeOff size={19} color="#000000" /> : <Eye size={19} color="#000000" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={fieldStyles}
                />
              </Grid>
            </Grid>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 5,
                mb: 3,
                py: 2,
                borderRadius: '16px',
                fontSize: '1.05rem',
                fontWeight: 800,
                letterSpacing: '0.02em',
                textTransform: 'none',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                boxShadow: '0 12px 24px rgba(118, 75, 162, 0.3)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #5a6fd6 0%, #6b4492 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 15px 30px rgba(118, 75, 162, 0.4)',
                },
                '&:active': {
                  transform: 'translateY(0)',
                }
              }}
            >
              {loading ? <CircularProgress size={26} color="inherit" /> : 'Create My Account'}
            </Button>
            
            <Box sx={{ textAlign: 'center', mt: 1 }}>
              <Typography variant="body1" sx={{ color: '#000000', fontWeight: 600 }}>
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  style={{ 
                    color: '#764ba2', 
                    textDecoration: 'none', 
                    fontWeight: 900,
                    marginLeft: '4px'
                  }}
                >
                  Sign In here
                </Link>
              </Typography>
            </Box>
          </form>
        </Paper>
      </motion.div>
    </Container>
  );
};

export default Register;
