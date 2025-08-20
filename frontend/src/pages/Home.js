import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ExtraContent from "./ExtraContent";
import Content from "./Content";
import "../styles/Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* Hero Section with Background */}
      <div
        className="home-bg"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1350&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          position: "relative",
        }}
      >
        {/* Transparent overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(10, 10, 30, 0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
        >
          <motion.div
            className="home-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ textAlign: "center", color: "white", maxWidth: "800px" }}
          >
            <h1 className="home-title">Excel File Analytics</h1>
            <p className="home-desc">
              Effortlessly upload, view, and analyze your Excel files online. Our
              platform offers instant statistics, chart visualizations, and secure
              file management for all your spreadsheet needs.
              <br />
              <span>A detective or investigator for spreadsheets.</span>
            </p>

            <motion.button
              className="home-about-btn"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/about")}
              style={{
                marginTop: "20px",
                padding: "12px 24px",
                border: "none",
                borderRadius: "8px",
                background: "#4f46e5",
                color: "white",
                fontSize: "1rem",
                cursor: "pointer",
              }}
            >
              🚀 Explore Features
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Extra Sections */}
      <div>
        <ExtraContent />
      </div>
      <div>
        <Content />
      </div>
    </>
  );
}

export default Home;
