import React from 'react';
import Button from '../../atoms/Button/Button';
import Image from '../../atoms/Image/Image'; // Supondo que você criou um átomo Image

const SocialLoginButtons = ({ onGoogleLogin, onGithubLogin, className }) => {
  return (
    <div className={`space-y-3 ${className}`}>
      <Button variant="social" onClick={onGoogleLogin}>
        <Image src="/gmail.png" alt="Google Logo" className="h-5 w-5" />
        <span>Entrar com Google</span>
      </Button>
      <Button variant="social" onClick={onGithubLogin}>
        <Image src="/git.png" alt="GitHub Logo" className="h-5 w-5" />
        <span>Entrar com GitHub</span>
      </Button>
    </div>
  );
};

export default SocialLoginButtons;
