const prisma = require('../config/db');

const submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.userId;
    const userRole = req.user.role;

    if (userRole === 'ADMIN') {
        return res.status(403).json({ error: 'Administrators are not allowed to rate stores' });
    }

    if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const upsertedRating = await prisma.rating.upsert({
        where: { userId_storeId: { userId, storeId } },
        update: { rating },
        create: { userId, storeId, rating }
    });

    res.status(200).json(upsertedRating);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateRating = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;
    const userId = req.user.userId;

    if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    const existingRating = await prisma.rating.findUnique({ where: { id } });
    if (!existingRating || existingRating.userId !== userId) {
        return res.status(403).json({ error: 'Forbidden or Rating not found' });
    }

    const updated = await prisma.rating.update({
        where: { id },
        data: { rating }
    });

    res.status(200).json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { submitRating, updateRating };
