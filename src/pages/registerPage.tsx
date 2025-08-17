import React, { useRef, useState } from 'react'
import AuthForm from '../components/authForm'

const RegisterPage = () => {
  const login = useRef<HTMLInputElement>(null as any)
  const password = useRef<HTMLInputElement>(null as any)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleRegister = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (login.current && password.current) {
      const loginValue = login.current.value
      const passwordValue = password.current.value
      if (loginValue === '' || passwordValue === '') {
        setErrorMessage('Username and password cannot be empty')
      } else {
        setErrorMessage(null)
        window.location.href = '/login'
      }
    }
  }

  return (
    <div>
      <AuthForm
        login={login}
        password={password}
        handleSubmit={handleRegister}
        errorMessage={errorMessage}
        title="Register"
        buttonText="Sign up"
        link={<a href="/login">Already have an account? Log in!</a>}
      />
    </div>
  )
}

export default RegisterPage
