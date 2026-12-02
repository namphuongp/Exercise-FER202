import React from "react";
import studentProfile from "./datas/student";
import friends from "./datas/friends";
import { useState } from "react";
function App() {
  const [status, setStatus] = useState(studentProfile.isOnline);
  const [follow, setFollow] = useState();
  return (
    <div>
      <div
        style={{
          width: "650px",
          margin: "20px auto",
          border: "1px solid",
          borderRadius: "8px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "20px",
          }}
        >
          <img
            src={studentProfile.avatar}
            alt="Student Avatar"
            style={{
              width: "120px",
              height: "120px",
              marginRight: "40px",
            }}
          />

          <div>
            <h2>{studentProfile.fullName}</h2>
            <p>Student Profile Card</p>
            <b>Student ID: {studentProfile.studentId}</b>
          </div>
        </div>

        <div style={{ marginLeft: "30px" }}>
          <p>
            <b>Information: {}</b> {studentProfile.fullName} (
            {studentProfile.studentId}) - class {studentProfile.className} -
            subject {studentProfile.subject}
          </p>
          <p>
            <b>Class: {}</b> {studentProfile.className}
          </p>
          <p>
            <b>Subject: {}</b>
            {studentProfile.subject}
          </p>
        </div>

        <div style={{ marginLeft: "30px" }}>
          <h5>Hobbies</h5>
          <p style={{ marginLeft: "10px" }}>
            {" "}
            {studentProfile.hobbies.join(" ")}{" "}
          </p>
          <h5>Current Student Status</h5>
          <p style={{ marginLeft: "10px" }}>
            <b>{status ? "Online" : "Offline"}</b>{" "}
            {status
              ? "- Student is available now"
              : "- Student is not available now"}
          </p>
        </div>
        {status ? (
          <button onClick={() => setStatus(!status)} style={{ marginLeft: "30px" }}>Switch to Offline</button>
        ) : (
          <button onClick={() => setStatus(!status)} style={{ marginLeft: "30px" }}>Switch to Online</button>
        )}

        <h2 style={{ marginLeft: "30px", marginTop: "30px" }}>My Friends</h2>
        <div style={{ marginLeft: "30px" }}>
          <p>Total friends: {friends.length}</p>
          {friends.map((f) => (
            <div style={{ marginBottom: "10px" }}>
              <b>
                {f.name} - {f.age} - {f.address} <button>{f.isFollowing ? "Unfollow" : "Follow"}</button>
              </b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
