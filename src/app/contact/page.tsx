"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
        {submitted ? (
          <p className="text-lg">Thank you for your message!</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Your Name" required className="w-full p-3 border rounded" />
            <input type="email" placeholder="Your Email" required className="w-full p-3 border rounded" />
            <textarea placeholder="Your Message" required className="w-full p-3 border rounded" rows={4} />
            <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded">Send Message</button>
          </form>
        )}
      </div>
    </div>
  );
}