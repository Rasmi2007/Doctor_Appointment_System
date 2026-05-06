import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import DoctorCard from "../components/DoctorCard";

export default function Doctors() {
  const { doctors } = useContext(AppContext);

  return (
    <div className="container">
      <h2>Available Doctors</h2>

      <div className="grid">
        {doctors.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
}