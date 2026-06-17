import React, { useState, useEffect } from 'react';
import { Typography, Paper, Grid, Card, CardContent, Box, Button, CircularProgress, Alert, Rating } from '@mui/material';
import { BarChart2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const StoreOwnerDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/store-owner/dashboard');
        setStats(response.data);
      } catch (err) {
        setError('Failed to fetch store statistics');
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
        Store Owner Dashboard
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 6 }}>
        <Grid item xs={12} md={6}>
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
                bgcolor: '#3b82f6', 
                p: 2, 
                borderRadius: '16px', 
                mr: 2, 
                display: 'flex',
                boxShadow: '0 8px 16px rgba(59, 130, 246, 0.2)'
              }}>
                <ShoppingBag color="#fff" size={28} />
              </Box>
              <Box>
                <Typography sx={{ color: 'text.primary', fontWeight: 700, opacity: 0.7, fontSize: '0.875rem', textTransform: 'uppercase' }}>
                  My Stores
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 900, color: 'text.primary' }}>
                  {stats?.totalStores}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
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
                <BarChart2 color="#fff" size={28} />
              </Box>
              <Box>
                <Typography sx={{ color: 'text.primary', fontWeight: 700, opacity: 0.7, fontSize: '0.875rem', textTransform: 'uppercase' }}>
                  Average Rating
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: 'text.primary', mr: 1.5 }}>
                    {stats?.averageRating.toFixed(1)}
                  </Typography>
                  <Rating value={stats?.averageRating} readOnly precision={0.5} />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: 'text.primary' }}>
        Business Analytics
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={8} md={6}>
          <Button 
            fullWidth 
            variant="contained" 
            component={Link} 
            to="/store-owner/ratings" 
            startIcon={<BarChart2 size={24} />}
            sx={{ 
              py: 2.5, 
              borderRadius: '20px', 
              fontSize: '1.1rem',
              fontWeight: 700,
              boxShadow: '0 10px 20px rgba(118, 75, 162, 0.15)',
              '&:hover': { transform: 'translateY(-2px)' }
            }}
          >
            Review Performance Data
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
          Owner Management Portal
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.primary', opacity: 0.8, lineHeight: 1.7, fontWeight: 500 }}>
          Welcome back to your store management console. From here, you can track the reputation and performance of all your registered business locations. The analytics section provides a comprehensive view of all customer feedback, allowing you to identify trends and improve service quality.
        </Typography>
      </Paper>
    </Box>
  );
};

export default StoreOwnerDashboard;
