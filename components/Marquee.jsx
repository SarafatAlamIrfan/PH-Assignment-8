const Marquee = () => {
  const text =
    "New Arrivals: The Kite Runner | Designing Data-Intensive Applications | Cosmos  ✦  Special Discount on Memberships: 30% off this month  ✦  Borrow up to 3 books at a time  ✦  ";

  return (
    <div className="bg-ink text-mango py-3 overflow-hidden">
      <div className="marquee-track whitespace-nowrap font-medium">
        <span>{text}</span>
        <span>{text}</span>
      </div>
    </div>
  );
};

export default Marquee;
