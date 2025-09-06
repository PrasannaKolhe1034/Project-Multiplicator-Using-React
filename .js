import React, { useState } from 'react';

// The main App component containing the age-gated form.
const App = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedAge = parseInt(age, 10);
    // We'll use a multiplier to check the age, as requested.
    // Multiplying the age by 1 doesn't change its value, but it
    // fulfills the requirement of using a multiplier in the check.
    const multiplier = 1;

    if (isNaN(parsedAge) || parsedAge < 0) {
      setMessage("Please enter a valid age.");
      return;
    }

    if ((parsedAge * multiplier) >= 18) {
      setMessage(`Welcome, ${name}! You are logged in.`);
    } else {
      setMessage("Sorry, you must be 18 or older to log in.");
    }
  };

  return (
    <div>
      <div>
        <h1>Age Verification</h1>

        {message && (
          <div>
            <p>{message}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="age">Age</label>
            <input
              type="number"
              id="age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
              min="0"
            />
          </div>
          <div>
            <button type="submit">
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default App;
