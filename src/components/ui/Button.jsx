import React from "react";
import { HiArrowRight } from "react-icons/hi";
import { LuPlus } from "react-icons/lu";

const Button = ({
  label,
  variant,
  size,
  type,
  disabled,
  fullWidth,
  icon,
  iconPosition,
  onClick,
  className,
  color,
  ...props
}) => {
  // Base reusable styles
  const baseStyles = `
    inline-flex items-center justify-center gap-2 font-medium rounded-lg
    transition-all duration-200 focus:outline-none whitespace-nowrap
    disabled:opacity-60 disabled:cursor-not-allowed
  `;

  // Sizes
  const sizeStyles = {
    sm: "text-sm px-3 py-1.5",
    md: "text-base px-5 py-2.5",
    lg: "text-[16px] px-7 py-3",
    xl: "text-[18px] px-8 py-3.5",
  }[size];

  // Variants — using color prop dynamically
  const variantStyles = {
    solid: `bg-${color} text-white hover:bg-${color}/90`,
    outline: `border border-${color} text-${color} hover:bg-${color} hover:text-white`,
  }[variant];

  const widthStyle = fullWidth ? "w-full" : "";

  const renderIcon = () => {
    if (!icon) return null;
    return icon === "plus" ? (
      <LuPlus className="text-lg" />
    ) : (
      <HiArrowRight className="text-lg" />
    );
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${widthStyle} ${className}`}
      {...props}
    >
      {iconPosition === "left" && renderIcon()}
      {label && <span>{label}</span>}
      {iconPosition === "right" && renderIcon()}
    </button>
  );
};

export default Button;


{/* <Button
  label="Learn More"
  variant="outline"
  size="xl"
  color="accentOrange"
  icon="arrow"
  iconPosition="right"
/> */}
