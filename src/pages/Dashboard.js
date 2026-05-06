import React, { useEffect, useState } from "react";

export default function Dashboard() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/appointments")
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h2>Appointments</h2>

      {appointments.length === 0 ? (
        <p>No appointments yet</p>
      ) : (
        appointments.map((a) => (
          <div key={a.id} className="card">
            <p><b>Patient:</b> {a.patient_name}</p>
            <p><b>Doctor:</b> {a.doctor_name}</p>
            <p><b>Date:</b> {a.date}</p>
          </div>
        ))
      )}
    </div>
  );
}