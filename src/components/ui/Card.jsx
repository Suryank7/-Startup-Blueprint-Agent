import React from 'react';
import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

export const Card = ({ children, className, hover = false, ...props }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: "0 20px 40px -10px rgba(14, 165, 233, 0.2)" } : {}}
      className={twMerge(
        "glass-panel rounded-2xl p-6 transition-all duration-300",
        hover && "border-brand-500/30",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
