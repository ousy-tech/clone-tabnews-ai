"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// bundle-dynamic-imports: a lib só carrega no cliente, fora do bundle inicial.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const STYLE = { position: "fixed", top: 0, left: 0, pointerEvents: "none" };

export default function Confetti() {
  const [size, setSize] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Tamanho medido uma vez: sem listener de resize nem re-renders extras.
    setSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  if (!size) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={400}
      recycle={false}
      style={STYLE}
      // Ao terminar, desmonta o canvas e libera o loop de animação.
      onConfettiComplete={(confetti) => {
        confetti?.reset();
        setSize(null);
      }}
    />
  );
}
