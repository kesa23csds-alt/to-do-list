const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');

// Register new member
router.post('/register', memberController.registerMember);

// Login member
router.post('/login', memberController.loginMember);

// Get all members
router.get('/', memberController.getAllMembers);

// Get member by ID
router.get('/:id', memberController.getMemberById);

// Update member
router.put('/:id', memberController.updateMember);

// Delete member
router.delete('/:id', memberController.deleteMember);

module.exports = router;
