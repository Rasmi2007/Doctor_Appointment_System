import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      
      <div className="hero">
        <h1>Welcome to HealthCare 🏥</h1>
        <p>
          Book appointments with trusted doctors anytime, anywhere.
        </p>

        <button onClick={() => navigate("/doctors")}>
          Book Appointment
        </button>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>👨‍⚕️ Expert Doctors</h3>
          <p>Consult experienced and verified doctors.</p>
        </div>

        <div className="feature-card">
          <h3>⏰ Easy Booking</h3>
          <p>Schedule appointments in just a few clicks.</p>
        </div>

        <div className="feature-card">
          <h3>💊 Quality Care</h3>
          <p>Get the best treatment and health advice.</p>
        </div>
      </div>

    </div>
  );
}