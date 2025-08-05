// my-sensia-ui/src/components/PricingSection.jsx

import React, { useState } from 'react';
import './PricingSection.css'; // Import PricingSection specific styles

/**
 * PricingSection component to display different pricing tiers for woodls.
 * It follows a similar grid layout to Features and Solutions.
 * Buttons now trigger messages and backend interaction for "Choose Pro".
 */
function PricingSection() {
  const [message, setMessage] = useState(''); // State to hold messages
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  /**
   * Handles the click event for pricing plan buttons.
   * Displays a message and, for 'Pro' plan, interacts with the backend.
   * @param {string} planType - The type of plan ('Starter', 'Pro', 'Enterprise').
   */
  const handlePlanSelection = async (planType) => {
    setMessage(''); // Clear previous messages
    setMessageType('');

    if (planType === 'Starter') {
      setMessage('You\'ve selected the Starter plan! We\'ll guide you through the setup.');
      setMessageType('success');
    } else if (planType === 'Pro') {
      setMessage('Initiating Pro plan subscription...');
      setMessageType('info'); // Use 'info' for pending actions

      try {
        // Send a request to your Flask backend to simulate subscription initiation
        const response = await fetch('http://localhost:5000/subscribe', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ plan: 'Pro', price: 29 }), // Send plan details
        });

        const data = await response.json();

        if (response.ok) {
          setMessage(data.message || 'Pro plan subscription initiated successfully! Redirecting to payment...');
          setMessageType('success');
          // In a real app, you might redirect to a payment gateway here:
          // window.location.href = data.paymentUrl;
        } else {
          setMessage(data.message || 'Failed to initiate Pro plan subscription. Please try again.');
          setMessageType('error');
        }
      } catch (error) {
        console.error('Error initiating Pro plan subscription:', error);
        setMessage('Network error. Could not connect to the backend to initiate subscription.');
        setMessageType('error');
      }
    } else if (planType === 'Enterprise') {
      setMessage('Thank you for your interest in the Enterprise plan! Our sales team will contact you shortly.');
      setMessageType('success');
    }
  };

  return (
    <section id="pricing" className="pricing-section">
      <h2>Flexible Pricing Plans</h2>
      <p className="pricing-intro">Choose the plan that best fits your team's needs and scale as you grow.</p>

      <div className="pricing-grid">
        {/* Basic Plan */}
        <div className="pricing-card">
          <h3>Starter</h3>
          <p className="price">$9<span>/month</span></p>
          <ul className="features-list">
            <li>5 Projects</li>
            <li>10GB Storage</li>
            <li>Basic Analytics</li>
            <li>Email Support</li>
            <li className="unavailable">Advanced Reports</li>
            <li className="unavailable">Priority Support</li>
          </ul>
          <button className="secondary-btn" onClick={() => handlePlanSelection('Starter')}>Get Started</button>
        </div>

        {/* Pro Plan - Recommended */}
        <div className="pricing-card recommended">
          <h3>Pro</h3>
          <p className="price">$29<span>/month</span></p>
          <ul className="features-list">
            <li>Unlimited Projects</li>
            <li>100GB Storage</li>
            <li>Advanced Analytics</li>
            <li>Chat & Email Support</li>
            <li>Basic Reports</li>
            <li className="unavailable">Priority Support</li>
          </ul>
          <button className="primary-btn" onClick={() => handlePlanSelection('Pro')}>Choose Pro</button>
        </div>

        {/* Enterprise Plan */}
        <div className="pricing-card">
          <h3>Enterprise</h3>
          <p className="price">Custom</p>
          <ul className="features-list">
            <li>Unlimited Projects</li>
            <li>Unlimited Storage</li>
            <li>Custom Analytics</li>
            <li>24/7 Priority Support</li>
            <li>Advanced Reports</li>
            <li>Dedicated Account Manager</li>
          </ul>
          <button className="primary-btn" onClick={() => handlePlanSelection('Enterprise')}>Contact Sales</button>
        </div>
      </div>

      {/* Message display area */}
      {message && (
        <div className={`pricing-message ${messageType}`}>
          {message}
        </div>
      )}
    </section>
  );
}

export default PricingSection;
