import { useState, useEffect, useRef } from 'react';
import { fetchProfile, fetchPengurus, fetchGaleri, fetchAgenda, fetchPotensi } from '../services/firestore';
import { fallbackProfile, fallbackPengurus, fallbackGaleri, fallbackAgenda, fallbackPotensi } from '../data/fallback';

export function useFirestoreData() {
  const [data, setData] = useState({
    profile: fallbackProfile,
    pengurus: fallbackPengurus,
    galeri: fallbackGaleri,
    agenda: fallbackAgenda,
    potensi: fallbackPotensi,
    loading: false,
  });

  useEffect(() => {
    let cancelled = false;

    // Each fetch updates state independently as it resolves — no waiting for all
    fetchProfile().then((profile) => {
      if (!cancelled && profile) {
        setData((prev) => ({ ...prev, profile }));
      }
    });

    fetchPengurus().then((pengurus) => {
      if (!cancelled && pengurus && pengurus.length > 0) {
        setData((prev) => ({ ...prev, pengurus }));
      }
    });

    fetchGaleri().then((galeri) => {
      if (!cancelled && galeri && galeri.length > 0) {
        setData((prev) => ({ ...prev, galeri }));
      }
    });

    fetchAgenda().then((agenda) => {
      if (!cancelled && agenda && agenda.length > 0) {
        setData((prev) => ({ ...prev, agenda }));
      }
    });

    fetchPotensi().then((potensi) => {
      if (!cancelled && potensi && potensi.length > 0) {
        setData((prev) => ({ ...prev, potensi }));
      }
    });

    return () => { cancelled = true; };
  }, []);

  return data;
}

export function useInView(options = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isInView];
}

export function useCounter(end, duration = 2000, start = 0, active = false) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!active) return;
    const target = parseInt(end, 10);
    if (isNaN(target)) { setCount(end); return; }
    let startTime = null;
    let raf;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * (target - start) + start));
      if (progress < 1) raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, end, duration, start]);

  return count;
}
