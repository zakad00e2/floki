import React from "react";

export default function FlockInfo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F6F8F3] to-[#E3EAD8] flex flex-col items-center py-16 px-4 text-[#2E3B2E] font-inter">
      {/* Title Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl sm:text-7xl font-extrabold text-[#3A5A40] tracking-widest">
          INFO
        </h1>
        <p className="text-xl sm:text-2xl italic text-[#588157] mt-2">flock</p>
      </div>

      {/* Info Cards Section */}
      <div className="flex flex-wrap justify-center gap-6 mb-16 max-w-5xl">
        {[
          { title: "Our Story", text: "Learn about how it all started." },
          { title: "Mission", text: "Discover our vision and purpose." },
          { title: "Team", text: "Meet the amazing people behind us." },
          { title: "Goals", text: "Our future ambitions and targets." },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-transform duration-300 hover:-translate-y-2 text-center p-8 w-56"
          >
            <h2 className="text-lg sm:text-xl font-semibold text-[#588157] mb-2">
              {item.title}
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>

      {/* Help Section */}
      <div className="bg-white rounded-3xl shadow-xl p-10 sm:p-12 w-full max-w-5xl text-center">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3A5A40] mb-10">
          How We Offer Help
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {[
            {
              title: "Guidance",
              color: "bg-[#E9F5DB]",
              text: "Expert advice and direction.",
              textColor: "text-[#2E3B2E]",
            },
            {
              title: "Support",
              color: "bg-[#CFE1B9]",
              text: "We’re here for you every step.",
              textColor: "text-[#2E3B2E]",
            },
            {
              title: "Community",
              color: "bg-[#B5C99A]",
              text: "Connect with others like you.",
              textColor: "text-[#2E3B2E]",
            },
            {
              title: "Resources",
              color: "bg-[#97A97C]",
              text: "Access helpful materials anytime.",
              textColor: "text-[#F6F8F3]",
            },
            {
              title: "Tools",
              color: "bg-[#6B705C]",
              text: "Find tools for your journey.",
              textColor: "text-[#F6F8F3]",
            },
          ].map((card, index) => (
            <div
              key={index}
              className={`${card.color} ${card.textColor} rounded-2xl shadow-md hover:shadow-xl transition-transform duration-300 hover:-translate-y-2 p-6 w-44`}
            >
              <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
              <p className="text-sm leading-relaxed">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
