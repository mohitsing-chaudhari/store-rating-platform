import React, { useState, useEffect, useCallback } from 'react';
import { 
  Typography, Box, Paper, Button, TextField, Dialog, DialogTitle, 
  DialogContent, DialogActions, Grid, Alert, MenuItem, Rating
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Store, Search, RefreshCw } from 'lucide-react';
import api from '../services/api';

const StoreManagement = () => {
  const [stores, setStores] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
  const [sortModel, setSortModel] = useState([{ field: 'createdAt', sort: 'desc' }]);
  const [search, setSearch] = useState('');
  
  // Create Store Dialog State
  const [open, setOpen] = useState(false);
  const [owners, setOwners] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', address: '', ownerId: '' });
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const fetchStores = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/stores', {
        params: {
          page: paginationModel.page + 1,
          limit: paginationModel.pageSize,
          search: search,
          sortBy: sortModel[0]?.field || 'createdAt',
          order: sortModel[0]?.sort || 'desc'
        }
      });
      setStores(response.data.data);
      setTotal(response.data.meta.total);
    } catch (err) {
      console.error('Failed to fetch stores', err);
    } finally {
      setLoading(false);
    }
  }, [paginationModel, sortModel, search]);

  const fetchOwners = async () => {
    try {
      const response = await api.get('/admin/users', { params: { limit: 100 } });
      setOwners(response.data.data);
    } catch (err) {
      console.error('Failed to fetch users for owner selection', err);
    }
  };

  useEffect(() => {
    fetchStores();
  }, [fetchStores]);

  useEffect(() => {
    if (open) fetchOwners();
  }, [open]);

  const columns = [
    { field: 'name', headerName: 'Store Name', flex: 1, minWidth: 150 },
    { field: 'email', headerName: 'Email', flex: 1, minWidth: 200 },
    { field: 'address', headerName: 'Address', flex: 1, minWidth: 200 },
    { 
      field: 'owner', 
      headerName: 'Owner', 
      width: 180,
      valueGetter: (params) => params.name
    },
    { 
      field: 'averageRating', 
      headerName: 'Avg Rating', 
      width: 150,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
          <Rating value={params.value} readOnly size="small" precision={0.5} />
          <Typography variant="body2" sx={{ ml: 1 }}>({params.value.toFixed(1)})</Typography>
        </Box>
      )
    },
  ];

  const handleCreateStore = async () => {
    setFormErrors({});
    setSubmitError('');
    try {
      await api.post('/admin/stores', formData);
      setOpen(false);
      setFormData({ name: '', email: '', address: '', ownerId: '' });
      fetchStores();
    } catch (err) {
      if (err.response?.data?.errors) {
        const fieldErrors = {};
        err.response.data.errors.forEach(e => { fieldErrors[e.path] = e.msg; });
        setFormErrors(fieldErrors);
      } else {
        setSubmitError(err.response?.data?.error || 'Failed to create store');
      }
    }
  };

  return (
    <Box sx={{ py: { xs: 2, md: 4 } }}>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', 
        alignItems: { xs: 'flex-start', sm: 'center' }, 
        mb: 4,
        gap: 2
      }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 900, 
            color: 'text.primary',
            fontSize: { xs: '1.75rem', md: '2.125rem' }
          }}
        >
          Store Management
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<Store size={20} />} 
          onClick={() => setOpen(true)}
          sx={{ 
            borderRadius: '12px', 
            px: 3, 
            py: 1, 
            fontWeight: 700,
            width: { xs: '100%', sm: 'auto' }
          }}
        >
          Register New Store
        </Button>
      </Box>

      <Paper 
        elevation={0}
        sx={{ 
          p: 2, 
          mb: 4, 
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'stretch', md: 'center' }, 
          gap: 2,
          borderRadius: '16px',
          border: '1px solid',
          borderColor: 'divider'
        }}
      >
        <TextField
          size="small"
          placeholder="Search stores by name or owner..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ flexGrow: 1 }}
          InputProps={{
            startAdornment: <Search size={18} style={{ marginRight: 8, color: '#000000' }} />,
            sx: { borderRadius: '10px' }
          }}
        />
        <Button 
          startIcon={<RefreshCw size={18} />} 
          onClick={fetchStores}
          variant="outlined"
          sx={{ borderRadius: '10px', fontWeight: 600, color: 'text.primary', borderColor: 'divider' }}
        >
          Refresh Stores
        </Button>
      </Paper>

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
          rows={stores}
          columns={columns}
          rowCount={total}
          loading={loading}
          pageSizeOptions={[5, 10, 25]}
          paginationModel={paginationModel}
          paginationMode="server"
          onPaginationModelChange={setPaginationModel}
          sortingMode="server"
          sortModel={sortModel}
          onSortModelChange={setSortModel}
          disableRowSelectionOnClick
        />
      </Paper>

      {/* Create Store Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Store</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 1 }}>
            {submitError && <Alert severity="error" sx={{ mb: 2 }}>{submitError}</Alert>}
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Store Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  error={!!formErrors.name}
                  helperText={formErrors.name}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  error={!!formErrors.email}
                  helperText={formErrors.email}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address (Max 400 chars)"
                  multiline
                  rows={2}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  error={!!formErrors.address}
                  helperText={formErrors.address}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  label="Owner"
                  value={formData.ownerId}
                  onChange={(e) => setFormData({ ...formData, ownerId: e.target.value })}
                  error={!!formErrors.ownerId}
                  helperText={formErrors.ownerId || 'Select a user to be the store owner'}
                >
                  {owners.map((owner) => (
                    <MenuItem key={owner.id} value={owner.id}>
                      {owner.name} ({owner.email})
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateStore}>Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StoreManagement;
