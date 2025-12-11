const Borrowing = require('../models/Borrowing');
const Book = require('../models/Book');
const Member = require('../models/Member');

// Borrow book
exports.borrowBook = async (req, res) => {
  try {
    const { memberId, bookId, dueDate } = req.body;
    
    const book = await Book.findById(bookId);
    if (!book || book.availableCopies === 0) {
      return res.status(400).json({ message: 'Book not available' });
    }
    
    const borrowing = new Borrowing({ memberId, bookId, dueDate });
    await borrowing.save();
    
    book.availableCopies -= 1;
    await book.save();
    
    await Member.findByIdAndUpdate(memberId, { $push: { borrowedBooks: bookId } });
    
    res.status(201).json(borrowing);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Return book
exports.returnBook = async (req, res) => {
  try {
    const { borrowingId } = req.body;
    const borrowing = await Borrowing.findByIdAndUpdate(borrowingId, {
      isReturned: true,
      returnDate: new Date()
    }, { new: true });
    
    if (!borrowing) return res.status(404).json({ message: 'Borrowing record not found' });
    
    const book = await Book.findById(borrowing.bookId);
    book.availableCopies += 1;
    await book.save();
    
    res.json(borrowing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get borrowing history
exports.getBorrowingHistory = async (req, res) => {
  try {
    const borrowing = await Borrowing.find({ memberId: req.params.memberId })
      .populate('bookId')
      .sort({ borrowDate: -1 });
    res.json(borrowing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get active borrowings
exports.getActiveBorrowings = async (req, res) => {
  try {
    const borrowing = await Borrowing.find({ memberId: req.params.memberId, isReturned: false })
      .populate('bookId');
    res.json(borrowing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
