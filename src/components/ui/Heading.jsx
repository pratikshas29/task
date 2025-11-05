import React from "react";

function Heading({ pill, title, align = "left", className = "" }) {
  const alignClasses =
    align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-6 ${alignClasses} ${className}`}>
      {pill && (
        <span className="inline-block bg-accentOrange text-white text-lg sm:text-xl md:text-2xl rounded-full px-5 py-1.5 font-medium shadow-lg">
          {pill}
        </span>
      )}
      {title && (
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-4 font-extrabold text-darkBlue leading-tight">
          {title}
        </h2>
      )}
    </div>
  );
}

export default Heading;
