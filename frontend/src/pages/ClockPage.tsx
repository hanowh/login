import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { logout as apiLogout } from '../services/api';
import AnalogClock from '../components/AnalogClock';
import styles from './ClockPage.module.css';

export default function ClockPage() {
  const { email, token, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    if (token) {
      try {
        await apiLogout(token);
      } catch {
        // Logout is client-side; ignore server errors
      }
    }
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <span className={styles.user}>{email}</span>
        <button className={styles.logoutButton} onClick={handleLogout}>
          Cerrar sesión
        </button>
      </header>
      <main className={styles.main}>
        <AnalogClock />
      </main>
    </div>
  );
}
