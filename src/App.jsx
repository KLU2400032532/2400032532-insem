import React from 'react';
import EventCalendar from './EventCalendar.jsx';
import './App.css'; // Import the new CSS file

function App() {
  return (
    <div className="App">
      <header>
        <h1 className="App-header">Interactive Calendar</h1>
      </header>
      <main>
        <EventCalendar />
      </main>
    </div>
  );
}

export default App;