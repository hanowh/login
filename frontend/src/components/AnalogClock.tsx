import { useEffect, useState } from 'react';
import styles from './AnalogClock.module.css';

export default function AnalogClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours() % 12;
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();

  const secondAngle = seconds * 6 - 90;
  const minuteAngle = minutes * 6 + seconds * 0.1 - 90;
  const hourAngle = hours * 30 + minutes * 0.5 - 90;

  function handEnd(angle: number, length: number) {
    const rad = (angle * Math.PI) / 180;
    return { x: 100 + length * Math.cos(rad), y: 100 + length * Math.sin(rad) };
  }

  const hour = handEnd(hourAngle, 45);
  const minute = handEnd(minuteAngle, 65);
  const second = handEnd(secondAngle, 75);

  return (
    <svg className={styles.clock} viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="95" fill="white" stroke="#333" strokeWidth="2" />

      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x1 = 100 + 85 * Math.cos(angle);
        const y1 = 100 + 85 * Math.sin(angle);
        const x2 = 100 + 75 * Math.cos(angle);
        const y2 = 100 + 75 * Math.sin(angle);
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#333" strokeWidth="2" />
        );
      })}

      {[...Array(60)].map((_, i) => {
        if (i % 5 === 0) return null;
        const angle = (i * 6 - 90) * (Math.PI / 180);
        const x1 = 100 + 85 * Math.cos(angle);
        const y1 = 100 + 85 * Math.sin(angle);
        const x2 = 100 + 80 * Math.cos(angle);
        const y2 = 100 + 80 * Math.sin(angle);
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#999" strokeWidth="1" />
        );
      })}

      <line x1="100" y1="100" x2={hour.x} y2={hour.y}
        stroke="#333" strokeWidth="4" strokeLinecap="round" />
      <line x1="100" y1="100" x2={minute.x} y2={minute.y}
        stroke="#333" strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="100" x2={second.x} y2={second.y}
        stroke="#e74c3c" strokeWidth="1" strokeLinecap="round" />

      <circle cx="100" cy="100" r="4" fill="#333" />
      <circle cx="100" cy="100" r="2" fill="#e74c3c" />
    </svg>
  );
}
