import React from 'react';
import Input from '../../atoms/Input/Input'; // Importa o átomo Input

const FormField = ({ label, error, className, ...props }) => {
  return (
    <div className={`space-y-1 ${className}`}>
      <label htmlFor={props.id || props.name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <Input {...props} />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default FormField;

