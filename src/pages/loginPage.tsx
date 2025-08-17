import React, { useRef } from 'react';
import AuthForm from '../components/authForm';

const LoginPage = () => {
  const login = useRef<HTMLInputElement>(null as any);
  const password = useRef<HTMLInputElement>(null as any);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (login.current && password.current) {
      const loginValue = login.current.value;
      const passwordValue = password.current.value;   
      if (loginValue === '' || passwordValue === '') {
        setErrorMessage('Login and password cannot be empty');
      } else if (loginValue !== 'admin' || passwordValue !== 'admin') {
        setErrorMessage('Invalid login or password');
      } else {
        setErrorMessage(null);
        window.location.href = 'http://localhost:3000/home'; 
      }
    }
  };

  return (
    <div>
      <AuthForm
        login={login}
        password={password}
        handleSubmit={handleLogin}
        errorMessage={errorMessage}
        title="Sign in"
        buttonText="Log in"
        link={<a href="/register">Don't have an account? Register now!</a>}
      />
    </div>
  );
};

export default LoginPage;
