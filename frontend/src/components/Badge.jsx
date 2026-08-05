import React from "react";

const Badge = ({ children, className = "" }) => {
  return (
    <span
      className={`inline-flex items-center px-4 py-1.5 rounded-full border border-botanical-green/25 bg-botanical-green/5 text-botanical-green font-headline text-[11px] font-bold uppercase tracking-widest select-none ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
