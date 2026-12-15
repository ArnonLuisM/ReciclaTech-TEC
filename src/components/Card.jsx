import Link from "next/link";
import Image from "next/image";

export default function Card({ nome, desc, local, img, href = "/adote" }) {
  return (
    <article className="h-75 w-55 overflow-hidden rounded-md bg-(--mintCream)">
      <div className="flex justify-center"><Image src={img || "/img/reciclaTech.png"} alt={nome} width={204} height={148} className="mt-4 h-37 w-51 rounded-md bg-white object-cover" /></div>
      <div className="mx-3 mt-2">
        <div className="h-24 overflow-hidden"><p className="font-semibold">{nome}</p><p className="line-clamp-2 text-sm">{desc}</p></div>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2"><p className="truncate font-semibold">{local}</p><Link href={href} className="whitespace-nowrap rounded-full border border-black bg-linear-to-r from-(--darkEmerald) to-(--jadeGreen) px-3 py-2 text-center font-semibold text-(--mintCream)">Eu quero</Link></div>
      </div>
    </article>
  );
}
