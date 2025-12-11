import React, { useState, useEffect } from 'react';
import { bookAPI } from '../api/api';
import './BookList.css';

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await bookAPI.getAll();
      setBooks(response.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleBorrow = async (bookId) => {
    setMessage('');
    const memberId = localStorage.getItem('memberId');
    if (!memberId) {
      setMessage('Please login or register before borrowing a book.');
      // Redirect to auth after short delay
      setTimeout(() => { window.location.href = '/auth'; }, 1200);
      return;
    }

    try {
      // default due date: 14 days from now
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);
      const body = { memberId, bookId, dueDate };
      await bookAPI; // ensure import usage stays
      // call borrowing API
      const { borrowingAPI } = await import('../api/api');
      await borrowingAPI.borrowBook(body);
      setMessage('Book borrowed successfully.');
      // refresh list to reflect availableCopies
      fetchBooks();
    } catch (err) {
      setMessage('Error borrowing book: ' + (err.response?.data?.message || err.message));
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="book-list">
      {message && <div className="book-message">{message}</div>}
      <h1>Library Books</h1>
      <div className="books-grid">
        {books.map(book => (
          <div key={book._id} className="book-card">
            <h3>{book.title}</h3>
            <p><strong>Author:</strong> {book.author}</p>
            <p><strong>Genre:</strong> {book.genre}</p>
            <p><strong>Available Copies:</strong> {book.availableCopies}</p>
            <button className="borrow-btn" onClick={() => handleBorrow(book._id)} disabled={book.availableCopies <= 0}>
              {book.availableCopies > 0 ? 'Borrow Book' : 'Unavailable'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookList;
