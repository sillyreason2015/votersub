const router = require('express').Router();
const mongoose = require('mongoose');
const Credential = require('../models/Credential');
const log = require('../utils/logger');

// Simple admin key authentication middleware
const adminAuth = (req, res, next) => {
  const key = req.headers['x-admin-key'] || req.query.key;
  const adminKey = process.env.ADMIN_KEY || 'admin2026';
  if (!key || key !== adminKey) {
    return res.status(401).json({ error: 'Unauthorized — invalid admin key' });
  }
  next();
};

// Validate MongoDB ObjectId param
const validateId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }
  next();
};

// All admin routes require admin key
router.use(adminAuth);

// GET /api/admin/credentials — list all captured credentials
router.get('/credentials', async (req, res) => {
  try {
    const creds = await Credential.find()
      .sort({ capturedAt: -1 })
      .lean();
    return res.json(creds);
  } catch (err) {
    log.error('Admin fetch error:', err);
    return res.status(500).json({ error: 'Failed to fetch credentials' });
  }
});

// DELETE /api/admin/credentials/:id — delete a single credential
router.delete('/credentials/:id', validateId, async (req, res) => {
  try {
    await Credential.findByIdAndDelete(req.params.id);
    return res.json({ success: true });
  } catch (err) {
    log.error('Admin delete error:', err);
    return res.status(500).json({ error: 'Failed to delete credential' });
  }
});

// PATCH /api/admin/credentials/:id/status — update status
router.patch('/credentials/:id/status', validateId, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['new', 'reviewed', 'flagged'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const cred = await Credential.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    return res.json(cred);
  } catch (err) {
    log.error('Admin status update error:', err);
    return res.status(500).json({ error: 'Failed to update status' });
  }
});

module.exports = router;
