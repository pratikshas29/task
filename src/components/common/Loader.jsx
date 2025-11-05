import React from "react";
import { motion } from "framer-motion";

const Loader = () => {
  const dotVariants = {
    start: { y: "0%" },
    end: { y: "-50%" },
  };

  const dotTransition = {
    duration: 0.5,
    repeat: Infinity,
    repeatType: "reverse",
    ease: "easeInOut",
  };

  return (
    <div className="flex items-center justify-center h-screen ">
      <div className="flex gap-3">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-4 h-4 rounded-full bg-[#291B20]"
            variants={dotVariants}
            initial="start"
            animate="end"
            transition={{ ...dotTransition, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
};

export default Loader;