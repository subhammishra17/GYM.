import { FaDumbbell, FaAppleAlt, FaChartLine } from "react-icons/fa";
import { GiBoxingGlove } from "react-icons/gi";

const features = [
  {
    icon: <FaChartLine />,
    title: "Progression",
    text: "Track your fitness growth easily",
  },
  {
    icon: <FaDumbbell />,
    title: "Workout",
    text: "Professional training programs",
  },
  {
    icon: <FaAppleAlt />,
    title: "Nutrition",
    text: "Custom meal plans for results",
  },
  {
    icon: <GiBoxingGlove />,
    title: "Self Defence",
    text: "Build confidence & strength",
  },
];

const Feature = ({ icon, title, text }) => {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-12 h-12 shrink-0 rounded-lg bg-slate-900 flex items-center justify-center text-blue-500 text-xl">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold mb-1">{title}</h4>
        <p className="text-gray-400 text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  );
};

const Choices = () => {
  return (
    <section className="bg-slate-950 text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT IMAGE */}
        <div className="relative flex justify-center items-center">
          <div className="absolute w-60 h-60 sm:w-75 sm:h-75 md:w-95 md:h-95 rounded-full border-10 md:border-14 border-blue-500 rotate-[-30deg]" />

          <img
            src="https://i.pinimg.com/736x/a3/9a/30/a39a302c96282fc4d95203a5ef95bddd.jpg"
            alt="Gym"
            className="relative w-50 h-50 sm:w-65 sm:h-65 md:w-[82.5] md:h-[82.5] object-cover rounded-full z-10"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="text-center md:text-left">
          <p className="text-blue-500 uppercase tracking-widest text-xs sm:text-sm mb-3">
            Our Best Features
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold mb-8">
            Why Choose Us?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {features.map((item, index) => (
              <Feature key={index} {...item} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Choices;
