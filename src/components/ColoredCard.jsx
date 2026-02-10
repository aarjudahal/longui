import { Truck, Ship, Plane } from "lucide-react";

const ColoredCards = () => {
  const cards = [
    {
      icon: Truck,
      title: "Goods from the sea",
      value: "1000+",
      bg: "#d46a1f",
    },
    {
      icon: Ship,
      title: "Goods from the sea",
      value: "1000+",
      bg: "#2b6cb0",
    },
    {
      icon: Plane,
      title: "Goods from the sea",
      value: "1000+",
      bg: "#2f855a",
    },
    
  ];

  return (
    <div className="flex justify-center px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full max-w-4xl">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="w-68 h-58 rounded-md flex flex-col items-center justify-center text-center text-white transition-all duration-300 hover:shadow-xl"
              style={{ backgroundColor: card.bg }}
            >
              {/* Icon */}
              <Icon size={36} className="mb-4 opacity-90" />

              {/* Title */}
              <p className="text-sm font-medium mb-2">{card.title}</p>

              {/* Value */}
              <h3 className="text-2xl font-semibold">{card.value}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ColoredCards;
