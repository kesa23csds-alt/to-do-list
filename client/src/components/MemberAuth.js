import React, { useState } from 'react';
import { memberAPI } from '../api/api';
import './MemberAuth.css';

function MemberAuth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    address: ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    try {
      if (isLogin) {
        const response = await memberAPI.login({
          email: formData.email,
          password: formData.password
        });
        setMessageType('success');
        setMessage('Login successful!');
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('memberId', response.data.member._id);
        setTimeout(() => {
          window.location.href = '/';
        }, 1500);
      } else {
        if (!formData.name || !formData.email || !formData.password) {
          setMessageType('error');
          setMessage('Please fill in all required fields');
          setLoading(false);
          return;
        }
        await memberAPI.register(formData);
        setMessageType('success');
        setMessage('Registration successful! Please login.');
        setTimeout(() => {
          setIsLogin(true);
          setFormData({ name: '', email: '', password: '', phone: '', address: '' });
          setMessage('');
        }, 1500);
      }
    } catch (error) {
      setMessageType('error');
      setMessage('Error: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="member-auth">
      <div className="auth-container">
        <h2>{isLogin ? 'Member Login' : 'Register'}</h2>
        {message && <div className={`message ${messageType}`}>{message}</div>}
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
              />
            </>
          )}
          <input
            type="email"
            name="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password *"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Register')}
          </button>
        </form>
        <p>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            className="toggle-btn"
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage('');
              setFormData({ name: '', email: '', password: '', phone: '', address: '' });
            }}
          >
            {isLogin ? 'Register here' : 'Login here'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default MemberAuth;
