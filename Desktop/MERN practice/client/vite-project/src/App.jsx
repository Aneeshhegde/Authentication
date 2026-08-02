import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import IntroVideo from "./components/IntroVideo";

import "./App.css";

function App() {
  const [showVideo, setShowVideo] = useState(() => {
    return localStorage.getItem("introVideoSeen") !== "true";
  });

  const handleFinishIntro = () => {
    localStorage.setItem("introVideoSeen", "true");
    setShowVideo(false);
  };

  if (showVideo) {
    return <IntroVideo onFinish={handleFinishIntro} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;