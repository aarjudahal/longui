import React from "react";

const ColoredCard = ({ icon: Icon, title, value, bg }) => {
  return (
    <div
      className="w-68 h-58 rounded-md flex flex-col items-center justify-center text-center text-white transition-all duration-300 hover:shadow-xl"
      style={{ backgroundColor: bg }}
    >
      {/* Icon */}
      <Icon size={36} className="mb-4 opacity-90" />

      {/* Title */}
      <p className="text-sm font-medium mb-2">{title}</p>

      {/* Value */}
      <h3 className="text-2xl font-semibold">{value}</h3>
    </div>
  );
};

export default ColoredCard;
