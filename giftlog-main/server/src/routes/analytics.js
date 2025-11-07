const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// Track click on affiliate link
router.post('/track-click', async (req, res) => {
  try {
    const db = admin.firestore();
    const { giftId } = req.body;

    if (!giftId) {
      return res.status(400).json({ error: 'Gift ID required' });
    }

    const analyticsRef = db.collection('analytics').doc(giftId);
    const analyticsDoc = await analyticsRef.get();

    if (analyticsDoc.exists) {
      await analyticsRef.update({
        clicks: admin.firestore.FieldValue.increment(1),
        lastClickedAt: new Date(),
      });
    } else {
      // Get gift data to get artist_uid
      const giftDoc = await db.collection('gifts').doc(giftId).get();
      if (!giftDoc.exists) {
        return res.status(404).json({ error: 'Gift not found' });
      }

      await analyticsRef.set({
        giftId,
        artist_uid: giftDoc.data().artist_uid,
        views: 0,
        clicks: 1,
        revenue: 0,
        lastClickedAt: new Date(),
      });
    }

    res.json({ message: 'Click tracked successfully' });
  } catch (error) {
    console.error('Error tracking click:', error);
    res.status(500).json({ error: 'Failed to track click' });
  }
});

// Track conversion (optional, for future use with payment tracking)
router.post('/track-conversion', async (req, res) => {
  try {
    const db = admin.firestore();
    const { giftId, amount } = req.body;

    if (!giftId || !amount) {
      return res.status(400).json({ error: 'Gift ID and amount required' });
    }

    const analyticsRef = db.collection('analytics').doc(giftId);
    const analyticsDoc = await analyticsRef.get();

    if (analyticsDoc.exists) {
      await analyticsRef.update({
        revenue: admin.firestore.FieldValue.increment(amount),
        conversions: admin.firestore.FieldValue.increment(1),
        lastConversionAt: new Date(),
      });
    }

    res.json({ message: 'Conversion tracked successfully' });
  } catch (error) {
    console.error('Error tracking conversion:', error);
    res.status(500).json({ error: 'Failed to track conversion' });
  }
});

// Get analytics for a specific gift
router.get('/:giftId', async (req, res) => {
  try {
    const db = admin.firestore();
    const { giftId } = req.params;

    const analyticsDoc = await db.collection('analytics').doc(giftId).get();

    if (!analyticsDoc.exists) {
      return res.json({
        giftId,
        views: 0,
        clicks: 0,
        revenue: 0,
        conversions: 0,
      });
    }

    res.json({ giftId, ...analyticsDoc.data() });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

module.exports = router;
