import React from "react";
import { Check } from "lucide-react";

const plans = [
  {
    id: 1,
    name: "Basic",
    price: "₹999",
    duration: "/month",
    features: [
      "Gym Access",
      "Basic Equipment",
      "Locker Facility",
      "Free Water",
    ],
  },
  {
    id: 2,
    name: "Standard",
    price: "₹1999",
    duration: "/month",
    popular: true,
    features: [
      "Gym + Cardio",
      "Personal Trainer (2 Days)",
      "Diet Guidance",
      "Locker Facility",
    ],
  },
  {
    id: 3,
    name: "Premium",
    price: "₹2999",
    duration: "/month",
    features: [
      "All Access",
      "Daily Personal Training",
      "Custom Diet Plan",
      "Steam & Shower",
    ],
  },
];

function Pricing() {
  return (
    <section className="bg-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Pricing Plans
          </h2>
          <p className="text-gray-600 mt-3">
            Choose a plan that fits your fitness goals
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition ${
                plan.popular ? "border-2 border-blue-500 scale-105" : ""
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <span className="absolute top-4 right-4 bg-blue-500 text-white text-xs px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {plan.name}
              </h3>

              <div className="flex items-end gap-1 mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  {plan.price}
                </span>
                <span className="text-gray-500">{plan.duration}</span>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check size={18} className="text-blue-500" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 transition">
                Join Now
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Pricing;
