const express = require('express');
const router = express.Router();
const borrowingController = require('../controllers/borrowingController');

// Borrow book
router.post('/borrow', borrowingController.borrowBook);

// Return book
router.post('/return', borrowingController.returnBook);

// Get borrowing history
router.get('/history/:memberId', borrowingController.getBorrowingHistory);

// Get active borrowings
router.get('/active/:memberId', borrowingController.getActiveBorrowings);

module.exports = router;
