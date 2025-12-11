const Member = require('../models/Member');
const jwt = require('jsonwebtoken');

// Get all members
exports.getAllMembers = async (req, res) => {
  try {
    const members = await Member.find().select('-password');
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get member by ID
exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id).select('-password');
    if (!member) return res.status(404).json({ message: 'Member not found' });
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Register new member
exports.registerMember = async (req, res) => {
  try {
    const member = new Member(req.body);
    const savedMember = await member.save();
    const memberData = savedMember.toObject();
    delete memberData.password;
    const token = jwt.sign({ id: savedMember._id }, process.env.JWT_SECRET || 'secret_key');
    res.status(201).json({ member: memberData, token });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Login member
exports.loginMember = async (req, res) => {
  try {
    const member = await Member.findOne({ email: req.body.email });
    if (!member) return res.status(404).json({ message: 'Member not found' });
    
    const passwordMatch = await member.comparePassword(req.body.password);
    if (!passwordMatch) return res.status(400).json({ message: 'Invalid password' });
    
    const memberData = member.toObject();
    delete memberData.password;
    const token = jwt.sign({ id: member._id }, process.env.JWT_SECRET || 'secret_key');
    res.json({ member: memberData, token });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update member
exports.updateMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
    if (!member) return res.status(404).json({ message: 'Member not found' });
    res.json(member);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete member
exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    if (!member) return res.status(404).json({ message: 'Member not found' });
    res.json({ message: 'Member deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
