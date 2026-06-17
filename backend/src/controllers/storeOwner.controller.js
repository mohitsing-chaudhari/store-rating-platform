const prisma = require('../config/db');

const getDashboard = async (req, res) => {
  try {
    const ownerId = req.user.userId;
    
    const stores = await prisma.store.findMany({ where: { ownerId } });
    
    const storeIds = stores.map(s => s.id);
    const aggr = await prisma.rating.aggregate({
        where: { storeId: { in: storeIds } },
        _avg: { rating: true }
    });

    res.status(200).json({ 
        totalStores: stores.length, 
        averageRating: aggr._avg.rating || 0 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getRatings = async (req, res) => {
  try {
    const ownerId = req.user.userId;
    
    const stores = await prisma.store.findMany({ where: { ownerId } });
    const storeIds = stores.map(s => s.id);

    const ratings = await prisma.rating.findMany({
        where: { storeId: { in: storeIds } },
        include: { user: { select: { name: true, email: true } } },
        orderBy: { createdAt: 'desc' }
    });

    const mappedRatings = ratings.map(r => ({
        userName: r.user.name,
        userEmail: r.user.email,
        rating: r.rating,
        date: r.createdAt
    }));

    res.status(200).json(mappedRatings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getDashboard, getRatings };
