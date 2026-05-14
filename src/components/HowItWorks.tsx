import { ClipboardList, Users, PartyPopper } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Register",
    description:
      "Vendors sign up with their business details. Apartment societies register their upcoming events.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Users,
    title: "We Match",
    description:
      "We curate the best vendors for each event based on category, area, and society preferences.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: PartyPopper,
    title: "Event Happens",
    description:
      "Vendors set up at the apartment event. Residents enjoy. Everyone wins.",
    color: "bg-purple-100 text-purple-600",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-zinc-500 max-w-xl mx-auto">
            Three simple steps to connect events with vendors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${step.color} mb-6`}
              >
                <step.icon className="w-8 h-8" />
              </div>
              <div className="text-sm font-bold text-orange-500 mb-2">
                STEP {i + 1}
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3">
                {step.title}
              </h3>
              <p className="text-zinc-500 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
