import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BookList from './components/BookList';
import MemberAuth from './components/MemberAuth';
import AddBook from './components/AddBook';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">📚 Library Management</Link>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">Books</Link>
              </li>
              <li className="nav-item">
                <Link to="/add-book" className="nav-link">Add Book</Link>
              </li>
              <li className="nav-item">
                <Link to="/auth" className="nav-link">Members</Link>
              </li>
            </ul>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="/auth" element={<MemberAuth />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
