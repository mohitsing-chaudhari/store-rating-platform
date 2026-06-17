const prisma = require('../config/db');

const getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, address: true, role: true }
    });
    
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { role } = req.user;
    
    // Check if user is allowed to update profile details
    if (role !== 'ADMIN') {
      return res.status(403).json({ error: 'Only administrators can update profile details. Please use the change-password endpoint for security updates.' });
    }

    const { name, address } = req.body;
    
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { name, address },
      select: { id: true, name: true, email: true, address: true, role: true }
    });
    
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getProfile, updateProfile };
