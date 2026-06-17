import React, { useState, useEffect } from 'react';
import { Typography, Box, Paper, CircularProgress, Alert, Rating } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import api from '../services/api';

const RatingAnalytics = () => {
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRatings = async () => {
      try {
        const response = await api.get('/store-owner/ratings');
        // DataGrid needs IDs
        const withIds = response.data.map((r, index) => ({ ...r, id: index }));
        setRatings(withIds);
      } catch (err) {
        setError('Failed to fetch rating analytics');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRatings();
  }, []);

  const columns = [
    { field: 'userName', headerName: 'Customer Name', flex: 1, minWidth: 150 },
    { field: 'userEmail', headerName: 'Customer Email', flex: 1, minWidth: 200 },
    { 
      field: 'rating', 
      headerName: 'Rating', 
      width: 150,
      renderCell: (params) => (
        <Rating value={params.value} readOnly size="small" />
      )
    },
    { 
      field: 'date', 
      headerName: 'Submitted On', 
      width: 200,
      valueFormatter: (params) => new Date(params).toLocaleString()
    },
  ];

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
        Rating Analytics
      </Typography>
      
      <Paper 
        elevation={0}
        sx={{ 
          height: 600, 
          width: '100%', 
          borderRadius: '20px', 
          overflow: 'hidden',
          border: '1px solid',
          borderColor: 'divider',
          '& .MuiDataGrid-root': {
            border: 'none',
            '& .MuiDataGrid-cell': { color: 'text.primary', fontWeight: 500 },
            '& .MuiDataGrid-columnHeaders': { bgcolor: '#f8f9fa', color: 'text.primary', fontWeight: 700 }
          }
        }}
      >
        <DataGrid
          rows={ratings}
          columns={columns}
          initialState={{
            pagination: { paginationModel: { pageSize: 10 } },
          }}
          pageSizeOptions={[10, 25, 50]}
          disableRowSelectionOnClick
        />
      </Paper>
    </Box>
  );
};

export default RatingAnalytics;
