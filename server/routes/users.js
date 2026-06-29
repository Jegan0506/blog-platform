const express = require('express');
const { getProfile, updateProfile, getMyPosts, getBookmarks } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/posts', protect, getMyPosts);
router.get('/bookmarks', protect, getBookmarks);

module.exports = router;
