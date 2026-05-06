import React, { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useParams, useNavigate } from "react-router-dom";

export default function AppointmentForm() {
  const { id } = useParams();
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();

  const doctor = doctors.find((doc) => doc.id === parseInt(id));

  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  if (!doctor) return <h2>Doctor not found</h2>;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:5000/appointment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          patientName: name,
          doctorName: doctor.name,
          date: date,
        }),
      });

      alert("Appointment Booked!");
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      alert("Error booking appointment");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-container">
      <h2>Book Appointment with {doctor.name}</h2>

      <input
        type="text"
        placeholder="Patient Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button type="submit">Book</button>
    </form>
  );
}