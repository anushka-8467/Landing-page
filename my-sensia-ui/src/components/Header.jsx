// my-sensia-ui/src/components/Header.jsx

    import React from 'react';
    import './Header.css'; // Import Header specific styles

    /**
     * Header component for the landing page.
     * Displays the logo, navigation links, and login/signup buttons.
     * Implements smooth scrolling for navigation links.
     * Now includes arrow-down icons for Home and Pricing links.
     *
     * @param {object} props - The component props.
     * @param {function} props.onLoginClick - Function to call when "Log in" button is clicked.
     * @param {function} props.onSignupClick - Function to call when "Sign Up Free" button is clicked.
     */
    function Header({ onLoginClick, onSignupClick }) {

      /**
       * Handles clicks on navigation links to enable smooth scrolling to sections.
       * @param {string} sectionId - The ID of the section to scroll to (e.g., 'home', 'features').
       * @param {Event} event - The click event object.
       */
      const handleNavLinkClick = (sectionId, event) => {
        event.preventDefault(); // Prevent the default jump behavior of the anchor link

        const section = document.getElementById(sectionId);
        if (section) {
          // Use scrollIntoView with 'smooth' behavior for a smooth animation
          section.scrollIntoView({
            behavior: 'smooth',
            block: 'start' // Align the top of the element with the top of the scroll area
          });
        }
      };

      return (
        
        <header className="header">
          <div className="logo">
            {/*
              IMPORTANT: Update the 'src' below to your new transparent PNG file.
              For example: src="/woodls_transparent.png"
            */}
            <a href="#home" className="logo-link" onClick={(e) => handleNavLinkClick('home', e)}>
              <img src="/woodls_transparent.png" alt="woodls logo" className="logo-image" /> {/* CHANGED HERE */}
            </a>
          </div>
          <nav className="header-nav">
            <ul>
              <li>
                {/* Home link with arrow */}
                <a href="#home" onClick={(e) => handleNavLinkClick('home', e)}>
                  Home <span className="arrow-down"></span>
                </a>
              </li>
              <li className="dropdown">
                {/* Features link with arrow */}
                <a href="#features" onClick={(e) => handleNavLinkClick('features', e)}>
                  Features <span className="arrow-down"></span>
                </a>
                {/* Dropdown content can be added here if needed */}
              </li>
              <li className="dropdown">
                {/* Solutions link with arrow */}
                <a href="#solutions" onClick={(e) => handleNavLinkClick('solutions', e)}>
                  Solutions <span className="arrow-down"></span>
                </a>
                {/* Dropdown content can be added here if needed */}
              </li>
              <li>
                {/* Pricing link with arrow */}
                <a href="#pricing" onClick={(e) => handleNavLinkClick('pricing', e)}>
                  Pricing <span className="arrow-down"></span>
                </a>
              </li>
            </ul>
          </nav>
         
<div className="header-right">
    <button className="header-button login-button">Log In</button>
    <button className="header-button signup-button">Sign Up Free</button>
</div>
        </header>
      );
    }

    export default Header;
    