const bcrypt = require('bcrypt');
const prisma = require('../config/db');

const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) return res.status(400).json({ error: 'Email already in use' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword, address, role }
    });
    
    const { password: _, ...userWithoutPassword } = user;
    res.status(201).json(userWithoutPassword);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    
    const owner = await prisma.user.findUnique({ where: { id: ownerId } });
    if (!owner) return res.status(404).json({ error: 'Owner not found' });
    
    if (owner.role !== 'STORE_OWNER') {
        await prisma.user.update({ where: { id: ownerId }, data: { role: 'STORE_OWNER' } });
    }

    const store = await prisma.store.create({
      data: { name, email, address, ownerId }
    });
    res.status(201).json(store);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();
    
    res.status(200).json({ totalUsers, totalStores, totalRatings });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', sortBy = 'createdAt', order = 'desc' } = req.query;
    
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);
    
    const where = search ? {
      OR: [
        { name: { contains: search } },
        { email: { contains: search } }
      ]
    } : {};

    const users = await prisma.user.findMany({
      where,
      skip,
      take,
      orderBy: { [sortBy]: order },
      select: { id: true, name: true, email: true, address: true, role: true, createdAt: true }
    });

    const total = await prisma.user.count({ where });

    res.status(200).json({
      data: users,
      meta: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / take) }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getStores = async (req, res) => {
  try {
     const { page = 1, limit = 10, search = '', sortBy = 'createdAt', order = 'desc' } = req.query;
    
     const skip = (parseInt(page) - 1) * parseInt(limit);
     const take = parseInt(limit);

     const where = search ? {
        OR: [
            { name: { contains: search } },
            { email: { contains: search } },
            { address: { contains: search } }
        ]
     } : {};

     const stores = await prisma.store.findMany({
        where,
        skip,
        take,
        orderBy: { [sortBy]: order },
        include: { owner: { select: { name: true, email: true } } }
     });

     const storesWithRatings = await Promise.all(stores.map(async (store) => {
         const aggr = await prisma.rating.aggregate({
             where: { storeId: store.id },
             _avg: { rating: true }
         });
         return { ...store, averageRating: aggr._avg.rating || 0 };
     }));

     const total = await prisma.store.count({ where });

     res.status(200).json({
        data: storesWithRatings,
        meta: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / take) }
     });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getUserDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, name: true, email: true, address: true, role: true, createdAt: true, stores: true }
    });
    
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createUser, createStore, getDashboardStats, getUsers, getStores, getUserDetails };
