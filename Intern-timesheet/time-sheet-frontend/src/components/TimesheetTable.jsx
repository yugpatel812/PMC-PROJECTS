import React from 'react';
import '../css/TimesheetTable.css';

const TimesheetTable = ({ timesheets, title }) => {
  const totalHours = timesheets.reduce((sum, t) => sum + parseFloat(t.hours), 0).toFixed(2);

  if (!timesheets || timesheets.length === 0) {
    return <p className="no-data">No timesheet entries found.</p>;
  }

  return (
    <div className="table-container">
      <div className="table-header">
        <h3>{title}</h3>
        <span>Total Hours: {totalHours} ({timesheets.length} entries)</span>
      </div>

      <div className="table-wrapper">
        <table className="timesheet-table">
          <thead>
            <tr>
              <th>Intern</th>
              <th>Date</th>
              <th>Hours</th>
            </tr>
          </thead>
          <tbody>
            {timesheets.map((t) => (
              <tr key={t.id}>
                <td>
                  <strong>{t.intern ? t.intern.name : 'N/A'}</strong>
                  <p className="email">{t.intern ? t.intern.email : ''}</p>
                </td>
                <td>{t.date}</td>
                <td className="hours">{parseFloat(t.hours).toFixed(1)}h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TimesheetTable;
