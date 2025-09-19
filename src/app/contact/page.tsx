import React from "react";

const Contact: React.FC = () => (
  <main className="max-w-4xl mx-auto px-6 py-20">
    <h1 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h1>
    <p className="text-lg text-gray-600 mb-10">
      Have questions? We'd love to hear from you. Reach out anytime!
    </p>

    <form className="space-y-6">
      <div>
        <label className="block mb-2 text-sm font-medium">Name</label>
        <input
          type="text"
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block mb-2 text-sm font-medium">Email</label>
        <input
          type="email"
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div>
        <label className="block mb-2 text-sm font-medium">Message</label>
        <textarea
          rows={4}
          className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Send Message
      </button>
    </form>
  </main>
);

export default Contact;
