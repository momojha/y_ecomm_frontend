// import React, { useEffect, useState } from "react";
// import { apiFetch } from "../../utils/api";

// export default function AdminNotifications() {
//   const [list, setList] = useState([]);
//   const adminToken = localStorage.getItem("adminToken");

//   useEffect(() => {
//     load();
//     const timer = setInterval(load, 5000); // poll every 5 sec
//     return () => clearInterval(timer);
//   }, []);

//   const load = async () => {
//     try {
//       const res = await apiFetch(
//         "/admin/notifications",
//         { method: "GET" },
//         adminToken
//       );
//       setList(res || []);
//     } catch {}
//   };

//   const markRead = async (id) => {
//     await apiFetch(
//       `/admin/notifications/${id}/read`,
//       { method: "PUT" },
//       adminToken
//     );
//     load();
//   };

//   return (
//     <div style={{ padding: 14 }}>
//       <h3>Notifications</h3>

//       {list.map((n) => (
//         <div
//           key={n._id}
//           style={{
//             padding: 10,
//             marginBottom: 8,
//             borderRadius: 8,
//             background: n.isRead ? "#f3f4f6" : "#fff7ed",
//             border: "1px solid #e5e7eb",
//             cursor: "pointer",
//           }}
//           onClick={() => markRead(n._id)}
//         >
//           <strong>{n.type}</strong>
//           <div style={{ fontSize: 13 }}>{n.message}</div>
//         </div>
//       ))}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { apiFetch } from "../../utils/api";

export default function AdminNotifications() {
  const [list, setList] = useState([]);
  const adminToken = localStorage.getItem("adminToken");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await apiFetch(
      "/admin/notifications",
      { method: "GET" },
      adminToken
    );
    setList(res || []);
  };

  const markRead = async (id) => {
    await apiFetch(
      `/admin/notifications/${id}/read`,
      { method: "PUT" },
      adminToken
    );
    load();
  };

  return (
    <div style={{ maxWidth: 700, margin: "30px auto" }}>
      <h2>Notifications</h2>

      {list.map((n) => (
        <div
          key={n._id}
          onClick={() => markRead(n._id)}
          style={{
            padding: 12,
            marginBottom: 10,
            borderRadius: 8,
            cursor: "pointer",
            background: n.isRead ? "#f3f4f6" : "#fff7ed",
            border: "1px solid #e5e7eb",
          }}
        >
          <strong>{n.type}</strong>
          <div style={{ fontSize: 13 }}>{n.message}</div>
        </div>
      ))}
    </div>
  );
}
