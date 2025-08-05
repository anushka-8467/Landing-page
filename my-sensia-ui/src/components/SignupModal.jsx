// my-sensia-ui/src/components/SignupModal.jsx
import React, { useState } from 'react';
import './AuthModal.css'; // Import the shared CSS for modals

/**
 * SignupModal component for user registration.
 * Handles user signup by sending new user credentials to the Flask backend.
 *
 * @param {object} props - The component props.
 * @param {function} props.onClose - Function to call when the modal needs to be closed.
 */
function SignupModal({ onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(''); // State to hold messages (success/error)
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  /**
   * Handles the signup form submission.
   * Sends new user email and password to the backend for registration.
   */
  const handleSignup = async () => {
    setMessage(''); // Clear any previous messages
    setMessageType('');

    // Basic client-side validation for empty fields
    if (!email || !password) {
      setMessage('Please enter both email and password.');
      setMessageType('error');
      return;
    }
    // Basic client-side password length validation
    if (password.length < 6) {
      setMessage('Password must be at least 6 characters long.');
      setMessageType('error');
      return;
    }

    try {
      // Send a POST request to the Flask backend's signup endpoint
      // NOTE: You need to implement the /signup endpoint in your Flask app.
      const response = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Specify that we are sending JSON data
        },
        body: JSON.stringify({ email, password }), // Convert JS object to JSON string
      });

      const data = await response.json(); // Parse the JSON response from the backend

      if (response.ok) { // Check if the HTTP status code is 2xx (e.g., 201 Created)
        setMessage(data.message || 'Signup successful! You can now log in.');
        setMessageType('success');
        setEmail(''); // Clear form fields on successful signup
        setPassword('');
        // Optional: Automatically close the modal or redirect to the login modal/page after a short delay
        // setTimeout(onClose, 2000);
      } else { // If backend returned an error status (e.g., 400, 409, 500)
        setMessage(data.message || 'Signup failed.');
        setMessageType('error');
      }
    } catch (error) {
      // Catch network-related errors (e.g., server not running, no internet)
      console.error('Network error during signup:', error);
      setMessage('Network error. Could not connect to the server. Please ensure the backend is running and the /signup endpoint is defined.');
      setMessageType('error');
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {/* Close button for the modal */}
        <button className="modal-close-btn" onClick={onClose}>&times;</button>
        <h2>Sign Up for Free</h2>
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
        {/* Signup button */}
        <button onClick={handleSignup} className="modal-button">Sign Up</button>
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

export default SignupModal;
