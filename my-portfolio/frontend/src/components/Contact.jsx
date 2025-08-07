import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#0B0C10] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg bg-[#1F2833] rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-[#66FCF1] mb-6 text-center">Get in Touch</h2>

        <form
          action="https://formspree.io/f/mvgqvaoj" // <-- Replace with your actual ID
          method="POST"
        >
          <label className="block text-[#C5C6C7] text-sm font-semibold mb-2">
            Name
          </label>
          <input
            className="w-full px-4 py-2 mb-4 rounded bg-transparent border border-[#C5C6C7] text-white placeholder-[#C5C6C7] focus:outline-none focus:ring-2 focus:ring-[#66FCF1]"
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label className="block text-[#C5C6C7] text-sm font-semibold mb-2">
            Email
          </label>
          <input
            className="w-full px-4 py-2 mb-4 rounded bg-transparent border border-[#C5C6C7] text-white placeholder-[#C5C6C7] focus:outline-none focus:ring-2 focus:ring-[#66FCF1]"
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label className="block text-[#C5C6C7] text-sm font-semibold mb-2">
            Message
          </label>
          <textarea
            className="w-full px-4 py-2 mb-6 rounded bg-transparent border border-[#C5C6C7] text-white placeholder-[#C5C6C7] focus:outline-none focus:ring-2 focus:ring-[#66FCF1]"
            name="message"
            rows="5"
            placeholder="Your message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="w-full py-2 px-4 bg-[#66FCF1] hover:bg-[#45A29E] text-[#0B0C10] font-bold rounded transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

