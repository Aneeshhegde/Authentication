import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import background from "../assets/images/Gemini_Generated_Image_e60xnhe60xnhe60x.png";
import "./Home.css";

function Home() {
  const buttonStyle = {
    display: "inline-block",
    padding: "12px 28px",
    borderRadius: "8px",
    textDecoration: "none",
    color: "#fff",
    background: "#2563eb",
    fontWeight: "600",
  };

  return (
    <div
      className="home"
      style={{
        backgroundImage: `url(${background})`,
        backgroundColor: "#101522",
        position: "relative",
      }}
    >
      <Navbar />

      <div
        className="overlay"
        style={{ pointerEvents: "none" }}
      ></div>

      <div
        className="hero"
        style={{ position: "relative", zIndex: 2 }}
      >
        <h1>Secure Authentication</h1>

        <p>
          Build Secure Authentication using
          <br />
          React • Express • MongoDB • JWT
        </p>

        <div className="buttons" style={{ position: "relative", zIndex: 3 }}>
          <Link to="/login" style={buttonStyle}>
            Login
          </Link>

          <Link to="/signup" style={{ ...buttonStyle, marginLeft: "12px" }}>
            Signup
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;