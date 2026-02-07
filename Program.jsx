import React from "react";
import { Dumbbell, HeartPulse, Flame, User } from "lucide-react";

const programs = [
  {
    id: 1,
    title: "Strength Training",
    desc: "Build muscle, increase power, and improve overall strength.",
    icon: <Dumbbell size={28} />,
  },
  {
    id: 2,
    title: "Cardio Fitness",
    desc: "Boost endurance, burn calories, and improve heart health.",
    icon: <HeartPulse size={28} />,
  },
  {
    id: 3,
    title: "Weight Loss",
    desc: "Fat-burning workouts designed for effective weight reduction.",
    icon: <Flame size={28} />,
  },
  {
    id: 4,
    title: "Personal Training",
    desc: "Customized one-on-one training based on your fitness goals.",
    icon: <User size={28} />,
  },
];

function Program() {
  return (
    <section className="`bg-gradient-to-b` from-gray-900 to-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Our Programs
          </h2>
          <p className="text-gray-400 mt-3">
            Designed for beginners to professional athletes
          </p>
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {programs.map((program) => (
            <div
              key={program.id}
              className="group bg-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-blue-500 transition"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-red-500/10 text-blue-500 mb-5 group-hover:scale-110 transition">
                {program.icon}
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {program.title}
              </h3>

              <p className="text-gray-400 text-sm mb-6">
                {program.desc}
              </p>

              <button className="text-blue-500 font-medium group-hover:underline">
                Explore Program →
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Program;
