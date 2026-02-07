import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Subham mishra",
    role: "Gym Member",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Amazing gym with top-class trainers. My strength and confidence have improved a lot in just 3 months!",
  },
  {
    name: "Ananya Singh",
    role: "Fitness Enthusiast",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "The workout plans and nutrition guidance are excellent. The environment keeps me motivated every day.",
  },
  {
    name: "Amit Verma",
    role: "Professional Athlete",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    review:
      "Best gym I’ve trained at. Equipment quality, discipline, and trainers are absolutely top-notch.",
  },
  {
    name: "Priya Patel",
    role: "Yoga & Strength Trainee",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Friendly trainers and great atmosphere. I love how they focus on both fitness and mental strength.",
  },
];

const TestimonialCard = ({ name, role, image, review }) => {
  return (
    <div className="bg-slate-900 p-6 sm:p-8 rounded-2xl transition duration-300 sm:hover:scale-[1.03]">
      
      {/* Stars */}
      <div className="flex gap-1 text-blue-500 mb-4">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} size={14} />
        ))}
      </div>

      {/* Review */}
      <p className="text-gray-400 mb-6 text-sm sm:text-base leading-relaxed">
        “{review}”
      </p>

      {/* User */}
      <div className="flex items-center gap-4">
        <img
          src={image}
          alt={name}
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover"
        />
        <div>
          <h4 className="font-semibold text-sm sm:text-base">{name}</h4>
          <p className="text-gray-500 text-xs sm:text-sm">{role}</p>
        </div>
      </div>
    </div>
  );
};

const Testimonial = () => {
  return (
    <section className="bg-slate-950 text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-blue-500 uppercase tracking-widest text-xs sm:text-sm mb-3">
            Testimonials
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold">
            What Our Members Say
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <TestimonialCard key={index} {...item} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonial;
