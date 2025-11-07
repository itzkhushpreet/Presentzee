const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// Get all gifts (approved only for public)
router.get('/', async (req, res) => {
  try {
    const db = admin.firestore();
    const { category, search, limit = 20, page = 1 } = req.query;
    
    let query = db.collection('gifts').where('approved', '==', true);

    // Filter by category if provided
    if (category) {
      const categoryTag = category.split(':')[1] || category;
      query = query.where('category_tags', 'array-contains', categoryTag);
    }

    // Get gifts
    const snapshot = await query
      .orderBy('createdAt', 'desc')
      .limit(parseInt(limit))
      .get();

    let gifts = [];
    snapshot.forEach((doc) => {
      gifts.push({ giftId: doc.id, ...doc.data() });
    });

    // Filter by search term if provided
    if (search) {
      const searchLower = search.toLowerCase();
      gifts = gifts.filter(
        (gift) =>
          gift.title.toLowerCase().includes(searchLower) ||
          gift.description.toLowerCase().includes(searchLower)
      );
    }

    res.json(gifts);
  } catch (error) {
    console.error('Error fetching gifts:', error);
    res.status(500).json({ error: 'Failed to fetch gifts' });
  }
});

// Get single gift by ID
router.get('/:giftId', async (req, res) => {
  try {
    const db = admin.firestore();
    const { giftId } = req.params;

    const giftDoc = await db.collection('gifts').doc(giftId).get();

    if (!giftDoc.exists) {
      return res.status(404).json({ error: 'Gift not found' });
    }

    const giftData = giftDoc.data();

    // Get artist name
    if (giftData.artist_uid) {
      const artistDoc = await db.collection('users').doc(giftData.artist_uid).get();
      if (artistDoc.exists) {
        giftData.artist_name = artistDoc.data().name;
      }
    }

    // Increment view count
    const analyticsRef = db.collection('analytics').doc(giftId);
    const analyticsDoc = await analyticsRef.get();

    if (analyticsDoc.exists) {
      await analyticsRef.update({
        views: admin.firestore.FieldValue.increment(1),
      });
    } else {
      await analyticsRef.set({
        giftId,
        artist_uid: giftData.artist_uid,
        views: 1,
        clicks: 0,
        revenue: 0,
      });
    }

    res.json({ giftId, ...giftData });
  } catch (error) {
    console.error('Error fetching gift:', error);
    res.status(500).json({ error: 'Failed to fetch gift' });
  }
});

module.exports = router;
