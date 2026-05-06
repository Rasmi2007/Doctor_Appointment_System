import React, { createContext, useState } from "react";
import doctorsData from "../data/doctors";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [doctors] = useState(doctorsData);
  const [appointments, setAppointments] = useState([]);

  const bookAppointment = (appointment) => {
    setAppointments([...appointments, appointment]);
  };

  return (
    <AppContext.Provider value={{ doctors, appointments, bookAppointment }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;