import React, { RefObject, FormEventHandler, ReactNode } from 'react';
import './authForm.css';

interface AuthFormProps {
  login: RefObject<HTMLInputElement>;
  password: RefObject<HTMLInputElement>;
  errorMessage: string | null;
  handleSubmit: FormEventHandler<HTMLFormElement>;
  title: string;
  buttonText: string;
  link?: ReactNode;
}

const AuthForm: React.FC<AuthFormProps> = ({
  login,
  password,
  errorMessage,
  handleSubmit,
  title,
  buttonText,
  link,
}) => (
  <div className="auth-form">
    <form className="form" onSubmit={handleSubmit}>
      <h1>{title}</h1>
      <input type="e-mail" placeholder="Username" ref={login} />
      <input type="password" placeholder="Password" ref={password} />
      {errorMessage && <div className="error-message">{errorMessage}</div>}
      {link}
      <button type="submit">{buttonText}</button>
    </form>
  </div>
);

export default AuthForm;
