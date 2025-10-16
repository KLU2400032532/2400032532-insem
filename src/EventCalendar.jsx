import React, { useState } from 'react';
import './EventCalendar.css';

// Predefined array of events
const predefinedEvents = [
  { date: '2025-10-17', title: 'Team Meeting', description: 'Discuss Q4 roadmap and project updates.' },
  { date: '2025-10-22', title: 'Project Deadline', description: 'Submit the final report for the Chat4Health project.' },
  { date: '2025-10-22', title: 'Dentist Appointment', description: 'Annual check-up at 2:00 PM.' },
  { date: '2025-11-05', title: 'React Workshop', description: 'Workshop on advanced React hooks.' },
];

// Helper function to format a Date object into 'YYYY-MM-DD' string
const formatDate = (date) => {
  if (!date) return '';
  // Intl.DateTimeFormat is a modern way to format dates
  return new Intl.DateTimeFormat('fr-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
};

const EventCalendar = () => {
  // State to store the currently selected date, initialized to today
  const [selectedDate, setSelectedDate] = useState(new Date());

  const today = new Date();
  const month = today.getMonth();
  const year = today.getFullYear();

  // Get the first day of the month (0=Sun, 1=Mon, ...) and total days in the month
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Create a Set of dates that have events for quick lookup
  const eventDates = new Set(predefinedEvents.map(event => event.date));

  const renderCalendar = () => {
    const calendarDays = [];
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Add headers for the days of the week
    daysOfWeek.forEach(day => {
      calendarDays.push(<div key={day} className="calendar-header">{day}</div>);
    });

    // Add empty cells for the days before the 1st of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      calendarDays.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    // Add a cell for each day of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(year, month, day);
      const dateStr = formatDate(currentDate);

      // Determine the CSS classes for the day
      const isSelected = formatDate(selectedDate) === dateStr;
      const hasEvent = eventDates.has(dateStr);
      
      const dayClasses = `calendar-day ${isSelected ? 'selected' : ''} ${hasEvent ? 'has-event' : ''}`;

      calendarDays.push(
        <div
          key={day}
          className={dayClasses}
          onClick={() => setSelectedDate(currentDate)}
        >
          {day}
        </div>
      );
    }
    return calendarDays;
  };

  // Filter events to find those that match the selected date
  const selectedDayEvents = predefinedEvents.filter(
    event => event.date === formatDate(selectedDate)
  );

  return (
    <div className="calendar-container">
      <h2>{today.toLocaleString('default', { month: 'long', year: 'numeric' })}</h2>
      <div className="calendar-grid">
        {renderCalendar()}
      </div>
      <div className="event-details">
        <h3>Events for {selectedDate.toDateString()}</h3>
        {selectedDayEvents.length > 0 ? (
          <ul>
            {selectedDayEvents.map((event, index) => (
              <li key={index}>
                <strong>{event.title}:</strong> {event.description}
              </li>
            ))}
          </ul>
        ) : (
          <p>No events scheduled for this day. ✨</p>
        )}
      </div>
    </div>
  );
};

export default EventCalendar;