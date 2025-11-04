import React, { useState } from 'react';

const SongSelection = () => {
  const [selectedSong, setSelectedSong] = useState('');

  const songs = [
    'Song 1',
    'Song 2',
    'Song 3',
    'Song 4',
    'Song 5'
  ];

  const handleChange = (event) => {
    setSelectedSong(event.target.value);
  };

  const handleSubmit = () => {
    alert(`You selected: ${selectedSong}`);
  };

  return (
    <div>
      <h1>MuseMatching</h1>
      <select value={selectedSong} onChange={handleChange}>
        <option value="">Select a Song</option>
        {songs.map((song, index) => (
          <option key={index} value={song}>{song}</option>
        ))}
      </select>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};

export default SongSelection;
