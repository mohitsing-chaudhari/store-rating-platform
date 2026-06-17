import React, { useState, useEffect, useCallback } from 'react';
import { 
  Typography, Box, Paper, Button, TextField, Dialog, DialogTitle, 
  DialogContent, DialogActions, Grid, MenuItem, Alert 
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { UserPlus, Search, RefreshCw } from 'lucide-react';
import api from '../services/api';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 });
  const [sortModel, setSortModel] = useState([{ field: 'createdAt', sort: 'desc' }]);
  const [search, setSearch] = useState('');
  
  // Create User Dialog State
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', address: '', role: 'NORMAL' });
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/users', {
        params: {
          page: paginationModel.page + 1,
          limit: paginationModel.pageSize,
          search: search,
          sortBy: sortModel[0]?.field || 'createdAt',
          order: sortModel[0]?.sort || 'desc'
        }
      });
      setUsers(response.data.data);
      setTotal(response.data.meta.total);
    } catch (err) {
      console.error('Failed to fetch users', err);
    } finally {
      setLoading(false);
    }
  }, [paginationModel, sortModel, search]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const columns = [
    { field: 'name', headerName: 'Name', flex: 1, minWidth: 150 },
    { field: 'email', headerName: 'Email', flex: 1, minWidth: 200 },
    { field: 'role', headerName: 'Role', width: 130 },
    { field: 'address', headerName: 'Address', flex: 1, minWidth: 200 },
    { 
      field: 'createdAt', 
      headerName: 'Created At', 
      width: 180,
      valueFormatter: (params) => new Date(params).toLocaleString()
    },
  ];

  const handleCreateUser = async () => {
    setFormErrors({});
    setSubmitError('');
    try {
      await api.post('/admin/users', formData);
      setOpen(false);
      setFormData({ name: '', email: '', password: '', address: '', role: 'NORMAL' });
      fetchUsers();
    } catch (err) {
      if (err.response?.data?.errors) {
        const fieldErrors = {};
        err.response.data.errors.forEach(e => { fieldErrors[e.path] = e.msg; });
        setFormErrors(fieldErrors);
      } else {
        setSubmitError(err.response?.data?.error || 'Failed to create user');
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
          User Management
        </Typography>
        <Button 
          variant="contained" 
          fullWidth={false}
          startIcon={<UserPlus size={20} />} 
          onClick={() => setOpen(true)}
          sx={{ 
            borderRadius: '12px', 
            px: 3, 
            py: 1, 
            fontWeight: 700,
            width: { xs: '100%', sm: 'auto' }
          }}
        >
          Create New User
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
          placeholder="Search by name or email..."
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
          onClick={fetchUsers}
          variant="outlined"
          sx={{ borderRadius: '10px', fontWeight: 600, color: 'text.primary', borderColor: 'divider' }}
        >
          Refresh Data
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
          rows={users}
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

      {/* Create User Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New User</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 1 }}>
            {submitError && <Alert severity="error" sx={{ mb: 2 }}>{submitError}</Alert>}
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Name (20-60 chars)"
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
                  label="Password (8-16 chars, 1 Upper, 1 Special)"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  error={!!formErrors.password}
                  helperText={formErrors.password}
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
                  label="Role"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <MenuItem value="NORMAL">Normal User</MenuItem>
                  <MenuItem value="STORE_OWNER">Store Owner</MenuItem>
                  <MenuItem value="ADMIN">Administrator</MenuItem>
                </TextField>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleCreateUser}>Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserManagement;
