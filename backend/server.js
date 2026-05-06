const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root", // ⚠️ CHANGE THIS: Try "" (empty) first, then "root", or your actual password
});

db.connect((err) => {
  if (err) {
    console.log("❌ DB CONNECTION ERROR:", err.message);
    console.log("\n💡 Troubleshooting:");
    console.log("1. Is MySQL running via XAMPP or Workbench?");
    console.log("2. Is your root password correct? Change it in server.js line 13.");
  } else {
    console.log("✅ Connected to MySQL");
    
    // Auto-create database
    db.query("CREATE DATABASE IF NOT EXISTS doctor_app", (err) => {
      if (err) {
        console.log("❌ Error creating database:", err);
        return;
      }
      
      console.log("✅ Database 'doctor_app' is ready");
      
      // Select the database
      db.changeUser({ database: "doctor_app" }, (err) => {
        if (err) {
          console.log("❌ Error switching to database:", err);
          return;
        }

        // Create users table if it doesn't exist
        const createUsersTable = `
          CREATE TABLE IF NOT EXISTS users (
            id INT PRIMARY KEY AUTO_INCREMENT,
            username VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL
          )
        `;
        
        db.query(createUsersTable, (err) => {
          if (err) console.log("❌ Users table creation error:", err);
          else console.log("✅ Users table ready");
        });

        // Create appointments table if it doesn't exist
        const createAppointmentsTable = `
          CREATE TABLE IF NOT EXISTS appointments (
            id INT PRIMARY KEY AUTO_INCREMENT,
            patient_name VARCHAR(255) NOT NULL,
            doctor_name VARCHAR(255) NOT NULL,
            date VARCHAR(255) NOT NULL
          )
        `;
        
        db.query(createAppointmentsTable, (err) => {
          if (err) console.log("❌ Appointments table creation error:", err);
          else console.log("✅ Appointments table ready");
        });
      });
    });
  }
});

// ================= LOGIN + AUTO SIGNUP =================
app.post("/login", (req, res) => {
  console.log("👉 BODY:", req.body);

  const { username, password } = req.body;

  // ❌ If no data received
  if (!username || !password) {
    return res.json({ success: false, msg: "Please enter both username and password" });
  }

  // 🔍 Check if user exists
  db.query(
    "SELECT * FROM users WHERE username=?",
    [username],
    (err, result) => {
      if (err) {
        console.log("❌ DB ERROR:", err);
        return res.json({ success: false, msg: "Database error: " + err.message });
      }

      console.log("👉 DB RESULT:", result);

      // ✅ USER EXISTS
      if (result.length > 0) {
        if (result[0].password === password) {
          console.log("✅ LOGIN SUCCESS");
          return res.json({ success: true, msg: "Login Success" });
        } else {
          console.log("❌ WRONG PASSWORD");
          return res.json({ success: false, msg: "Wrong password for this username" });
        }
      }
      // 🆕 NEW USER → INSERT
      else {
        console.log("🆕 Creating new user...");

        db.query(
          "INSERT INTO users (username, password) VALUES (?, ?)",
          [username, password],
          (err) => {
            if (err) {
              console.log("❌ INSERT ERROR:", err);
              return res.json({ success: false, msg: "Error creating user: " + err.message });
            }

            console.log("✅ USER CREATED");
            return res.json({ success: true, msg: "Account created and logged in" });
          }
        );
      }
    }
  );
});

// ================= BOOK APPOINTMENT =================
app.post("/appointment", (req, res) => {
  const { patientName, doctorName, date } = req.body;

  console.log("📅 Booking:", patientName, doctorName, date);

  db.query(
    "INSERT INTO appointments (patient_name, doctor_name, date) VALUES (?, ?, ?)",
    [patientName, doctorName, date],
    (err) => {
      if (err) {
        console.log("❌ Booking Error:", err);
        return res.send("Error");
      }

      console.log("✅ Appointment Booked");
      res.send("Success");
    }
  );
});

// ================= GET APPOINTMENTS =================
app.get("/appointments", (req, res) => {
  db.query("SELECT * FROM appointments", (err, result) => {
    if (err) {
      console.log("❌ Fetch Error:", err);
      return res.send([]);
    }

    res.send(result);
  });
});

// ================= TEST ROUTE =================
app.get("/test", (req, res) => {
  res.send("Backend working ✅");
});

// ================= START SERVER =================
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});