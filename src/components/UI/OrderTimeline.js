// const steps = ["Placed", "Shipped", "Delivered"];

// const OrderTimeline = ({ status }) => {
//   const activeIndex = steps.indexOf(status);

//   return (
//     <div style={{ display: "flex", gap: 20, marginTop: 10 }}>
//       {steps.map((step, i) => (
//         <div key={step} style={{ textAlign: "center" }}>
//           <div
//             style={{
//               width: 30,
//               height: 30,
//               borderRadius: "50%",
//               background: i <= activeIndex ? "#16a34a" : "#e5e7eb",
//               color: "white",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               fontWeight: 700,
//             }}
//           >
//             {i + 1}
//           </div>
//           <div style={{ marginTop: 6, fontSize: 12 }}>{step}</div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default OrderTimeline;

const steps = ["Placed", "Shipped", "Delivered"];

const OrderTimeline = ({ status }) => {
  const activeIndex = steps.indexOf(status);

  return (
    <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
      {steps.map((step, i) => (
        <div key={step} style={{ textAlign: "center" }}>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: "50%",
              background: i <= activeIndex ? "#16a34a" : "#e5e7eb",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 12,
            }}
          >
            {i + 1}
          </div>
          <div style={{ marginTop: 4, fontSize: 11 }}>{step}</div>
        </div>
      ))}
    </div>
  );
};

export default OrderTimeline;

