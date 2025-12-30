import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1d3557, #457b9d)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      color: "white",
      textAlign: "center",
      padding: 20
    }}>
      
      <h1 style={{ fontSize: 60, fontWeight: "bold", margin: 0 }}>
        GEETA E-COMMERCE
      </h1>

      <p style={{
        marginTop: 15,
        fontSize: 20,
        opacity: 0.9,
        maxWidth: 600
      }}>
        India’s Most Simple & Stylish Online Shopping Platform
      </p>

      <div style={{ marginTop: 40, display: "flex", gap: 20 }}>
        
        <Link to="/login">
          <button style={{
            padding: "12px 30px",
            fontSize: 18,
            borderRadius: 8,
            backgroundColor: "#f1faee",
            color: "#1d3557",
            border: "none",
            cursor: "pointer",
            fontWeight: "600",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
          }}>
            Login
          </button>
        </Link>

        <Link to="/signup">
          <button style={{
            padding: "12px 30px",
            fontSize: 18,
            borderRadius: 8,
            backgroundColor: "#e63946",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontWeight: "600",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
          }}>
            Sign Up
          </button>
        </Link>

      </div>

    </div>
  );
}
