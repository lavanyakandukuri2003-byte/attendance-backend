const mongoose = require("mongoose");
const Student = require("./models/Student");

mongoose.connect("mongodb://127.0.0.1:27017/attendance")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error(err));

const today = new Date().toISOString().split("T")[0]; // example: "2025-09-15"

const students = [
  { name: "Lavanya", rollNumber: "101", attendance: [today] },
  { name: "Rahul", rollNumber: "102", attendance: [today, "2025-09-14"] },
  { name: "Anjali", rollNumber: "103", attendance: [today] },
  { name: "Loshini", rollNumber: "108", attendance: [today] },
  { name: "Lahari", rollNumber: "110", attendance: [today] },
  { name: "Vikram", rollNumber: "104", attendance: [today] },
  { name: "Priya", rollNumber: "105", attendance: [today, "2025-09-10"] },
  { name: "Bhanu", rollNumber: "109", attendance: [today] },
  { name: "Nandhini", rollNumber: "113", attendance: [today] },
  { name: "Swathi", rollNumber: "114", attendance: [today] },
  { name: "Mounika", rollNumber: "115", attendance: [today] },
  { name: "Tejasri", rollNumber: "116", attendance: [today, "2025-09-12"] },
  { name: "Esha", rollNumber: "117", attendance: [today] },
  { name: "Pravalika", rollNumber: "120", attendance: [today] },
  { name: "Hema", rollNumber: "118", attendance: [today] }
];

async function seed() {
  try {
    await Student.deleteMany({});
    const result = await Student.insertMany(students);
    console.log("✅ Sample students inserted:", result.length);
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
  }
}

seed();



