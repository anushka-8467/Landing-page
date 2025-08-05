// my-sensia-ui/src/App.jsx
import { useState } from 'react';
import Header from './components/Header.jsx';
import HeroSection from './components/HeroSection.jsx';
import DemoFormSection from './components/DemoFormSection.jsx';
import FeaturesSection from './components/FeaturesSection.jsx';
import SolutionsSection from './components/SolutionsSection.jsx';
import PricingSection from './components/PricingSection.jsx';
import LoginModal from './components/LoginModal.jsx';
import SignupModal from './components/SignupModal.jsx';

// Import global and component-specific styles
import './style.css';
import './components/HeroSection.css';
import './components/AuthModal.css'; // Styles for login/signup modals
import './components/Header.css'; // Styles for the header
import './components/PricingSection.css'; // Styles for the pricing section

function App() {
  // State to control the visibility of Login and Signup modals
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);

  // Functions to open and close the Login modal
  const openLoginModal = () => setShowLoginModal(true);
  const closeLoginModal = () => setShowLoginModal(false);

  // Functions to open and close the Signup modal
  const openSignupModal = () => setShowSignupModal(true);
  const closeSignupModal = () => setShowSignupModal(false);

  return (
    <div className="app-container">
      {/* Header component, passing functions to open modals */}
      <Header onLoginClick={openLoginModal} onSignupClick={openSignupModal} />

      {/* Main sections of the landing page */}
      <HeroSection />
      <DemoFormSection />
      <FeaturesSection />
      <SolutionsSection />
      <PricingSection />

      {/* Conditionally render LoginModal based on showLoginModal state */}
      {showLoginModal && <LoginModal onClose={closeLoginModal} />}

      {/* Conditionally render SignupModal based on showSignupModal state */}
      {showSignupModal && <SignupModal onClose={closeSignupModal} />}
    </div>
  );
}

export default App;
