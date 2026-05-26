import React, { useState } from 'react';
import Input from '../../atoms/Input/Input';
import Button from '../../atoms/Button/Button';
import TextLink from '../../atoms/TextLink/TextLink';
import FormField from '../FormField/FormField'; // Importa FormField

const LoginForm = ({ onSubmit, onForgotPassword, className }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ email, password });
  };

  return (
    <form className={`mt-8 space-y-6 ${className}`} onSubmit={handleSubmit}>
      <div className="space-y-4">
        <FormField
          label="Email"
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <FormField
          label="Senha"
          type="password"
          placeholder="********"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm">
          <TextLink to="#" onClick={onForgotPassword} className="font-medium text-blue-600 hover:text-blue-500">
            Esqueceu a senha?
          </TextLink>
        </div>
      </div>

      <div>
        <Button type="submit" className="w-full">
          Entrar
        </Button>
      </div>
    </form>
  );
};

export default LoginForm;
