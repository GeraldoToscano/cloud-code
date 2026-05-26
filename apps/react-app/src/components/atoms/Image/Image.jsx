import React from 'react';

const Image = ({ className, ...props }) => {
  return (
    <img className={className} {...props} />
  );
};

export default Image;

