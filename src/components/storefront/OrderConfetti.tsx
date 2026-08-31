'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function OrderConfetti() {
  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10B981', '#143229', '#FBBF24', '#38BDF8'],
      });
    } catch {}
  }, []);

  return null;
}
