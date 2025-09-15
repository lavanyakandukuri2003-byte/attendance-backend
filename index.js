const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const QRCode = require("qrcode");   // ✅ QRCode package import
const Student = require("./models/Student");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/attendance")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

// ================== ROUTES ==================

// 🔹 Get all students
app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Add new student
app.post("/api/students", async (req, res) => {
  try {
    const { name, rollNumber } = req.body;
    const newStudent = new Student({ name, rollNumber, attendance: [] });
    await newStudent.save();
    res.json(newStudent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Mark attendance
app.post("/api/students/:id/attendance", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    student.attendance.push(new Date()); // add today's date
    await student.save();

    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🔹 Generate QR code for a student
app.get("/api/students/:id/qrcode", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ error: "Student not found" });
    }

    // QR code content = student ID
    const qrData = student._id.toString();
    const qrImage = await QRCode.toDataURL(qrData);

    res.json({ qrCode: qrImage });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============================================

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
