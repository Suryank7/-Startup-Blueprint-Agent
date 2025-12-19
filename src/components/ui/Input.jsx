import React from 'react';
import { twMerge } from 'tailwind-merge';

export const Input = ({ className, error, ...props }) => {
  return (
    <div className="w-full">
      <input
        className={twMerge(
          "w-full bg-dark-bg/50 border border-dark-border rounded-xl px-4 py-3 text-white placeholder-gray-500",
          "focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500",
          className
        )}
        {...props}
        autoComplete="off"
      />
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  );
};

export const TextArea = ({ className, error, ...props }) => {
  return (
    <div className="w-full">
      <textarea
        className={twMerge(
          "w-full bg-dark-bg/50 border border-dark-border rounded-xl px-4 py-3 text-white placeholder-gray-500",
          "focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all",
          "resize-none min-h-[120px]",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500",
          className
        )}
        {...props}
        autoComplete="off"
      />
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  );
};
