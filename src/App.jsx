import { useState } from "react";
import "./App.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showText, setShowText] = useState(true);

  const students = [
    "Naveen",
    "Rahul",
    "Priya",
    "Karthik",
    "Anu",
  ];

  return (
    <div className="container">
      <h1>React Conditional & List Rendering</h1>

      {/* Conditional Rendering */}
      <div className="card">
        <h2>Conditional Rendering</h2>

        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? "Logout" : "Login"}
        </button>

        <p>
          {isLoggedIn
            ? "Welcome User! You are logged in."
            : "Please login to continue."}
        </p>

        <button onClick={() => setShowText(!showText)}>
          {showText ? "Hide Message" : "Show Message"}
        </button>

        {showText && (
          <p className="message">
            This message is shown using conditional rendering.
          </p>
        )}
      </div>

      {/* List Rendering */}
      <div className="card">
        <h2>Student List</h2>

        <div className="list">
          {students.map((student, index) => (
            <div className="studentCard" key={index}>
              <h3>{student}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}