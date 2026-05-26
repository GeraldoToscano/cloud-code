import React from 'react';
import AuthLayoutTemplate from '../../components/templates/AuthLayoutTemplate/AuthLayoutTemplate';
import AuthCard from '../../components/organisms/AuthCard/AuthCard';
import LoginForm from '../../components/molecules/LoginForm/LoginForm';
import SocialLoginButtons from '../../components/molecules/SocialLoginButtons/SocialLoginButtons';
import BannerSection from '../../components/organisms/BannerSection/BannerSection';
// import Image from '../../components/atoms/Image/Image'; // Importar o átomo Image (não é necessário aqui, já que BannerSection o utiliza)

const LoginPage = () => {
  const handleLoginSubmit = (data) => {
    console.log('Login data:', data);
    // Lógica de autenticação aqui
  };

  const handleForgotPassword = () => {
    console.log('Esqueceu a senha clicado');
    // Lógica para navegação de recuperação de senha
  };

  const handleGoogleLogin = () => {
    console.log('Login com Google');
    // Lógica para login com Google
  };

  const handleGithubLogin = () => {
    console.log('Login com GitHub');
    // Lógica para login com GitHub
  };

  const loginForm = (
    <>
      <LoginForm onSubmit={handleLoginSubmit} onForgotPassword={handleForgotPassword} />
      <div className="mt-6">
        <SocialLoginButtons onGoogleLogin={handleGoogleLogin} onGithubLogin={handleGithubLogin} />
      </div>
    </>
  );

  const banner = (
    <BannerSection src="/banner.png" alt="Banner Principal de Login" />
  );

  return (
    <AuthLayoutTemplate
      bannerComponent={banner}
      formComponent={<AuthCard title="Bem-vindo!" children={loginForm} />}
    />
  );
};

export default LoginPage;
