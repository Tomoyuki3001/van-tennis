import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Profile from "../assets/home/profile.jpg";
import Facebook from "../assets/home/facebook.png";
import LinkedIn from "../assets/home/linkedin.png";

const Contact = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setStatus({ type: "error", message: "Please enter your name" });
      return false;
    }
    if (!formData.email.trim()) {
      setStatus({ type: "error", message: "Please enter your email" });
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus({ type: "error", message: "Please enter a valid email" });
      return false;
    }
    if (!formData.subject.trim()) {
      setStatus({ type: "error", message: "Please enter a subject" });
      return false;
    }
    if (!formData.message.trim()) {
      setStatus({ type: "error", message: "Please enter your message" });
      return false;
    }
    return true;
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      await emailjs.sendForm(
        process.env.REACT_APP_SERVICE_ID,
        process.env.REACT_APP_TEMPLATE_ID,
        form.current,
        { publicKey: process.env.REACT_APP_PUBLIC_KEY }
      );

      setStatus({ type: "success", message: "Message sent successfully!" });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", message: "Failed to send. Please try again." });
      console.error("Email error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-dark">
      <section className="relative bg-contactHeader bg-cover bg-center min-h-[50vh] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-r from-dark-50 via-dark/40 to-dark/30" />
        <div className="container-custom relative z-10 pt-20">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-display text-white uppercase tracking-tight">
              Contact<br />
              <span className="text-lime-400">Us</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="section bg-dark-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <span className="tag mb-6">Let's Connect</span>
                <h2 className="text-4xl md:text-5xl font-display text-white uppercase tracking-tight mb-8">
                  Get in<br />
                  <span className="text-lime-400">Touch</span>
                </h2>

                <div className="bg-dark rounded-3xl p-6 mb-8">
                  <div className="flex items-center gap-4">
                    <img
                      className="w-20 h-20 rounded-2xl object-cover"
                      src={Profile}
                      alt="Tomoyuki Fujii"
                    />
                    <div>
                      <h3 className="font-heading font-bold text-xl text-white">Tomoyuki Fujii</h3>
                      <p className="text-lime-400 text-sm font-medium">Software Developer</p>
                    </div>
                  </div>
                </div>

                <p className="text-white/60 leading-relaxed mb-6">
                  I worked at{" "}
                  <a href="https://dunlopsports.com/tennis/" target="_blank" rel="noreferrer" className="text-lime-400 hover:underline">
                    DUNLOP
                  </a>{" "}
                  and{" "}
                  <a href="https://www.babolat.ca" target="_blank" rel="noreferrer" className="text-lime-400 hover:underline">
                    Babolat
                  </a>. Feel free to reach out!
                </p>

                <div className="flex items-center gap-4 mb-8">
                  <a
                    href="https://www.linkedin.com/in/tomoyuki-fujii-376616251/"
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 bg-dark rounded-xl flex items-center justify-center hover:bg-lime-400 group transition-colors border border-white/10"
                  >
                    <img className="w-5 h-5 invert group-hover:invert-0" src={LinkedIn} alt="LinkedIn" />
                  </a>
                  <a
                    href="https://www.facebook.com/tomoyk113"
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 bg-dark rounded-xl flex items-center justify-center hover:bg-lime-400 group transition-colors border border-white/10"
                  >
                    <img className="w-5 h-5 invert group-hover:invert-0" src={Facebook} alt="Facebook" />
                  </a>
                  <a
                    href="mailto:mjr01300828@gmail.com"
                    className="w-12 h-12 bg-dark rounded-xl flex items-center justify-center hover:bg-lime-400 group transition-colors border border-white/10"
                  >
                    <svg className="w-5 h-5 text-white group-hover:text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </a>
                </div>
              </div>

              <div>
                <div className="bg-dark p-8">
                  <h3 className="text-2xl font-heading font-bold text-lime-400 mb-6">
                    Send a Message
                  </h3>

                  {status.message && (
                    <div
                      className={`mb-6 p-4 rounded-xl text-sm ${
                        status.type === "success"
                          ? "bg-lime-400/10 text-lime-400 border border-lime-400/20"
                          : "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {status.type === "success" ? (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        )}
                        {status.message}
                      </div>
                    </div>
                  )}

                  <form ref={form} onSubmit={sendEmail} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-lime-400/70 mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="input-modern"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-lime-400/70 mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="input-modern"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-lime-400/70 mb-2">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What's this about?"
                        className="input-modern"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-lime-400/70 mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your message..."
                        rows={6}
                        className="textarea-modern"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`btn-primary w-full justify-center ${
                        isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
