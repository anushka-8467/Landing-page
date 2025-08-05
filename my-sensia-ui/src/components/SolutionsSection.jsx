// my-sensia-ui/src/components/SolutionsSection.jsx

import React from 'react';
// import './SolutionsSection.css'; // No specific CSS needed if global styles are sufficient

/**
 * SolutionsSection component to highlight how woodls solves common project management challenges.
 * Now includes simple SVG icons and a "Discover More" button for each solution.
 */
function SolutionsSection() {
  return (
    <section id="solutions" className="solutions-section">
      <h2>Solutions for Every Challenge</h2>
      <div className="solutions-grid">
        <div className="solution-item">
          {/* Icon for Project Managers - Briefcase */}
          <svg className="solution-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
          </svg>
          <h3>For Project Managers</h3>
          <p>Gain complete oversight, streamline workflows, and ensure projects stay on track and within budget.</p>
          <button className="primary-btn">Discover More</button> {/* CONFIRM THIS CLASS */}
        </div>
        <div className="solution-item">
          {/* Icon for Teams - Users/Group */}
          <svg className="solution-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="8.5" cy="7" r="4"></circle>
            <polyline points="17 11 19 13 23 9"></polyline>
          </svg>
          <h3>For Teams</h3>
          <p>Enhance collaboration, clarify roles, and improve communication for efficient task execution.</p>
          <button className="primary-btn">Discover More</button> {/* CONFIRM THIS CLASS */}
        </div>
        <div className="solution-item">
          {/* Icon for Executives - Crown/Star */}
          <svg className="solution-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 17H4a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-1"></path>
            <path d="M12 15l-3.5 4L2 17l4-4 3.5 4 3.5-4 4 4-3.5-4z"></path>
          </svg>
          <h3>For Executives</h3>
          <p>Access high-level insights, make data-driven decisions, and ensure strategic alignment across all initiatives.</p>
          <button className="primary-btn">Discover More</button> {/* CONFIRM THIS CLASS */}
        </div>
        <div className="solution-item">
          {/* Icon for Freelancers - Person/Briefcase */}
          <svg className="solution-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="8.5" cy="7" r="4"></circle>
            <line x1="20" y1="8" x2="20" y2="14"></line>
            <line x1="23" y1="11" x2="17" y2="11"></line>
          </svg>
          <h3>For Freelancers</h3>
          <p>Organize multiple client projects, track time, and manage deliverables with ease.</p>
          <button className="primary-btn">Discover More</button> {/* CONFIRM THIS CLASS */}
        </div>
      </div>
    </section>
  );
}

export default SolutionsSection;
