import React, { useState, useEffect, useCallback } from 'react';
import { 
  Typography, Paper, TextField, InputAdornment, Grid, Card, CardContent, 
  Rating, Box, Pagination, CircularProgress, Alert, Button, Dialog,
  DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import { Search, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const StoreListing = () => {
  const { isAdmin } = useAuth();
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  
  // Rating Dialog State
  const [ratingOpen, setRatingOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);
  const [userRating, setUserRating] = useState(0);
  const [ratingLoading, setRatingLoading] = useState(false);

  const fetchStores = useCallback(async () => {
    setLoading(true);
    try {
      const response = await api.get('/stores', {
        params: { page, search, limit: 9 }
      });
      setStores(response.data.data);
      setTotalPages(response.data.meta.totalPages);
    } catch (err) {
      setError('Failed to fetch stores. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    fetchStores();
  }, [fetchStores]);

  const handleOpenRating = (store) => {
    setSelectedStore(store);
    setUserRating(store.userRating || 0);
    setRatingOpen(true);
  };

  const handleSubmitRating = async () => {
    setRatingLoading(true);
    try {
      await api.post('/ratings', {
        storeId: selectedStore.id,
        rating: userRating
      });
      setRatingOpen(false);
      fetchStores(); // Refresh stores to update average and user rating
    } catch (err) {
      console.error('Failed to submit rating', err);
      alert(err.response?.data?.error || 'Failed to submit rating');
    } finally {
      setRatingLoading(false);
    }
  };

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
        Browse Stores
      </Typography>
      
      <Box sx={{ mb: 5 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search by store name or address..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search size={22} color="#000000" />
              </InputAdornment>
            ),
            sx: { 
              borderRadius: '16px',
              backgroundColor: '#fff',
              '& .MuiOutlinedInput-input': { color: '#000000', fontWeight: 500 }
            }
          }}
        />
      </Box>

      {error && <Alert severity="error" sx={{ mb: 4, borderRadius: '12px' }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>
      ) : (
        <>
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {stores.length === 0 ? (
              <Grid item xs={12}>
                <Paper elevation={0} sx={{ p: 8, textAlign: 'center', borderRadius: '24px', border: '1px dashed divider' }}>
                  <Typography variant="h6" sx={{ color: 'text.primary', opacity: 0.6, fontWeight: 700 }}>
                    No stores found matching your search.
                  </Typography>
                </Paper>
              </Grid>
            ) : (
              stores.map((store) => (
                <Grid item xs={12} sm={6} md={4} key={store.id}>
                  <motion.div
                    whileHover={{ translateY: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Card 
                      elevation={0} 
                      sx={{ 
                        height: '100%', 
                        display: 'flex', 
                        flexDirection: 'column',
                        borderRadius: '24px',
                        border: '1px solid',
                        borderColor: 'divider',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
                          borderColor: 'primary.main',
                        }
                      }}
                    >
                      <CardContent sx={{ flexGrow: 1, p: { xs: 2.5, md: 3 } }}>
                        <Typography 
                          variant="h6" 
                          component="h2" 
                          gutterBottom 
                          sx={{ 
                            fontWeight: 800, 
                            color: 'text.primary',
                            mb: 1.5,
                            lineHeight: 1.2,
                            fontSize: { xs: '1.15rem', md: '1.25rem' }
                          }}
                        >
                          {store.name}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2.5 }}>
                          <Rating value={store.averageRating} readOnly precision={0.5} size="small" />
                          <Typography variant="caption" sx={{ ml: 1, fontWeight: 800, color: 'text.primary' }}>
                            ({store.averageRating.toFixed(1)}) • {store.totalRatings} ratings
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', color: 'text.primary', gap: 1.5 }}>
                          <MapPin size={18} style={{ marginTop: 2, flexShrink: 0 }} />
                          <Typography variant="body2" sx={{ lineHeight: 1.5, fontWeight: 600, opacity: 0.8 }}>{store.address}</Typography>
                        </Box>
                      </CardContent>
                      {!isAdmin && (
                        <Box sx={{ p: { xs: 2.5, md: 3 }, pt: 0 }}>
                          <Button 
                            fullWidth 
                            variant={store.userRating ? "outlined" : "contained"}
                            onClick={() => handleOpenRating(store)}
                            sx={{
                              borderRadius: '14px',
                              py: 1.5,
                              fontWeight: 800,
                              textTransform: 'none',
                              fontSize: '0.95rem',
                              boxShadow: store.userRating ? 'none' : '0 6px 16px rgba(118, 75, 162, 0.2)',
                            }}
                          >
                            {store.userRating ? `Your Rating: ${store.userRating} ★` : "Rate Store"}
                          </Button>
                        </Box>
                      )}
                    </Card>
                  </motion.div>
                </Grid>
              ))
            )}
          </Grid>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination 
                count={totalPages} 
                page={page} 
                onChange={(e, v) => setPage(v)} 
                color="primary" 
              />
            </Box>
          )}
        </>
      )}

      {/* Rating Dialog */}
      <Dialog 
        open={ratingOpen} 
        onClose={() => setRatingOpen(false)}
        PaperProps={{
          sx: { borderRadius: '24px', p: 1, maxWidth: '400px', width: '100%' }
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, textAlign: 'center', pt: 3, color: '#000000' }}>
          Rate {selectedStore?.name}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <Typography sx={{ mb: 2, color: '#000000', fontWeight: 600 }}>
              Share your experience (1 to 5 stars)
            </Typography>
            <Rating 
              size="large"
              value={userRating}
              onChange={(event, newValue) => setUserRating(v => newValue || v)}
              sx={{
                '& .MuiRating-iconFilled': {
                  color: '#764ba2',
                },
                '& .MuiRating-iconHover': {
                  color: '#667eea',
                },
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 1 }}>
          <Button 
            onClick={() => setRatingOpen(false)}
            sx={{ fontWeight: 700, color: '#000000' }}
          >
            Cancel
          </Button>
          <Button 
            variant="contained" 
            fullWidth
            onClick={handleSubmitRating} 
            disabled={userRating === 0 || ratingLoading}
            sx={{ 
              borderRadius: '12px', 
              py: 1.2, 
              fontWeight: 700,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }}
          >
            {ratingLoading ? "Submitting..." : (selectedStore?.userRating ? "Update Rating" : "Submit Rating")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default StoreListing;
