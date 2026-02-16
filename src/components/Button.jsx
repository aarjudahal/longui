import { forwardRef } from "react";

const Button = forwardRef(
  (
    {
      label,
      value,
      icon: Icon,
      children,
      onClick,
      size = "xs", // xs | sm | md | lg
      variant = "default", // default | primary | secondary | outline | destructive
      fullWidth = true, // controls width
      className = "",
      ...props
    },
    ref
  ) => {
    // Tailwind size classes
    const sizeClasses = {
      xs: "min-w-[80px] py-2.5 px-3 text-sm",
      sm: "min-w-[100px] py-3 px-4 text-sm",
      md: "min-w-[140px] py-2 px-4 text-base",
      lg: "min-w-[200px] py-2.5 px-6 text-lg",
    };

    // Variant classes
    const variantClasses = {
      default: "bg-amber-500 text-white hover:bg-[#0a0a0a]",
      primary: "bg-gray-700 text-white hover:bg-gray-600",
      secondary: "bg-blue-700 text-white hover:bg-blue-600",
      outline: "bg-transparent border-2 border-green-800 text-gray-900 hover:bg-green-800 hover:text-white",
      destructive: "bg-red-500 text-white hover:bg-red-600",
    };

    return (
      <button
        ref={ref}
        onClick={onClick}
        value={value}
        {...props}
        className={`
          ${fullWidth ? "w-full" : "w-auto"} 
          flex items-center justify-center gap-2 rounded-md shrink
          cursor-pointer transition-transform duration-300 hover:scale-105
          ${sizeClasses[size] || sizeClasses.md}
          ${variantClasses[variant] || variantClasses.default}
          ${className}
        `}
      >
        <span className="flex items-center justify-center gap-2 leading-none">
           {Icon && <Icon size={18} />}
          {value || label}
        </span>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
