import React from 'react';

const Input = ({ value, onChange, placeholder, disabled, onKeyPress, type = 'text' }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      onKeyPress={onKeyPress}
      placeholder={placeholder}
      disabled={disabled}
      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all text-lg disabled:bg-gray-100 disabled:cursor-not-allowed"
    />
  );
};

export default Input;