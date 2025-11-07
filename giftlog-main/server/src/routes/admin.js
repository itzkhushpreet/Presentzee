const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const { authenticate, authorizeRole } = require('../middleware/auth');

// Get platform statistics
router.get('/stats', authenticate, authorizeRole('Admin'), async (req, res) => {
  try {
    const db = admin.firestore();
    
    const [usersSnapshot, giftsSnapshot] = await Promise.all([
      db.collection('users').get(),
      db.collection('gifts').get(),
    ]);

    res.json({
      totalUsers: usersSnapshot.size,
      totalGifts: giftsSnapshot.size,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Get all users
router.get('/users', authenticate, authorizeRole('Admin'), async (req, res) => {
  try {
    const db = admin.firestore();
    const snapshot = await db.collection('users').orderBy('createdAt', 'desc').get();

    const users = [];
    snapshot.forEach((doc) => {
      users.push({ uid: doc.id, ...doc.data() });
    });

    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get all gifts (including pending)
router.get('/gifts', authenticate, authorizeRole('Admin'), async (req, res) => {
  try {
    const db = admin.firestore();
    const snapshot = await db.collection('gifts').orderBy('createdAt', 'desc').get();

    const gifts = [];
    for (const doc of snapshot.docs) {
      const giftData = doc.data();
      
      // Get artist name
      if (giftData.artist_uid) {
        const artistDoc = await db.collection('users').doc(giftData.artist_uid).get();
        if (artistDoc.exists) {
          giftData.artist_name = artistDoc.data().name;
        }
      }
      
      gifts.push({ giftId: doc.id, ...giftData });
    }

    res.json(gifts);
  } catch (error) {
    console.error('Error fetching gifts:', error);
    res.status(500).json({ error: 'Failed to fetch gifts' });
  }
});

// Get pending gifts
router.get('/gifts/pending', authenticate, authorizeRole('Admin'), async (req, res) => {
  try {
    const db = admin.firestore();
    const snapshot = await db
      .collection('gifts')
      .where('approved', '==', false)
      .orderBy('createdAt', 'desc')
      .get();

    const gifts = [];
    for (const doc of snapshot.docs) {
      const giftData = doc.data();
      
      // Get artist name
      if (giftData.artist_uid) {
        const artistDoc = await db.collection('users').doc(giftData.artist_uid).get();
        if (artistDoc.exists) {
          giftData.artist_name = artistDoc.data().name;
        }
      }
      
      gifts.push({ giftId: doc.id, ...giftData });
    }

    res.json(gifts);
  } catch (error) {
    console.error('Error fetching pending gifts:', error);
    res.status(500).json({ error: 'Failed to fetch pending gifts' });
  }
});

// Approve or reject gift
router.put('/approve/:giftId', authenticate, authorizeRole('Admin'), async (req, res) => {
  try {
    const db = admin.firestore();
    const { giftId } = req.params;
    const { approved } = req.body;

    await db.collection('gifts').doc(giftId).update({
      approved,
      approvedAt: new Date(),
      approvedBy: req.user.uid,
    });

    res.json({ message: approved ? 'Gift approved' : 'Gift rejected' });
  } catch (error) {
    console.error('Error approving gift:', error);
    res.status(500).json({ error: 'Failed to approve gift' });
  }
});

// Delete gift
router.delete('/gifts/:giftId', authenticate, authorizeRole('Admin'), async (req, res) => {
  try {
    const db = admin.firestore();
    const { giftId } = req.params;

    await db.collection('gifts').doc(giftId).delete();

    // Also delete associated analytics
    try {
      await db.collection('analytics').doc(giftId).delete();
    } catch (err) {
      // Analytics might not exist
      console.log('No analytics to delete for gift:', giftId);
    }

    res.json({ message: 'Gift deleted successfully' });
  } catch (error) {
    console.error('Error deleting gift:', error);
    res.status(500).json({ error: 'Failed to delete gift' });
  }
});

module.exports = router;
