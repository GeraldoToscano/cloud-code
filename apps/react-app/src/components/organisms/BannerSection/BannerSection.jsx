import React from 'react';
import Image from '../../atoms/Image/Image';

const BannerSection = ({ src, alt, className }) => {
  return (
    <div className={`flex items-center justify-center h-full w-full ${className}`}>
      <Image src={src} alt={alt} className="max-w-full h-auto object-contain" />
    </div>
  );
};

export default BannerSection;

