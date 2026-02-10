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
    <Link
      to={`/product/${slug}`}
      className={`group block w-full max-w-xs mx-auto bg-white overflow-hidden hover:shadow-xl transition-all duration-300 ${className}`}
    >
      <div className="relative w-full aspect-square bg-gray-100 overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="text-center px-4 py-5 flex flex-col gap-2">
        <div className="flex justify-center gap-1 mb-1">
          <Star count={rating} />
        </div>

        <h6 className="font-semibold text-base text-gray-900 group-hover:text-[#c74826] transition-colors line-clamp-2">
          {title}
        </h6>

        {price !== undefined && (
          <p className="text-[#c74826] font-medium text-lg">
            ${typeof price === "number" ? price.toFixed(2) : price}
          </p>
        )}
      </div>
    </Link>
  );
};

export default Card;
