const express = require('express');
const { body } = require('express-validator');
const { getComments, addComment, deleteComment } = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/:postId', getComments);
router.post('/:postId', protect, [
  body('text').trim().notEmpty().withMessage('Comment text is required')
], addComment);
router.delete('/:commentId', protect, deleteComment);

module.exports = router;
