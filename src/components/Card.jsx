import { Link } from "react-router-dom";
import { Star } from "lucide-react";

const Card = ({
  title = "Untitled Product",
  price,
  images,
  slug = "#",
  rating,
  description,
  actionText,
  actionLink,
  type = "product", // 'product' or 'feature'
  className = "",
}) => {
  // Placeholder image if none provided
  const imageUrl = images || "https://placehold.co/400x400?text=No+Image";

  // Feature Card
  if (type === "feature") {
    return (
      <div
        className={`w-full p-6 bg-white flex flex-col justify-center items-center text-center hover:shadow-xl transition-all duration-300 shadow-sm ${className}`}
      >
        <div className="w-full h-40 md:h-48 mb-4 bg-gray-100 overflow-hidden rounded-md">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        <h6 className="font-bold text-sm uppercase tracking-wider text-black mb-2">
          {title}
        </h6>

        {description && (
          <p className="text-xs md:text-sm text-gray-500 leading-relaxed mb-3">
            {description}
          </p>
        )}

        {actionText && actionLink && (
          <Link
            to={actionLink}
            className="text-[#c74826] font-semibold text-xs uppercase tracking-wider hover:text-black transition-colors underline"
          >
            {actionText}
          </Link>
        )}
      </div>
    );
  }

  // Product Card
  return (
    <div className="relative w-full">
      <img src={images} alt={title} className="w-full h-auto object-cover" />

      <div className="absolute bottom-0  w-full">
        <img src={orange} className="w-full" />

        <span className="absolute inset-0 flex items-center justify-center text-white font-semibold">
          {title}
        </span>
      </div>
    </div>
  );
};

export default Card;
