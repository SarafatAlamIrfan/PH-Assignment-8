import { PiUserPlusDuotone, PiMagnifyingGlassDuotone, PiHandArrowDownDuotone } from "react-icons/pi";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Create an account",
      text: "Sign up with your email or Google account in less than a minute.",
      icon: <PiUserPlusDuotone />,
    },
    {
      number: "02",
      title: "Find a book",
      text: "Search by title or filter by category to find what you want to read.",
      icon: <PiMagnifyingGlassDuotone />,
    },
    {
      number: "03",
      title: "Borrow and enjoy",
      text: "Click Borrow This Book and the book is yours to read for 14 days.",
      icon: <PiHandArrowDownDuotone />,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-20">
      <div className="text-center mb-10">
        <p className="text-mango-dark font-medium">Simple and fast</p>
        <h2 className="font-heading text-4xl font-bold text-ink">How Borrowing Works</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((step) => (
          <div key={step.number} className="relative bg-ink text-white rounded-2xl p-8 flex flex-col gap-3 overflow-hidden">
            <span className="absolute -top-2 right-4 font-heading text-7xl font-bold text-white/10">{step.number}</span>
            <span className="text-4xl text-mango">{step.icon}</span>
            <h3 className="font-heading text-2xl font-bold">{step.title}</h3>
            <p className="text-white/70">{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
