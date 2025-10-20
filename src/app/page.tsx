"use client";
import React, { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-green-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-green-600 text-white p-4 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">DAR-E-ARQAM</h1>
          <div className="space-x-6 hidden md:flex">
            <a href="#home" className="hover:text-green-200">Home</a>
            <a href="#about" className="hover:text-green-200">About</a>
            <a href="#contact" className="hover:text-green-200">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="text-center py-20 bg-white shadow-sm">
        <h2 className="text-4xl font-bold text-green-700 mb-4">
          Welcome to DAR-E-ARQAM School
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Inspiring young minds with knowledge, creativity, and confidence.
          A place where education meets excellence and values.
        </p>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-5xl mx-auto py-16 px-6 text-center">
        <h3 className="text-3xl font-bold text-green-700 mb-6">About Our School</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          At DAR-E-ARQAM, we believe in nurturing young minds with knowledge, creativity, and confidence.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Our mission is to inspire every student to reach their full potential through quality education.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          With dedicated teachers and modern learning methods, we create a friendly and inclusive environment.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          Together, we shape a brighter future — one student, one dream at a time.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-green-100 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-green-700 mb-8">Contact Us</h3>
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-lg p-6 max-w-lg mx-auto space-y-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-green-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-green-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              className="w-full border border-green-300 p-2 rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center py-4 mt-10">
        <p>© {new Date().getFullYear()} DAR-E-ARQAM School. All rights reserved.</p>
      </footer>
    </div>
  );
}
