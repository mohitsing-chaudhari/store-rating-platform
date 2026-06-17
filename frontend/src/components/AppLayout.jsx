import React, { useState } from 'react';
import { 
  AppBar, Toolbar, Typography, Button, Container, Box, 
  Drawer, List, ListItem, ListItemIcon, ListItemText, 
  Divider, IconButton, useMediaQuery, useTheme, ListItemButton
} from '@mui/material';
import { Link, useNavigate, Outlet, useLocation } from 'react-router-dom';
import { 
  Menu as MenuIcon, Store, User, LogOut, 
  ShieldCheck, LayoutDashboard, BarChart3 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const drawerWidth = 260;

const AppLayout = () => {
  const { user, logout, isAdmin, isStoreOwner } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const menuItems = [
    { text: 'Browse Stores', icon: <Store size={20} />, path: '/stores', roles: ['ALL'] },
    { text: 'Profile', icon: <User size={20} />, path: '/profile', roles: ['ALL'] },
  ];

  if (isAdmin) {
    menuItems.push(
      { divider: true },
      { header: 'Administration' },
      { text: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin', roles: ['ADMIN'] },
      { text: 'Manage Users', icon: <ShieldCheck size={20} />, path: '/admin/users', roles: ['ADMIN'] },
      { text: 'Manage Stores', icon: <Store size={20} />, path: '/admin/stores', roles: ['ADMIN'] }
    );
  }

  if (isStoreOwner) {
    menuItems.push(
      { divider: true },
      { header: 'Store Owner' },
      { text: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/store-owner', roles: ['STORE_OWNER'] },
      { text: 'Analytics', icon: <BarChart3 size={20} />, path: '/store-owner/ratings', roles: ['STORE_OWNER'] }
    );
  }

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar>
        <Typography variant="h6" sx={{ fontWeight: 900, color: 'primary.main' }}>
          Store-Rating
        </Typography>
      </Toolbar>
      <Divider />
      <List sx={{ px: 2, flexGrow: 1 }}>
        {menuItems.map((item, index) => {
          if (item.divider) return <Divider key={index} sx={{ my: 2 }} />;
          if (item.header) return (
            <Typography 
              key={index} 
              variant="overline" 
              sx={{ px: 2, mt: 2, display: 'block', color: 'text.secondary', fontWeight: 600 }}
            >
              {item.header}
            </Typography>
          );

          const isActive = location.pathname === item.path;
          return (
            <ListItem 
              key={item.text} 
              disablePadding
              sx={{ mb: 0.5 }}
            >
              <ListItemButton
                component={Link} 
                to={item.path}
                onClick={() => isMobile && setMobileOpen(false)}
                sx={{ 
                  borderRadius: '12px',
                  backgroundColor: isActive ? 'primary.light' : 'transparent',
                  color: isActive ? 'primary.main' : 'text.primary',
                  '&:hover': { backgroundColor: 'action.hover' }
                }}
              >
                <ListItemIcon sx={{ color: isActive ? 'primary.main' : 'inherit', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: isActive ? 600 : 400 }} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
      <Divider />
      <List sx={{ px: 2, pb: 2 }}>
        <ListItem disablePadding>
          <ListItemButton 
            onClick={handleLogout}
            sx={{ borderRadius: '12px', color: 'error.main' }}
          >
            <ListItemIcon sx={{ color: 'error.main', minWidth: 40 }}>
              <LogOut size={20} />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          ml: { md: `${drawerWidth}px` },
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider',
          color: 'text.primary'
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
            {menuItems.find(i => i.path === location.pathname)?.text || 'Dashboard'}
          </Typography>
          <Typography variant="body2" sx={{ mr: 2, color: 'text.secondary' }}>
            Hi, {user?.name}
          </Typography>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{ 
          flexGrow: 1, 
          p: 3, 
          width: { md: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          mt: '64px',
          bgcolor: '#f8f9fa'
        }}
      >
        <Container maxWidth="lg">
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
};

export default AppLayout;
