// components/layout/AnnouncementBar.tsx
'use client';
import { useState, useEffect } from 'react';

const MESSAGES = [
  '🔥  NEW DROP: Midnight Collection — Shop Now',
  '✨  Free shipping on orders over $150',
  '👔  Collab with NOIR dropping Friday — Set your reminder',
];

export default function AnnouncementBar() {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false);
      setTimeout(() => { setIdx(i => (i + 1) % MESSAGES.length); setVisible(true); }, 400);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="bg-vibe-grad py-2.5 px-4 text-center overflow-hidden"
         style={{ background: 'linear-gradient(90deg, #7B3FBF 0%, #E91E8C 60%, #FF6B6B 100%)' }}>
      <p
        className="font-display text-[0.68rem] font-700 tracking-wide text-white uppercase transition-opacity duration-400"
        style={{ opacity: visible ? 1 : 0 }}
      >
        {MESSAGES[idx]}
      </p>
    </div>
  );
}