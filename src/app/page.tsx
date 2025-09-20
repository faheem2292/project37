import React from "react";

const TravelPage = () => {
  return (
    <main className="min-h-screen bg-blue-50 text-gray-900">
      {/* Navbar */}
      <nav className="flex justify-center items-center px-8 py-4 shadow">
        <h1 className="text-2xl font-bold text-blue-700">TravelMate</h1>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 py-16">
        <h2 className="text-5xl font-extrabold mb-4">Discover The World</h2>
        <p className="text-gray-600 max-w-xl mb-6">
          Plan your dream vacations with us. From breathtaking mountains to
          sunny beaches — your adventure starts here!
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Start Exploring
        </button>
      </section>

      {/* Full-Width Image */}
      <div className="w-full">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Travel Destination"
          className="w-full h-96 object-cover"
        />
      </div>
    </main>
  );
};

export default TravelPage;
