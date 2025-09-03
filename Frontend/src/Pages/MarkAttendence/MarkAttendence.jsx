import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import "./MarkAttendence.css";

const MarkAttendence = () => {
  const [studentsData, setStudentsData] = useState([]);

  const getStudentsData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/user/students");
      console.log(res);
      setStudentsData(res.data.data);
    } catch (error) {
      console.log("Error while fetching Students", error);
    }
  };

  const handleAttendence = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/user/students/${id}/toggle`
      );
      const newStatus = res.data.status;
      setStudentsData((prevData) =>
        prevData.map((student) =>
          student.id === id ? { ...student, status: newStatus } : student
        )
      );
    } catch (error) {
      console.log("Error while toggling", error);
    }
  };

  useEffect(() => {
    getStudentsData();
  }, []);

  return (
    <div className="attendence-container">
      <h2>Mark Attendence for Today</h2>
      <ul className="students-list-container">
        {studentsData.map((student) => (
          <li className="card" key={student.id}>
            <h4>{student.name}</h4>
            <p>{student.qualification}</p>
            <button
              onClick={() => handleAttendence(student.id)}
              style={{
                backgroundColor: student.status === "Present" ? "green" : "red",
                color: "white",
                border: "none",
                borderRadius: "3px",
                padding: "6px 16px",
                marginTop: "12px",
              }}
            >
              {student.status === "Present" ? "Absent" : "Present"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MarkAttendence;
