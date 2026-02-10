import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { register } from '../services/api';
import styles from './RegisterPage.module.css';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const auth = useAuth();

  if (auth.isAuthenticated) {
    navigate('/', { replace: true });
    return null;
  }

  function validatePassword(value: string): boolean {
    return /^\d{4}$/.test(value);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Ambos campos son obligatorios');
      return;
    }

    if (!validatePassword(password)) {
      setError('La contraseña debe ser exactamente 4 dígitos numéricos');
      return;
    }

    setLoading(true);
    try {
      const result = await register(email, password);
      if (result.token && result.email) {
        auth.login(result.token, result.email);
        navigate('/', { replace: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo completar el registro');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1 className={styles.title}>Registrarse</h1>

        {error && <div className={styles.error}>{error}</div>}

        <label className={styles.label}>
          Correo electrónico
          <input
            className={styles.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="usuario@ejemplo.com"
            autoComplete="email"
          />
        </label>

        <label className={styles.label}>
          Contraseña
          <span className={styles.hint}>4 dígitos numéricos</span>
          <input
            className={styles.input}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="1234"
            maxLength={4}
            inputMode="numeric"
            autoComplete="new-password"
          />
        </label>

        <button className={styles.button} type="submit" disabled={loading}>
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>

        <p className={styles.link}>
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </form>
    </div>
  );
}
