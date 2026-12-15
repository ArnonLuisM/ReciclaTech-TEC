"use client";

import { useState } from "react";
import Image from "next/image";
import Card from "@/components/Card";

export default function CarrosselClient({ products }) {
  const [currentId, setCurrentId] = useState(0);
  if (!products.length) return <p className="my-6 rounded-xl bg-(--jadeGreen) p-8 text-center text-white">Ainda não há produtos disponíveis. <a href="/doacoes/nova" className="underline">Cadastre o primeiro.</a></p>;
  const maxIndex = Math.max(products.length - 1, 0);
  return (
    <div className="relative mx-auto my-4 w-full overflow-hidden rounded-md bg-(--jadeGreen) p-4">
      <button type="button" onClick={() => setCurrentId((index) => index === 0 ? maxIndex : index - 1)} aria-label="Card anterior" className="absolute left-2 top-1/2 z-10 -translate-y-1/2"><Image src="/img/setaEsquerda.png" alt="" width={32} height={32} className="h-8 w-8" /></button>
      <div className="flex gap-5 transition-transform duration-300" style={{ transform: `translateX(-${currentId * 240}px)` }}>
        {products.map((product) => <div key={product.id} className="shrink-0"><Card nome={product.device_type} desc={product.description} local={product.location_city || "Local não informado"} img={product.photo} href="/adote" /></div>)}
      </div>
      <button type="button" onClick={() => setCurrentId((index) => index === maxIndex ? 0 : index + 1)} aria-label="Próximo card" className="absolute right-2 top-1/2 z-10 -translate-y-1/2"><Image src="/img/setaEsquerda.png" alt="" width={32} height={32} className="h-8 w-8 -scale-x-100" /></button>
    </div>
  );
}
