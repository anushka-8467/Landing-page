// my-sensia-ui/src/components/LoginModal.jsx
import React, { useState } from 'react';
import './AuthModal.css'; // Import the shared CSS for modals

/**
 * LoginModal component for user authentication.
 * Handles user login by sending credentials to the Flask backend.
 *
 * @param {object} props - The component props.
 * @param {function} props.onClose - Function to call when the modal needs to be closed.
 */
function LoginModal({ onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(''); // State to hold messages (success/error)
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  /**
   * Handles the login form submission.
   * Sends user email and password to the backend for authentication.
   */
  const handleLogin = async () => {
    setMessage(''); // Clear any previous messages
    setMessageType('');

    // Basic client-side validation for empty fields
    if (!email || !password) {
      setMessage('Please enter both email and password.');
      setMessageType('error');
      return;
    }

    try {
      // Send a POST request to the Flask backend's login endpoint
      // NOTE: You need to implement the /login endpoint in your Flask app.
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Specify that we are sending JSON data
        },
        body: JSON.stringify({ email, password }), // Convert JS object to JSON string
      });

      const data = await response.json(); // Parse the JSON response from the backend

      if (response.ok) { // Check if the HTTP status code is 2xx (success)
        setMessage(data.message || 'Login successful!');
        setMessageType('success');
        setEmail(''); // Clear form fields on successful login
        setPassword('');
        // In a real application, you would typically:
        // 1. Store an authentication token (e.g., JWT) received from the backend in localStorage or a cookie.
        // 2. Redirect the user to a dashboard or close the modal and update UI state.
        // Example: localStorage.setItem('authToken', data.token);
        // Example: onClose(); // Close the modal
      } else { // If backend returned an error status (e.g., 400, 401, 500)
        setMessage(data.message || 'Login failed. Please check your credentials.');
        setMessageType('error');
      }
    } catch (error) {
      // Catch network-related errors (e.g., server not running, no internet)
      console.error('Network error during login:', error);
      setMessage('Network error. Could not connect to the server. Please ensure the backend is running and the /login endpoint is defined.');
      setMessageType('error');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* Close button for the modal */}
        <button className="modal-close-btn" onClick={onClose}>&times;</button>
        <h2>Log In</h2>
        {/* Email input field */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="modal-input"
        />
        {/* Password input field */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="modal-input"
        />
        {/* Login button */}
        <button onClick={handleLogin} className="modal-button">Log In</button>
        {/* Display messages (success or error) */}
        {message && (
          <p className={`modal-message ${messageType === 'error' ? 'error-text' : 'success-text'}`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default LoginModal;
