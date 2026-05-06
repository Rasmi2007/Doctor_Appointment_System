import React from "react";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  return (
    <div className="card">
      <h3>{doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <p>{doctor.available ? "Available" : "Not Available"}</p>

      {doctor.available && (
        <Link to={`/book/${doctor.id}`} className="btn">
          Book
        </Link>
      )}
    </div>
  );
}