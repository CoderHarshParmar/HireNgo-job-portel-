import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { submitContactMessage } from "../services/apiService";
import {
  IconCheck,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSend,
} from "../components/Icons";
import "../style/ContactUs.css";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
    setSuccess("");
    setServerError("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);
    setSuccess("");
    setServerError("");

    if (Object.keys(validationErrors).length !== 0) {
      return;
    }

    try {
      setSubmitting(true);
      const data = await submitContactMessage(formData);
      setSuccess(
        data.message || "Thank you! Your message has been submitted successfully."
      );
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      if (apiErrors) {
        setErrors(apiErrors);
      }
      setServerError(
        err.response?.data?.message ||
          "Unable to send message right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="hn-page">
      <Navbar />

      <main>
        <section className="hn-hero">
          <div className="hn-hero-grid" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--teal" aria-hidden="true" />
          <div className="hn-hero-orb hn-hero-orb--coral" aria-hidden="true" />

          <div className="hn-hero-inner">
            <div className="hn-eyebrow">
              <span className="hn-eyebrow-dot" />
              <span>Get in Touch</span>
            </div>

            <h1>
              Let&apos;s <span className="hn-gradient-text">Connect</span>
            </h1>

            <p className="hn-hero-sub">
              Have a question, feedback, or want to partner with HireNgo? We
              would love to hear from you.
            </p>
          </div>
        </section>

        <section className="contact-container">
          <div className="contact-info">
            <h2>Reach Our Team</h2>
            <p className="contact-info-intro">
              We are here to help job seekers, students, and NGOs make the most
              of HireNgo.
            </p>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <IconMail size={22} />
              </div>
              <div>
                <h3>Email</h3>
                <p>support@hirengo.com</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <IconPhone size={22} />
              </div>
              <div>
                <h3>Phone</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <IconMapPin size={22} />
              </div>
              <div>
                <h3>Location</h3>
                <p>Rajkot, Gujarat, India</p>
              </div>
            </div>
          </div>

          <div className="contact-form-box">
            <h2>Send Us a Message</h2>

            {success && (
              <div className="contact-success" role="status">
                <IconCheck size={18} />
                <span>{success}</span>
              </div>
            )}

            {serverError && (
              <div
                className="contact-success"
                style={{
                  background: "var(--danger-soft)",
                  borderColor: "#fecaca",
                  color: "var(--danger)",
                }}
                role="alert"
              >
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    className={errors.name ? "is-error" : ""}
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && <small>{errors.name}</small>}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    className={errors.email ? "is-error" : ""}
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && <small>{errors.email}</small>}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  className={errors.subject ? "is-error" : ""}
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={handleChange}
                />
                {errors.subject && <small>{errors.subject}</small>}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  className={errors.message ? "is-error" : ""}
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                />
                {errors.message && <small>{errors.message}</small>}
              </div>

              <button
                type="submit"
                className="contact-submit hn-press"
                disabled={submitting}
              >
                <span>{submitting ? "Sending..." : "Send Message"}</span>
                <IconSend size={17} />
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ContactUs;
