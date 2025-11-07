const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const admin = require('firebase-admin');

// These routes are mainly handled by Firebase Auth on the client
// This is a placeholder for any server-side auth operations

router.post('/verify', authenticate, async (req, res) => {
  try {
    const db = admin.firestore();
    const userDoc = await db.collection('users').doc(req.user.uid).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(userDoc.data());
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ error: 'Verification failed' });
  }
});

module.exports = router;
