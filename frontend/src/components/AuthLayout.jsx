import React from 'react';
import { Box, Typography, Button, Stack, Container } from '@mui/material';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Store } from 'lucide-react';

const AuthLayout = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'radial-gradient(circle at top left, #667eea, #764ba2)',
        overflowX: 'hidden',
        position: 'relative',
      }}
    >
      {/* Minimalist Transparent Navbar */}
      <Box 
        component="nav" 
        sx={{ 
          py: 3, 
          width: '100%',
          zIndex: 10 
        }}
      >
        <Container maxWidth="lg">
          <Box 
            sx={{ 
              display: 'flex',
              justifyContent: 'space-between', 
              alignItems: 'center',
            }}
          >
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Box sx={{ 
                bgcolor: 'white', 
                p: 1, 
                borderRadius: '10px', 
                display: 'flex',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}>
                <Store size={22} color="#764ba2" />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 900, color: 'white', letterSpacing: '-0.5px' }}>
                Store-Rating
              </Typography>
            </Link>

            <Button 
              component={Link} 
              to={isLoginPage ? '/register' : '/login'}
              sx={{ 
                color: 'white', 
                fontWeight: 700,
                textTransform: 'none',
                px: 3,
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(10px)',
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                  borderColor: 'white'
                }
              }}
            >
              {isLoginPage ? 'Sign Up' : 'Sign In'}
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Main Content Area */}
      <Box 
        sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
          pb: 8 // Bottom padding for better centering
        }}
      >
        <Outlet />
      </Box>

      {/* Decorative background elements */}
      <Box
        sx={{
          position: 'absolute',
          width: '40vw',
          height: '40vw',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.05)',
          top: '-10vw',
          right: '-10vw',
          filter: 'blur(80px)',
          zIndex: 0
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '30vw',
          height: '30vw',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.05)',
          bottom: '-5vw',
          left: '-5vw',
          filter: 'blur(60px)',
          zIndex: 0
        }}
      />
    </Box>
  );
};

export default AuthLayout;
