import React from 'react';

const Button = ({ children, onClick, disabled, variant = 'primary', className = '' }) => {
  const baseClasses = "px-6 py-3 rounded-lg font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-green-600 text-white hover:bg-green-700 shadow-lg hover:shadow-xl",
    secondary: "bg-purple-600 text-white hover:bg-purple-700 shadow-lg hover:shadow-xl",
    outline: "border-2 border-green-600 text-green-600 hover:bg-green-50"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;