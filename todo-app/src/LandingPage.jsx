import React from 'react';
import './LandingPage.css';

function LandingPage({ onStart }) {
  return (
    <div className="landing-container">
      <h1>Welcome to Your Todo App!</h1>
      <p>Organize your tasks efficiently with our simple and intuitive todo list.</p>
      <button onClick={onStart}>Get Started</button>
    </div>
  );
}

export default LandingPage;
