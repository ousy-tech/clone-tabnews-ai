import { useId } from "react";
import Confetti from "./confetti";

// ISR: a página é servida do cache estático e regenerada em background.
export const revalidate = 300;

const TABNEWS_URL =   'https://www.tabnews.com.br'

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1`,
      {
        next: { revalidate },
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalContents();
  if (total === null) useId();

  return (
    <main>
      <Confetti />
      <h1>Em construção</h1>
      <p>
        estamos neste exato momento reconstruindo o tabnews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p>
        {total !== null
          ? `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
          : "Total de conteúdos indisponível no momento"}
      </p>
      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Visitar o site oficial
      </a>
    </main>
  );
}
