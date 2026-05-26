import React from 'react';

const Button = ({ variant = 'primary', className, children, ...props }) => {
  const baseStyles = 'px-4 py-2 rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    social: 'bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-300 flex items-center justify-center space-x-2',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
