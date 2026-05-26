import React from 'react';
import Heading from '../../atoms/Heading/Heading';

const AuthCard = ({ title, children, className }) => {
  return (
    <div className={`w-full max-w-md space-y-8 p-8 ${className}`}>
      <div className="text-center">
        <Heading level={2} className="text-3xl font-extrabold text-gray-900">
          {title}
        </Heading>
      </div>
      {children}
    </div>
  );
};

export default AuthCard;
