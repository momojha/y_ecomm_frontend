import React from "react";

export default function ReturnPolicy() {
  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 16px" }}>
      <h1 style={{ marginBottom: 10 }}>Return & Refund Policy</h1>

      <p style={{ color: "#6b7280" }}>
        Last updated: {new Date().toLocaleDateString()}
      </p>

      <section style={{ marginTop: 20 }}>
        <h3>1. Returns</h3>
        <p>
          We accept returns within <strong>7 days</strong> of delivery. The item
          must be unused, unwashed, and in original packaging with tags intact.
        </p>
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>2. Non-returnable Items</h3>
        <ul>
          <li>Innerwear & personal care items</li>
          <li>Items on clearance sale</li>
          <li>Used or damaged products</li>
        </ul>
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>3. Return Process</h3>
        <p>
          To initiate a return, go to <strong>My Orders</strong>, select the
          order, and click on <strong>Cancel / Return</strong>. Our team will
          review your request.
        </p>
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>4. Refunds</h3>
        <p>
          Once approved, refunds will be processed within <strong>5–7
          business days</strong>.
        </p>
        <ul>
          <li>COD orders – refund via bank transfer</li>
          <li>UPI/Card – refund to original payment method</li>
        </ul>
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>5. Shipping Charges</h3>
        <p>
          Shipping charges are non-refundable unless the product is damaged or
          incorrect.
        </p>
      </section>

      <section style={{ marginTop: 20 }}>
        <h3>6. Contact Us</h3>
        <p>
          If you have any questions, contact us at:
          <br />
          📧 <strong>support@geetashop.com</strong>
          <br />
          📞 <strong>+91-XXXXXXXXXX</strong>
        </p>
      </section>
    </div>
  );
}
