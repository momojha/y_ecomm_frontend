import React, { useState, useContext } from "react";
import { AuthContext } from "../AuthContext";
import { apiFetch } from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      const data = await apiFetch("/auth/signup", {
        method: "POST",
        body: JSON.stringify(form),
      });

      login(data.token, data.user);
      nav("/home");
    } catch (error) {
      setErr(error.message || "Signup failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",

        // 🔥 Fashion background image
        backgroundImage:
          "url('https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1400&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
        }}
      ></div>

      {/* Signup Card */}
      <div
        style={{
          position: "relative",
          background: "rgba(255,255,255,0.95)",
          padding: "40px 35px",
          width: "400px",
          borderRadius: 12,
          boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: 25,
            color: "#1d3557",
          }}
        >
          Create Your Account
        </h2>

        {err && (
          <div
            style={{
              background: "#ffdddd",
              padding: 10,
              borderRadius: 6,
              marginBottom: 15,
              color: "#b00000",
              textAlign: "center",
              fontSize: 14,
            }}
          >
            {err}
          </div>
        )}

        <form
          onSubmit={submit}
          style={{ display: "flex", flexDirection: "column", gap: 15 }}
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handle}
            style={{
              padding: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 16,
            }}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email ID / Username"
            value={form.email}
            onChange={handle}
            style={{
              padding: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 16,
            }}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handle}
            style={{
              padding: 12,
              borderRadius: 8,
              border: "1px solid #ccc",
              fontSize: 16,
            }}
            required
          />

          <button
            type="submit"
            style={{
              padding: 12,
              borderRadius: 8,
              border: "none",
              background: "#e63946",
              color: "white",
              fontSize: 18,
              cursor: "pointer",
              fontWeight: "bold",
              marginTop: 10,
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
