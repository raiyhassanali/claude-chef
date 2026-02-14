import { useState } from "react";
import Header from "./components/Header.jsx";
import Main from "./components/Main.jsx";
import History from "./components/History.jsx";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("generator");

  return (
    <>
      <Header />
      <nav className="nav-buttons">
        <button
          className={`nav-btn ${activeTab === "generator" ? "active" : ""}`}
          onClick={() => setActiveTab("generator")}
        >
          Recipe Generator
        </button>
        <button
          className={`nav-btn ${activeTab === "history" ? "active" : ""}`}
          onClick={() => setActiveTab("history")}
        >
          Recipe History
        </button>
      </nav> 

      {activeTab === "generator" ? <Main /> : <History />}
    </>
  );
}

export default App;
