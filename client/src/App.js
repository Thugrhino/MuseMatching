import React from 'react';
import './App.css';
import SongSearch from './SongSearch';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <ul>
          <li>Chat</li>
          <li>Partnership</li>
          <li>Blog</li>
          <li className="brand">MATCH<span>MAKER</span></li>
          <li>Log In</li>
          <li className="signup">Sign Up</li>
        </ul>
      </nav>

      <header className="hero">
        <h1>
          Find Your <span>Real Connections</span>
        </h1>
        <p>
          We are committed to helping singles find love every day and are confident in our ability to do so.
          Our platform matches singles for lasting and fulfilling relationships.
        </p>
        <button className="cta-button">Join MatchMaker</button>
      </header>

      <section className="song-selection">
        <h2>Select Your Most Relatable Song</h2>
        <SongSearch />
      </section>
    </div>
  );
}

export default App;
