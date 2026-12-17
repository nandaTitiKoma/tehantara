import React, { useState, useEffect, useRef } from 'react';

const defaultStats = [
  { target: 10, suffix: '+', label: 'Tahun Pengalaman' },
  { target: 100, suffix: '+', label: 'Proyek Selesai' },
  { target: 100, suffix: '+', label: 'Klien Industri' },
];

export const StatsCounter = ({ stats }) => {
  const statsList = stats && stats.length > 0 ? stats : defaultStats;
  const [counts, setCounts] = useState(statsList.map(() => 0));
  const cardRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    // Reset counts when stats data arrives from Sanity
    setCounts(statsList.map(() => 0));
    hasAnimated.current = false;
  }, [stats]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            animateAll();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [statsList]);

  const animateAll = () => {
    const duration = 1800; // ms
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);

    statsList.forEach((stat, index) => {
      let frame = 0;
      const timer = setInterval(() => {
        frame++;
        const progress = frame / totalFrames;
        const currentCount = Math.round(stat.target * progress * (2 - progress));

        setCounts((prev) => {
          const next = [...prev];
          next[index] = currentCount;
          return next;
        });

        if (frame >= totalFrames) {
          setCounts((prev) => {
            const next = [...prev];
            next[index] = stat.target;
            return next;
          });
          clearInterval(timer);
        }
      }, frameRate);
    });
  };

  return (
    <div className="hero-stats-strip" ref={cardRef}>
      <div className="hero-stats-grid">
        {statsList.map((stat, idx) => (
          <div className="stat-item" key={stat.label || idx}>
            <div className="stat-number-wrap">
              <span className="stat-counter">{counts[idx] ?? stat.target}</span>
              <span className="stat-suffix">{stat.suffix}</span>
            </div>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCounter;
