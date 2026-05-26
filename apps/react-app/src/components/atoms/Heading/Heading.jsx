import React from 'react';

const Heading = ({ level, className, children, ...props }) => {
  const Tag = `h${level}`;
  return (
    <Tag className={className} {...props}>
      {children}
    </Tag>
  );
};

export default Heading;

