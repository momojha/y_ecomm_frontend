import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../../utils/api";

export default function AdminNavbar() {
  const [notifications, setNotifications] = useState([]);
  const nav = useNavigate();
  const adminToken = localStorage.getItem("adminToken");

  useEffect(() => {
    loadNotifications();
    const timer = setInterval(loadNotifications, 5000); // 🔁 poll
    return () => clearInterval(timer);
  }, []);

  const loadNotifications = async () => {
    try {
      const res = await apiFetch(
        "/admin/notifications",
        { method: "GET" },
        adminToken
      );
      setNotifications(res || []);
    } catch (e) {}
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div style={{
      height: 60,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0 20px",
      background: "#111827",
      color: "white"
    }}>
      <strong style={{ cursor: "pointer" }} onClick={() => nav("/admin/orders")}>
        Admin Panel
      </strong>

      {/* 🔔 Notification Bell */}
      <div
        style={{ position: "relative", cursor: "pointer" }}
        onClick={() => nav("/admin/notifications")}
      >
        <span style={{ fontSize: 22 }}>🔔</span>

        {unreadCount > 0 && (
          <span
            style={{
              position: "absolute",
              top: -6,
              right: -8,
              background: "red",
              color: "white",
              borderRadius: "50%",
              padding: "2px 6px",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {unreadCount}
          </span>
        )}
      </div>
    </div>
  );
}
