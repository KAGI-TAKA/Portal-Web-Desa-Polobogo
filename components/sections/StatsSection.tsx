"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import styles from "./StatsSection.module.css";

type Stat = {
  value: number;
  suffix?: string;
  label: string;
  desc: string;
};

type Props = {
  totalUmkm: number;
};

function useCounter(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, target, duration]);

  return { count, ref };
}

function StatItem({ stat, index }: { stat: Stat; index: number }) {
  const { count, ref } = useCounter(stat.value);

  return (
    <motion.div
      ref={ref}
      className={styles.stat}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1], delay: index * 0.1 }}
    >
      <div className={styles.statNum}>
        {count}{stat.suffix || ""}
      </div>
      <div className={styles.statLabel}>{stat.label}</div>
      <p className={styles.statDesc}>{stat.desc}</p>
    </motion.div>
  );
}

export default function StatsSection({ totalUmkm }: Props) {
  const STATS: Stat[] = [
    {
      value: totalUmkm,
      label: "UMKM Terdaftar",
      desc: "Usaha lokal terverifikasi dari survei lapangan KKN 2026",
    },
    {
      value: 9,
      label: "Dusun",
      desc: "Mencakup seluruh wilayah Desa Polobogo dari lereng hingga lembah",
    },
    {
      value: 5,
      label: "Kategori Usaha",
      desc: "Kopi, kuliner, kerajinan, pertanian, dan jasa lokal",
    },
    {
      value: 700,
      suffix: " mdpl",
      label: "Ketinggian Rata-rata",
      desc: "Desa Polobogo di lereng Gunung Merbabu, udara sejuk sepanjang tahun",
    },
  ];

  return (
    <section className={`${styles.section} section--espresso`}>
      <div className="container">
        {/* Label */}
        <p className={`section-label ${styles.label}`}>Desa Polobogo dalam Angka</p>

        {/* Stats grid */}
        <div className={styles.grid}>
          {STATS.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
