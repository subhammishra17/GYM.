import React from "react";

const trainings = [
  {
    id: 1,
    title: "Personal Training",
    desc: "One-on-one sessions with expert trainers focused on your goals.",
  },
  {
    id: 2,
    title: "Strength Training",
    desc: "Build muscle and strength with structured workout plans.",
  },
  {
    id: 3,
    title: "Cardio Training",
    desc: "Improve endurance and burn calories with high-energy workouts.",
  },
  {
    id: 4,
    title: "Functional Training",
    desc: "Enhance mobility, balance, and overall fitness performance.",
  },
];

function Training() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Training Programs
          </h2>
          <p className="text-gray-600 mt-3">
            Professional training designed for all fitness levels
          </p>
        </div>

        {/* Training Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {trainings.map((item) => (
            <div
              key={item.id}
              className="bg-gray-100 rounded-xl p-6 shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {item.desc}
              </p>
              <button className="text-red-500 font-medium hover:underline">
                Start Training →
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Training;
