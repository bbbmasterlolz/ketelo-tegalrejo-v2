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
    loading: true,
  });

  useEffect(() => {
    let cancelled = false;
    async function loadData() {
      const [profile, pengurus, galeri, agenda, potensi] = await Promise.all([
        fetchProfile(),
        fetchPengurus(),
        fetchGaleri(),
        fetchAgenda(),
        fetchPotensi(),
      ]);
      if (cancelled) return;
      setData({
        profile: profile || fallbackProfile,
        pengurus: pengurus && pengurus.length > 0 ? pengurus : fallbackPengurus,
        galeri: galeri && galeri.length > 0 ? galeri : fallbackGaleri,
        agenda: agenda && agenda.length > 0 ? agenda : fallbackAgenda,
        potensi: potensi && potensi.length > 0 ? potensi : fallbackPotensi,
        loading: false,
      });
    }
    loadData();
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
