const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const { authenticate, authorizeRole } = require('../middleware/auth');

// Get artist's gifts
router.get('/gifts', authenticate, authorizeRole('Artist', 'Admin'), async (req, res) => {
  try {
    const db = admin.firestore();
    
    const snapshot = await db
      .collection('gifts')
      .where('artist_uid', '==', req.user.uid)
      .orderBy('createdAt', 'desc')
      .get();

    const gifts = [];
    snapshot.forEach((doc) => {
      gifts.push({ giftId: doc.id, ...doc.data() });
    });

    res.json(gifts);
  } catch (error) {
    console.error('Error fetching artist gifts:', error);
    res.status(500).json({ error: 'Failed to fetch gifts' });
  }
});

// Create new gift listing
router.post('/gifts', authenticate, authorizeRole('Artist', 'Admin'), async (req, res) => {
  try {
    const db = admin.firestore();
    const { title, description, price_range, image_urls, category_tags, redirect_link } = req.body;

    // Validation
    if (!title || !description || !price_range || !redirect_link || !image_urls || !category_tags) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const giftData = {
      title,
      description,
      price_range,
      image_urls,
      category_tags,
      redirect_link,
      artist_uid: req.user.uid,
      approved: false, // Requires admin approval
      createdAt: new Date(),
    };

    const giftRef = await db.collection('gifts').add(giftData);

    res.status(201).json({
      message: 'Gift submitted for approval',
      giftId: giftRef.id,
    });
  } catch (error) {
    console.error('Error creating gift:', error);
    res.status(500).json({ error: 'Failed to create gift' });
  }
});

// Get artist analytics
router.get('/analytics', authenticate, authorizeRole('Artist', 'Admin'), async (req, res) => {
  try {
    const db = admin.firestore();
    
    // Get all gifts by artist
    const giftsSnapshot = await db
      .collection('gifts')
      .where('artist_uid', '==', req.user.uid)
      .get();

    const giftIds = giftsSnapshot.docs.map(doc => doc.id);

    // Get analytics for all gifts
    let totalViews = 0;
    let totalClicks = 0;
    let totalRevenue = 0;

    for (const giftId of giftIds) {
      const analyticsDoc = await db.collection('analytics').doc(giftId).get();
      if (analyticsDoc.exists) {
        const data = analyticsDoc.data();
        totalViews += data.views || 0;
        totalClicks += data.clicks || 0;
        totalRevenue += data.revenue || 0;
      }
    }

    res.json({
      totalProducts: giftIds.length,
      totalViews,
      totalClicks,
      totalRevenue,
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

module.exports = router;
