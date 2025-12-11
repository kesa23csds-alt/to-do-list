import React, { useState } from 'react';
import { bookAPI } from '../api/api';
import './AddBook.css';

function AddBook() {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    description: '',
    publishedYear: '',
    totalCopies: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await bookAPI.create({
        ...formData,
        totalCopies: parseInt(formData.totalCopies),
        availableCopies: parseInt(formData.totalCopies),
        publishedYear: parseInt(formData.publishedYear)
      });
      setMessage('Book added successfully!');
      setFormData({
        title: '',
        author: '',
        isbn: '',
        genre: '',
        description: '',
        publishedYear: '',
        totalCopies: ''
      });
    } catch (error) {
      setMessage('Error: ' + error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="add-book">
      <div className="form-container">
        <h2>Add New Book</h2>
        {message && <div className="message">{message}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="author"
            placeholder="Author"
            value={formData.author}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="isbn"
            placeholder="ISBN"
            value={formData.isbn}
            onChange={handleChange}
          />
          <input
            type="text"
            name="genre"
            placeholder="Genre"
            value={formData.genre}
            onChange={handleChange}
          />
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
          ></textarea>
          <input
            type="number"
            name="publishedYear"
            placeholder="Published Year"
            value={formData.publishedYear}
            onChange={handleChange}
          />
          <input
            type="number"
            name="totalCopies"
            placeholder="Total Copies"
            value={formData.totalCopies}
            onChange={handleChange}
            required
          />
          <button type="submit">Add Book</button>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
