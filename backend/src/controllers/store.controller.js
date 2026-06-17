const prisma = require('../config/db');

const getStores = async (req, res) => {
  try {
     const { page = 1, limit = 10, search = '', sortBy = 'createdAt', order = 'desc' } = req.query;
    
     const skip = (parseInt(page) - 1) * parseInt(limit);
     const take = parseInt(limit);

     const where = search ? {
        OR: [
            { name: { contains: search } },
            { address: { contains: search } }
        ]
     } : {};

     const stores = await prisma.store.findMany({
        where,
        skip,
        take,
        orderBy: { [sortBy]: order }
     });

     const storesWithRatings = await Promise.all(stores.map(async (store) => {
         const aggr = await prisma.rating.aggregate({
             where: { storeId: store.id },
             _avg: { rating: true },
             _count: { id: true }
         });

         let userRating = null;
         if (req.user) {
             const existing = await prisma.rating.findUnique({
                 where: { userId_storeId: { userId: req.user.userId, storeId: store.id } }
             });
             userRating = existing?.rating || null;
         }

         return { 
             ...store, 
             averageRating: aggr._avg.rating || 0, 
             totalRatings: aggr._count.id,
             userRating
         };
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

module.exports = { getStores };
