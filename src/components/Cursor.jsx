import { useEffect, useRef } from 'react';
import styles from './Cursor.module.css';

export default function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });

  useEffect(() => {
    const onMove = (e) => { pos.current.mx = e.clientX; pos.current.my = e.clientY; };
    window.addEventListener('mousemove', onMove);

    let raf;
    const animate = () => {
      const { mx, my } = pos.current;
      let { rx, ry } = pos.current;
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      pos.current.rx = rx;
      pos.current.ry = ry;
      if (dotRef.current)  { dotRef.current.style.left  = mx + 'px'; dotRef.current.style.top  = my + 'px'; }
      if (ringRef.current) { ringRef.current.style.left = rx + 'px'; ringRef.current.style.top = ry + 'px'; }
      raf = requestAnimationFrame(animate);
    };
    animate();

    const grow   = () => ringRef.current && (ringRef.current.style.transform = 'translate(-50%,-50%) scale(1.8)');
    const shrink = () => ringRef.current && (ringRef.current.style.transform = 'translate(-50%,-50%) scale(1)');
    document.querySelectorAll('a, button').forEach(el => { el.addEventListener('mouseenter', grow); el.addEventListener('mouseleave', shrink); });

    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div ref={dotRef}  className={styles.dot}  aria-hidden="true" />
      <div ref={ringRef} className={styles.ring} aria-hidden="true" />
    </>
  );
}
