import React from 'react';

const AuthLayoutTemplate = ({ bannerComponent, formComponent, className }) => {
  return (
    <div className={`min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 bg-white shadow-xl rounded-lg overflow-hidden">
        <div className="md:col-span-1 flex items-center justify-center p-6">
          {formComponent}
        </div>
        <div className="md:col-span-1 bg-blue-600 flex items-center justify-center p-6">
          {bannerComponent}
        </div>
      </div>
    </div>
  );
};

export default AuthLayoutTemplate;
