import React, { useState, useEffect } from 'react';
import { Typography, Paper, Grid, Card, CardContent, Box, Button, CircularProgress, Alert } from '@mui/material';
import { Users, Store, Star, UserPlus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/dashboard');
        setStats(response.data);
      } catch (err) {
        setError('Failed to fetch dashboard statistics');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Typography 
        variant="h4" 
        sx={{ 
          fontWeight: 900, 
          mb: 4, 
          color: 'text.primary',
          fontSize: { xs: '1.75rem', md: '2.125rem' }
        }}
      >
        Admin Dashboard
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Card 
            elevation={0} 
            sx={{ 
              borderRadius: '24px', 
              border: '1px solid', 
              borderColor: 'divider',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
              transition: 'transform 0.2s',
              '&:hover': { transform: 'translateY(-4px)' }
            }}
          >
            <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center' }}>
              <Box sx={{ 
                bgcolor: 'primary.main', 
                p: 2, 
                borderRadius: '16px', 
                mr: 2, 
                display: 'flex',
                boxShadow: '0 8px 16px rgba(118, 75, 162, 0.2)'
              }}>
                <Users color="#fff" size={28} />
              </Box>
              <Box>
                <Typography sx={{ color: 'text.primary', fontWeight: 700, opacity: 0.7, fontSize: '0.875rem', textTransform: 'uppercase' }}>
                  Total Users
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, color: 'text.primary' }}>
                  {stats?.totalUsers}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Card 
            elevation={0} 
            sx={{ 
              borderRadius: '24px', 
              border: '1px solid', 
              borderColor: 'divider',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
              transition: 'transform 0.2s',
              '&:hover': { transform: 'translateY(-4px)' }
            }}
          >
            <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center' }}>
              <Box sx={{ 
                bgcolor: '#10b981', 
                p: 2, 
                borderRadius: '16px', 
                mr: 2, 
                display: 'flex',
                boxShadow: '0 8px 16px rgba(16, 185, 129, 0.2)'
              }}>
                <Store color="#fff" size={28} />
              </Box>
              <Box>
                <Typography sx={{ color: 'text.primary', fontWeight: 700, opacity: 0.7, fontSize: '0.875rem', textTransform: 'uppercase' }}>
                  Total Stores
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, color: 'text.primary' }}>
                  {stats?.totalStores}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={12} md={4}>
          <Card 
            elevation={0} 
            sx={{ 
              borderRadius: '24px', 
              border: '1px solid', 
              borderColor: 'divider',
              background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
              transition: 'transform 0.2s',
              '&:hover': { transform: 'translateY(-4px)' }
            }}
          >
            <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center' }}>
              <Box sx={{ 
                bgcolor: '#f59e0b', 
                p: 2, 
                borderRadius: '16px', 
                mr: 2, 
                display: 'flex',
                boxShadow: '0 8px 16px rgba(245, 158, 11, 0.2)'
              }}>
                <Star color="#fff" size={28} />
              </Box>
              <Box>
                <Typography sx={{ color: 'text.primary', fontWeight: 700, opacity: 0.7, fontSize: '0.875rem', textTransform: 'uppercase' }}>
                  Total Ratings
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, color: 'text.primary' }}>
                  {stats?.totalRatings}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: 'text.primary' }}>
        Quick Management
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Button 
            fullWidth 
            variant="contained" 
            component={Link} 
            to="/admin/users" 
            startIcon={<UserPlus size={22} />}
            sx={{ 
              py: 2.5, 
              borderRadius: '20px', 
              fontSize: '1.1rem',
              fontWeight: 700,
              boxShadow: '0 10px 20px rgba(118, 75, 162, 0.15)',
              '&:hover': { transform: 'translateY(-2px)' }
            }}
          >
            Manage User Base
          </Button>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Button 
            fullWidth 
            variant="outlined" 
            component={Link} 
            to="/admin/stores" 
            startIcon={<ShoppingBag size={22} />}
            sx={{ 
              py: 2.5, 
              borderRadius: '20px', 
              fontSize: '1.1rem',
              fontWeight: 700,
              borderWidth: '2px',
              '&:hover': { borderWidth: '2px', transform: 'translateY(-2px)' }
            }}
          >
            Manage Store Listings
          </Button>
        </Grid>
      </Grid>

      <Paper 
        elevation={0}
        sx={{ 
          p: { xs: 3, md: 5 }, 
          mt: 6, 
          borderRadius: '32px',
          border: '1px solid',
          borderColor: 'divider',
          background: 'rgba(255, 255, 255, 0.5)',
          backdropFilter: 'blur(10px)'
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, color: 'text.primary' }}>
          Platform Overview
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.primary', opacity: 0.8, lineHeight: 1.7, fontWeight: 500 }}>
          As an administrator, you have full control over the Store-Rating platform. You can monitor user registrations, manage store ownership, and ensure the integrity of the rating system. Use the quick actions above to navigate through different management modules.
        </Typography>
      </Paper>
    </Box>
  );
};

export default AdminDashboard;
