import React, { useState, useEffect } from "react";
import "./App.css";
import StudentManagement from "./components/StudentManagement/StudentManagement";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Lưu trạng thái chế độ sáng/tối vào localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    if (savedMode) {
      setIsDarkMode(JSON.parse(savedMode));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(isDarkMode));
    document.body.classList.toggle("dark-mode", isDarkMode);
  }, [isDarkMode]);

  return (
    <div className={isDarkMode ? "dark-mode" : ""}>
      <StudentManagement />
      <div className="theme-toggle-container">
        <button
          className="theme-toggle-btn"
          onClick={() => setIsDarkMode(!isDarkMode)}
        >
          <span
            className={`theme-toggle-icon ${isDarkMode ? "sun" : "moon"}`}
          ></span>
        </button>
      </div>
    </div>
  );
}

export default App;
