import { useState } from "react";
import { Link } from "react-router-dom";
import "./contact.css";

const API_URL = import.meta.env.VITE_API_URL;

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setStatus({ type: "success", text: data.message });
      setForm({ name: "", phone: "", message: "" });
    } catch (err) {
      setStatus({ type: "error", text: err.message || "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact">
      <form className="contactForm" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          maxLength={100}
          required
        />
        <input
          name="phone"
          type="tel"
          placeholder="Phone number"
          value={form.phone}
          onChange={handleChange}
          maxLength={20}
          required
        />
        <textarea
          name="message"
          placeholder="Write your message..."
          value={form.message}
          onChange={handleChange}
          maxLength={1000}
          rows={5}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>
        {status.text && <p className={status.type}>{status.text}</p>}

        <span
          style={{ alignSelf: "center", color: "rgba(155, 154, 154, 0.318)" }}
        >
          ______________________________________
        </span>

        <span>
          or Email us:{" "}
          <a
            href="https://mail.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="email-link"
          >
            Lifecompanylifecompany@gmail.com
          </a>
        </span>
      </form>
    </div>
  );
}

export default Contact;
