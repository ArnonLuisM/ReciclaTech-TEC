"use client";

import React from 'react'
import { useState } from 'react'
import Card from '@/components/Card'

const cards = [
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>,
    <Card nome="celular estourado" desc="todo estourado mané" local="iguatu" img="/img/equipamentosQuebrados.webp"/>
]

export default function carrossel() {
  const [currentId, setCurrentId] = useState(0);
  

  const prevSlide = () => {
    setCurrentId((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentId((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  }

  return (
    <div className="relative mx-auto my-4 w-[80vw] overflow-hidden bg-(--jadeGreen) p-4 rounded-md">
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Card anterior"
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2"
      >
        <img src="/img/setaEsquerda.png" alt="" className="h-8 w-8" />
      </button>

      <div className="flex gap-5 transition-transform duration-300" style={{ transform: `translateX(-${currentId * 240}px)` }}>
        {cards.map((card, index) => (
          <div key={index} className="shrink-0">{card}</div>
        ))}
      </div>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Próximo card"
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2"
      >
        <img src="/img/setaEsquerda.png" alt="" className="h-8 w-8 -scale-x-100" />
      </button>
    </div>
  )
}
