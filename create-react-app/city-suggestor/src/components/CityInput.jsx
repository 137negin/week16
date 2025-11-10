import React, { useState } from 'react';
import cities from '../assets/cities.json';
import './CityInput.css';

function CityInput() {
  const [input, setInput] = useState('');
  const [suggestion, setSuggestion] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);

    const match = cities.find(city => city.startsWith(value));
    setSuggestion(match || '');
  };

  return (
    <div className="input-container">
      <input
        type="text"
        value={input}
        onChange={handleChange}
        className="city-input"
        placeholder="نام شهر را وارد کنید..."
      />
      {suggestion && (
        <div className="suggestion-box">
          پیشنهاد: <span>{suggestion}</span>
        </div>
      )}
    </div>
  );
}

export default CityInput;