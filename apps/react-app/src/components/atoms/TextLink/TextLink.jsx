import React from 'react';

const TextLink = ({ to, className, children, ...props }) => {
  return (
    <a href={to} className={`underline ${className}`} {...props}>
      {children}
    </a>
  );
};

export default TextLink;

