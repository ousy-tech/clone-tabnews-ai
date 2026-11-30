"use client";

import dynamic from "next/dynamic";
import { useState, useSyncExternalStore } from "react";

// bundle-dynamic-imports: a lib só carrega no cliente, fora do bundle inicial.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

const STYLE = { position: "fixed", top: 0, left: 0, pointerEvents: "none" };

const subscribe = () => () => {};
const query = "(prefers-reduced-motion: reduce)";

export default function Confetti() {
  // No servidor (e na hidratação) assume "reduzido" => não renderiza nada;
  // no cliente lê a preferência real, sem setState dentro de effect.
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
  const [done, setDone] = useState(false);

  if (reduced || done) return null;

  return (
    <ReactConfetti
      // Tamanho medido uma vez: sem listener de resize nem re-renders extras.
      width={window.innerWidth}
      height={window.innerHeight}
      numberOfPieces={400}
      recycle={false}
      style={STYLE}
      // Ao terminar, desmonta o canvas e libera o loop de animação.
      onConfettiComplete={(confetti) => {
        confetti?.reset();
        setDone(true);
      }}
    />
  );
}
