import Image from "next/image";
import React from "react";

const Home: React.FC = () => (
  <main className="max-w-6xl mx-auto px-6 py-20">
    {/* Hero Section */}
    <div className="text-center mb-16">
      <h1 className="text-5xl font-bold text-gray-800 mb-6">
        Welcome to <span className="text-blue-600">BrightPath</span>
      </h1>
      <p className="text-lg text-gray-600">
        Your journey to smarter learning and professional growth starts here.
      </p>
    </div>

    {/* Image Section */}
    <div className="rounded-xl overflow-hidden shadow-lg">
      <Image
        src="/bright-hero.jpg"
        alt="Learning workspace"
        width={1200}
        height={500}
        className="object-cover"
        priority
      />
    </div>
  </main>
);

export default Home;
