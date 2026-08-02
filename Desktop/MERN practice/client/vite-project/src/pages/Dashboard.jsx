import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <div className="card">
          <h1>Welcome 🎉</h1>

          <p>You are successfully logged in.</p>

          <button type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </>
  );
}

export default Dashboard;