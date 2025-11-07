const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const { authenticate } = require('../middleware/auth');

// Get user by ID
router.get('/:userId', authenticate, async (req, res) => {
  try {
    const db = admin.firestore();
    const { userId } = req.params;

    const userDoc = await db.collection('users').doc(userId).get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(userDoc.data());
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Update user profile
router.put('/:userId', authenticate, async (req, res) => {
  try {
    const db = admin.firestore();
    const { userId } = req.params;

    // Only allow users to update their own profile
    if (req.user.uid !== userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const { name } = req.body;

    await db.collection('users').doc(userId).update({
      name,
      updatedAt: new Date(),
    });

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

module.exports = router;
