import React, { useContext, useState } from 'react';
import style from './LoginPage.module.css';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../../hooks/UserContext'

const LoginPage = () => {

  const { setUser } = useContext(UserContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleEmailChange = (e) => setEmail(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:3000/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log(data);
        localStorage.setItem('token', data.token);
        setUser({ name: data.name, email: data.email });
        navigate('/');
      } else {

        setError(data.message || 'Error al iniciar sesión');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Ocurrió un error al conectar con el servidor');
    }
  };



  return (
    <div className={style.login}>
      <div className={style.login_content}>
        <div className={style.login_table}>
          <div>
            <h1 className={style.login_title}>Inicia Sesión</h1>
            <h2 className={style.login_subtitle}>
              Introduce tus datos para iniciar sesión
            </h2>
          </div>

          <form onSubmit={handleSubmit} className={style.login_inputs}>
            <input
              type="email"
              placeholder="Correo Electrónico"
              className={style.login_email}
              value={email}
              onChange={handleEmailChange}
              required
            />
            <input
              type="password"
              placeholder="Contraseña"
              className={style.login_password}
              value={password}
              onChange={handlePasswordChange}
              required
              minLength="6"
            />

            {error && <p className={style.error_message}>{error}</p>} {/* Mostrar error */}

            <div className={style.login_btn}>
              <button type="submit" className={style.login_button}>
                Inicia Sesión
              </button>
            </div>
          </form>

          <div className={style.login_footer}>
            <p>
              <span>¿Aún no tienes cuenta? </span>
              <Link to="/register">Regístrate</Link>
            </p>
          </div>
        </div>

        <div className={style.login_recover_password}>
          <Link to="/recover-password">¿Olvidaste tu contraseña?</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
