import React from 'react';

const JOURNEY = () => {
  const stats = [
    { label: 'Years of Excellence', value: '12+' },
    { label: 'Members', value: '27K+' },
    { label: 'Weekly Classes', value: '60+' },
    { label: 'Expert Trainers', value: '117+' },
  ];

  const demoVideoUrl = "https://www.pexels.com/download/video/5319760/"; // Replace with your URL

  return (
    <section className="bg-[#0f1113] text-white py-16 px-6 md:px-12 lg:px-24 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <p className="text-blue-600 font-semibold uppercase tracking-wider text-sm mb-2">
            About Us
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            YOUR <span className="text-blue-600">FITNESS</span> JOURNEY STARTS HERE
          </h2>
          <p className="text-gray-400 max-w-3xl leading-relaxed">
            At FFL Gym, we are dedicated to helping you unlock your full fitness potential. 
            With top-tier equipment, expert trainers, and a welcoming community, we provide 
            the perfect environment to push your limits and achieve your goals.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 border-t border-gray-800 pt-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col">
              <span className="text-3xl md:text-4xl font-bold">{stat.value}</span>
              <span className="text-gray-500 text-sm mt-1">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Video / Image Container */}
        <div className="relative group overflow-hidden rounded-3xl aspect-video w-full shadow-2xl">
          <video 
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80" // High quality gym fallback
            controls
          >
            <source src={demoVideoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          
          {/* Custom Play Overlay (Optional) */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors pointer-events-none">
             <div className="w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
                <div className="w-0 h-0 `border-t-[10px]` border-t-transparent `border-l-[18px]` border-l-white `border-b-[10px]` border-b-transparent ml-1"></div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JOURNEY;