import React from "react";

const programs = [
  { title: "CARDIO STRENGTH", image: "https://images.pexels.com/photos/6456139/pexels-photo-6456139.jpeg", desc: "It is a long established fact that a reader will be distracted by the content." },
  { title: "WEIGHT LIFTING", image: "https://images.pexels.com/photos/7674497/pexels-photo-7674497.jpeg", desc: "It is a long established fact that a reader will be distracted by the content." },
  { title: "BODY BALANCE", image: "https://images.pexels.com/photos/13849063/pexels-photo-13849063.jpeg", desc: "It is a long established fact that a reader will be distracted by the content." },
  { title: "MUSCLE STRETCHING", image: "https://images.pexels.com/photos/7593031/pexels-photo-7593031.jpeg", desc: "It is a long established fact that a reader will be distracted by the content." },
  { title: "BASIC YOGA", image: "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg", desc: "It is a long established fact that a reader will be distracted by the content." },
  { title: "BEGINNER PILATES", image: "https://images.pexels.com/photos/4498169/pexels-photo-4498169.jpeg", desc: "It is a long established fact that a reader will be distracted by the content." },
];

const TrainingPrograms = () => {
  return (
    <section className="bg-[#121212] text-white py-10 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <h4 className="text-blue-500 text-xs font-semibold tracking-widest uppercase mb-1">
          Our Services
        </h4>
        <h2 className="text-2xl md:text-3xl font-black uppercase italic mb-8">
          Training Programs
        </h2>

        {/* Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map((item, index) => (
            <div
              key={index}
              className="bg-[#1e1e1e] rounded-md p-4 hover:scale-[1.03] transition-transform duration-300"
            >
              <div className="overflow-hidden rounded mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-32 object-cover"
                />
              </div>

              <h3 className="text-sm font-bold mb-2 tracking-wide">
                {item.title}
              </h3>

              <p className="text-xs text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingPrograms;
