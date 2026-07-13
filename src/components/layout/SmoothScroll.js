'use client';

import { ReactLenis } from '@studio-freight/react-lenis';

export default function SmoothScroll({ children }) {
  return (
    <ReactLenis 
      root 
      options={{
        lerp: 0.05, // Menentukan seberapa lambat/mulus efeknya (semakin kecil = semakin "delay/smooth")
        duration: 1.5, // Durasi inersia
        smoothWheel: true,
        smoothTouch: false, // Biasanya dinonaktifkan di mobile agar native scroll HP tetap terasa natural
      }}
    >
      {children}
    </ReactLenis>
  );
}